// Host mínimo para probar el módulo en un navegador: hace lo mismo que el shell (idioma, caché, sesión y router) y
// monta las rutas privadas bajo su basePath. La sesión y la API las simula cada spec con `page.route`.
import { SessionProvider } from '@konnectere/auth-web';
import { createEventBus, createFetchHttpClient } from '@konnectere/contracts';
import { I18nProvider } from '@konnectere/ui';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router';
import { operationsModule } from '../../src/module';
import './app.css';

await operationsModule.init?.({
  http: createFetchHttpClient({ moduleId: operationsModule.id }),
  env: {},
  events: createEventBus(),
  session: { current: () => null, can: () => false, subscribe: () => () => undefined },
  i18n: { locale: 'es' },
});

const router = createBrowserRouter([
  { path: operationsModule.basePath, children: operationsModule.routes.private },
]);

const root = document.getElementById('root');
if (root) {
  createRoot(root).render(
    <I18nProvider locale="es" disablePersistence>
      <QueryClientProvider client={new QueryClient()}>
        <SessionProvider>
          <main className="p-6">
            <RouterProvider router={router} />
          </main>
        </SessionProvider>
      </QueryClientProvider>
    </I18nProvider>,
  );
}
