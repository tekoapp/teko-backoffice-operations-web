import type { Permission } from '@konnectere/contracts';
import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { renderWithShell } from '../test/render';
import { API, server } from '../test/server';
import { UsersPage } from './UsersPage';

const ID = '7b1f0f5e-9c1a-4a53-9b53-0a2f7a1c9d11';
const REASON = 'Perdió el teléfono; identidad verificada';
const ana = {
  referenceId: ID,
  firstName: 'Ana',
  lastName: 'Ruiz',
  email: 'ana@example.test',
  status: 'ACTIVE',
};
const posts: unknown[] = [];
const searches: string[] = [];

beforeAll(() => server.listen({ onUnhandledFrame: 'error' }));
afterAll(() => server.close());
afterEach(() => server.resetHandlers());
beforeEach(() => {
  posts.length = 0;
  searches.length = 0;
  server.use(
    http.get(`${API}/users`, ({ request }) => {
      searches.push(new URL(request.url).search);
      return HttpResponse.json({ data: [ana] });
    }),
    http.post(`${API}/users/${ID}/mfa/reset`, async ({ request }) => {
      posts.push(await request.json());
      return new HttpResponse(null, { status: 204 });
    }),
  );
});

const render = (permissions: Permission[] = ['teko:user.read', 'teko:user-mfa.reset']) =>
  renderWithShell(<UsersPage />, { permissions });

const search = async () => userEvent.type(await screen.findByLabelText('Nombre o correo'), 'ana');

async function openDialog() {
  await search();
  await userEvent.click(await screen.findByRole('button', { name: 'Restablecer MFA' }));
  return screen.findByRole('dialog');
}

const submit = async (dialog: HTMLElement, reason: string) => {
  await userEvent.type(within(dialog).getByLabelText('Motivo'), reason);
  await userEvent.click(within(dialog).getByRole('button', { name: 'Restablecer' }));
};

describe('UsersPage', () => {
  it('no busca con menos de dos caracteres', async () => {
    render();

    await userEvent.type(await screen.findByLabelText('Nombre o correo'), 'a');

    expect(screen.getByText(/al menos 2 caracteres/)).toBeInTheDocument();
    expect(searches).toEqual([]);
  });

  it('restablece el MFA con el motivo y lo confirma', async () => {
    render();

    await submit(await openDialog(), `  ${REASON} `);

    expect(await screen.findByText(/Se restableció/)).toHaveTextContent(ana.email);
    expect(posts).toEqual([{ reason: REASON }]);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('exige un motivo de al menos 10 caracteres', async () => {
    render();

    const dialog = await openDialog();
    await submit(dialog, 'corto');

    expect(within(dialog).getByLabelText('Motivo')).toHaveAttribute('aria-invalid', 'true');
    expect(posts).toEqual([]);
  });

  it('muestra el motivo del rechazo y deja el diálogo abierto', async () => {
    server.use(
      http.post(`${API}/users/${ID}/mfa/reset`, () =>
        HttpResponse.json(
          { type: 'about:blank', title: 'Error', status: 409, detail: 'No tiene MFA', code: 'X' },
          { status: 409, headers: { 'content-type': 'application/problem+json' } },
        ),
      ),
    );
    render();

    const dialog = await openDialog();
    await submit(dialog, REASON);

    expect(await within(dialog).findByText('No tiene MFA')).toBeInTheDocument();
  });

  it('sin el permiso de restablecer no ofrece la acción', async () => {
    render(['teko:user.read']);

    await search();

    expect(await screen.findByText(ana.email)).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Restablecer MFA' })).not.toBeInTheDocument();
  });

  it('sin permiso de lectura de usuarios no muestra el buscador', async () => {
    render([]);

    expect(await screen.findByRole('alert')).toBeInTheDocument();
    expect(screen.queryByLabelText('Nombre o correo')).not.toBeInTheDocument();
  });
});
