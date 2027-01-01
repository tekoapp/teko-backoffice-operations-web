import { expect, expectA11y, mockJson, test } from '@konnectere/e2e-kit';
import type { Page } from '@playwright/test';

const API = '**/api/operations/v1/users';
const ID = '7b1f0f5e-9c1a-4a53-9b53-0a2f7a1c9d11';

async function mockUsers(page: Page) {
  await mockJson(page, 'GET', `${API}?*`, {
    body: {
      data: [
        {
          referenceId: ID,
          firstName: 'Ana',
          lastName: 'Benítez',
          email: 'ana.benitez@example.test',
          status: 'ACTIVE',
        },
      ],
    },
  });
  await page.route(`${API}/${ID}/mfa/reset`, (route) => route.fulfill({ status: 204 }));
}

test.use({
  sessionMock: 'route',
  sessionPermissions: ['teko:user.read', 'teko:user-mfa.reset'],
  failOnProblems: true,
});

test('restablece la verificación en dos pasos desde la búsqueda de usuarios', async ({ page }) => {
  await mockUsers(page);
  await page.goto('/operations/users');

  await page.getByLabel('Nombre o correo').fill('ana');
  const reset = page.getByRole('button', { name: 'Restablecer MFA' });
  await expect(reset).toBeVisible();
  await expectA11y(page);
  await reset.click();
  const dialog = page.getByRole('dialog');
  await dialog.getByLabel('Motivo').fill('Perdió el teléfono; identidad verificada');
  await dialog.getByRole('button', { name: 'Restablecer' }).click();

  await expect(page.getByText(/Se restableció la verificación/)).toBeVisible();
});
