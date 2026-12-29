import { SessionProvider, type AuthClient, type AuthSession } from '@konnectere/auth-web';
import { createFetchHttpClient, type Permission } from '@konnectere/contracts';
import { I18nProvider } from '@konnectere/ui';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, type RenderResult } from '@testing-library/react';
import type { ReactNode } from 'react';
import { MemoryRouter } from 'react-router';
import { setHttpClient } from '../api/client';

export interface RenderOptions {
  permissions: Permission[];
  locale?: string;
}

/** Monta una pantalla como la montaría el shell: idioma, caché, sesión, router y cliente HTTP. */
export function renderWithShell(
  node: ReactNode,
  { permissions, locale = 'es' }: RenderOptions,
): RenderResult {
  setHttpClient(createFetchHttpClient({ moduleId: 'operations' }));
  const session = { permissions, expiresAt: Date.now() + 3_600_000 } as AuthSession;
  const auth = { session: () => Promise.resolve(session) } as AuthClient;
  return render(
    <I18nProvider locale={locale} disablePersistence>
      <QueryClientProvider client={new QueryClient()}>
        <SessionProvider client={auth}>
          <MemoryRouter>{node}</MemoryRouter>
        </SessionProvider>
      </QueryClientProvider>
    </I18nProvider>,
  );
}
