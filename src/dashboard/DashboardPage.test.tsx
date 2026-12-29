import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { counters, dashboardStats, paymentSummary, paymentTrends } from '../test/fixtures';
import { renderWithShell } from '../test/render';
import { API, server } from '../test/server';
import { DashboardPage } from './DashboardPage';

const calls: string[] = [];

beforeAll(() => server.listen({ onUnhandledFrame: 'error' }));
afterAll(() => server.close());
afterEach(() => server.resetHandlers());
beforeEach(() => {
  calls.length = 0;
  server.use(
    http.get(`${API}/panel/dashboard`, () => HttpResponse.json(dashboardStats)),
    http.get(`${API}/panel/counters`, () => HttpResponse.json(counters)),
    http.get(`${API}/panel/payments-summary`, () => {
      calls.push('summary');
      return HttpResponse.json(paymentSummary);
    }),
    http.get(`${API}/panel/payments-trends`, () => {
      calls.push('trends');
      return HttpResponse.json(paymentTrends);
    }),
  );
});

const problem = (status: number, detail: string) =>
  HttpResponse.json(
    { type: 'about:blank', title: 'Error', status, detail },
    { status, headers: { 'content-type': 'application/problem+json' } },
  );

const region = (name: string) => screen.findByRole('region', { name });

describe('Panel', () => {
  it('muestra las tarjetas de la actividad', async () => {
    renderWithShell(<DashboardPage />, { permissions: ['teko:dashboard.read'] });

    const activity = await region('Actividad');

    expect(await within(activity).findByText('1200')).toBeInTheDocument();
    expect(within(activity).getByText('Usuarios')).toBeInTheDocument();
    expect(within(activity).getByText('Profesionales')).toBeInTheDocument();
    expect(within(activity).getByText('Servicios')).toBeInTheDocument();
  });

  it('muestra solo los contadores que trae la respuesta', async () => {
    renderWithShell(<DashboardPage />, { permissions: ['teko:dashboard.read'] });

    const queues = await region('Colas pendientes');

    expect(await within(queues).findByText('Reembolsos solicitados')).toBeInTheDocument();
    expect(within(queues).getByText('Disputas abiertas')).toBeInTheDocument();
    expect(within(queues).queryByText('Documentos por revisar')).not.toBeInTheDocument();
    expect(within(queues).queryByText('Portafolios por revisar')).not.toBeInTheDocument();
  });

  it('enlaza las solicitudes de reembolso pendientes a finanzas', async () => {
    renderWithShell(<DashboardPage />, { permissions: ['teko:dashboard.read'] });

    const link = await screen.findByRole('link', { name: 'Ver solicitudes de reembolso' });

    expect(link).toHaveAttribute('href', '/finance');
    expect(screen.getAllByRole('link')).toHaveLength(1);
  });

  it('avisa cuando no hay colas para la sesión', async () => {
    server.use(http.get(`${API}/panel/counters`, () => HttpResponse.json({})));

    renderWithShell(<DashboardPage />, { permissions: ['teko:dashboard.read'] });

    expect(await screen.findByText('No hay colas para revisar')).toBeInTheDocument();
  });

  it('no pide ni muestra los pagos sin el permiso de auditoría', async () => {
    renderWithShell(<DashboardPage />, { permissions: ['teko:dashboard.read'] });

    await screen.findByText('Disputas abiertas');

    expect(screen.queryByRole('region', { name: 'Pagos' })).not.toBeInTheDocument();
    expect(calls).toEqual([]);
  });

  it('muestra el resumen y la tendencia de pagos con el permiso de auditoría', async () => {
    renderWithShell(<DashboardPage />, {
      permissions: ['teko:dashboard.read', 'teko:payments-audit.read'],
    });

    const payments = await region('Pagos');

    expect(await within(payments).findByText('320')).toBeInTheDocument();
    const table = await within(payments).findByRole('table', { name: 'Tendencia de pagos' });
    expect(within(table).getAllByRole('row')).toHaveLength(3);
    expect(within(table).getByRole('rowheader', { name: /28/ })).toBeInTheDocument();
  });

  it('avisa cuando no hay movimientos en la tendencia', async () => {
    server.use(
      http.get(`${API}/panel/payments-trends`, () => HttpResponse.json({ trends: [], days: 30 })),
    );

    renderWithShell(<DashboardPage />, {
      permissions: ['teko:dashboard.read', 'teko:payments-audit.read'],
    });

    expect(await screen.findByText('Sin pagos en el período')).toBeInTheDocument();
  });

  it('muestra el error con reintento y recupera al reintentar', async () => {
    server.use(http.get(`${API}/panel/dashboard`, () => problem(502, 'Fallo'), { once: true }));
    renderWithShell(<DashboardPage />, { permissions: ['teko:dashboard.read'] });

    await userEvent.click(await screen.findByRole('button', { name: 'Reintentar' }));

    expect(await screen.findByText('1200')).toBeInTheDocument();
  });

  it('explica la falta de permiso cuando el servidor responde 403, sin reintento', async () => {
    server.use(http.get(`${API}/panel/dashboard`, () => problem(403, 'Forbidden')));

    renderWithShell(<DashboardPage />, { permissions: ['teko:dashboard.read'] });

    expect(
      await screen.findByText('No tenés permiso para ver esta información'),
    ).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Reintentar' })).not.toBeInTheDocument();
  });

  it('niega el acceso sin el permiso del panel', async () => {
    renderWithShell(<DashboardPage />, { permissions: ['teko:otro.read'] });

    expect(await screen.findByRole('alert')).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Panel' })).not.toBeInTheDocument();
  });

  it('se muestra en inglés', async () => {
    renderWithShell(<DashboardPage />, { permissions: ['teko:dashboard.read'], locale: 'en' });

    expect(await screen.findByRole('heading', { name: 'Dashboard' })).toBeInTheDocument();
    await waitFor(() => expect(screen.getByText('Open disputes')).toBeInTheDocument());
  });
});
