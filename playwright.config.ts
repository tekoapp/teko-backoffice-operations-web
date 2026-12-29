import { konnectereConfig } from '@konnectere/e2e-kit';

// El módulo se prueba montado en el harness (e2e/harness), con sesión y API simuladas.
export default konnectereConfig({
  port: 5310,
  webServer: ({ port }) =>
    `pnpm exec vite build --config e2e/harness/vite.config.ts && pnpm exec vite preview --config e2e/harness/vite.config.ts --port ${port} --strictPort`,
});
