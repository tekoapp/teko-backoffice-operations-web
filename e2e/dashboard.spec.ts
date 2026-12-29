import { expect, expectA11y, mockJson, test } from '@konnectere/e2e-kit';
import type { Page } from '@playwright/test';

const API = '**/api/operations/v1/panel';

async function mockPanel(page: Page) {
  await mockJson(page, 'GET', `${API}/dashboard`, {
    body: {
      users: { total: 1200, new: 35, active: 640, growth: 4.5 },
      professionals: { total: 210, new: 8, verified: 150, growth: -2 },
      services: { total: 980, active: 41, completed: 870, pending: 27, growth: 0 },
      revenue: { total: 85_000_000, period: 12_500_000, average: 96_000, growth: 3 },
      ratings: { average: 4.6, total: 530, period: 48, distribution: {} },
      period: { startDate: '2026-12-01T03:00:00.000Z', endDate: '2026-12-29T02:59:59.000Z' },
    },
  });
  await mockJson(page, 'GET', `${API}/counters`, {
    body: { refundRequestsPending: 3, disputesOpen: 1 },
  });
}

test.describe('con permiso del panel y de auditoría de pagos', () => {
  test.use({
    sessionMock: 'route',
    sessionPermissions: ['teko:dashboard.read', 'teko:payments-audit.read'],
    failOnProblems: true,
  });

  test('muestra colas, actividad y pagos sin problemas básicos de accesibilidad', async ({
    page,
  }) => {
    await mockPanel(page);
    await mockJson(page, 'GET', `${API}/payments-summary`, {
      body: {
        totalPayments: 320,
        successfulPayments: 300,
        failedPayments: 12,
        pendingPayments: 8,
        totalAmount: 45_000_000,
        successRate: 93.75,
        averageAmount: 150_000,
      },
    });
    await mockJson(page, 'GET', `${API}/payments-trends`, {
      body: { trends: [{ date: '2026-12-28', count: 20, amount: 4_000_000 }], days: 30 },
    });

    await page.goto('/operations');

    await expect(page.getByRole('region', { name: 'Pagos' })).toBeVisible();
    await expect(page.getByRole('table', { name: 'Tendencia de pagos' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Ver solicitudes de reembolso' })).toHaveAttribute(
      'href',
      '/finance',
    );
    await expectA11y(page);
  });
});

test.describe('solo con el permiso del panel', () => {
  test.use({ sessionMock: 'route', sessionPermissions: ['teko:dashboard.read'] });

  test('no pide los pagos', async ({ page }) => {
    const paymentRequests: string[] = [];
    page.on('request', (request) => {
      if (request.url().includes('/panel/payments-')) paymentRequests.push(request.url());
    });
    await mockPanel(page);

    await page.goto('/operations');

    await expect(page.getByText('Disputas abiertas')).toBeVisible();
    await expect(page.getByRole('region', { name: 'Pagos' })).toHaveCount(0);
    expect(paymentRequests).toEqual([]);
  });
});

test.describe('sin el permiso del panel', () => {
  test.use({ sessionMock: 'route', sessionPermissions: [] });

  test('niega el acceso por URL directa', async ({ page }) => {
    await page.goto('/operations');

    await expect(page.getByRole('alert')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Panel' })).toHaveCount(0);
  });
});
