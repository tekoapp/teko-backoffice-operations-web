import type { AuthClient, AuthSession } from '@konnectere/auth-web';
import { SessionProvider } from '@konnectere/auth-web';
import type { Permission } from '@konnectere/contracts';
import { I18nProvider } from '@konnectere/ui';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { PlaceholderPage } from './PlaceholderPage';

function renderPage(permissions: Permission[], locale = 'es') {
  const session = { permissions, expiresAt: Date.now() + 3_600_000 } as AuthSession;
  const client = { session: () => Promise.resolve(session) } as AuthClient;
  render(
    <I18nProvider locale={locale} disablePersistence>
      <QueryClientProvider client={new QueryClient()}>
        <SessionProvider client={client}>
          <PlaceholderPage />
        </SessionProvider>
      </QueryClientProvider>
    </I18nProvider>,
  );
}

describe('PlaceholderPage', () => {
  it('muestra el título cuando la sesión tiene el permiso', async () => {
    // Arrange / Act
    renderPage(['teko:dashboard.read']);

    // Assert
    expect(await screen.findByRole('heading', { name: 'Panel' })).toBeInTheDocument();
  });

  it('muestra el título en inglés cuando el idioma es en', async () => {
    renderPage(['teko:dashboard.read'], 'en');

    expect(await screen.findByRole('heading', { name: 'Dashboard' })).toBeInTheDocument();
  });

  it('niega el acceso cuando la sesión no tiene el permiso', async () => {
    renderPage(['teko:otro.read']);

    expect(await screen.findByRole('alert')).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Panel' })).not.toBeInTheDocument();
  });
});
