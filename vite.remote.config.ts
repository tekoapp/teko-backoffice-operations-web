import { readFileSync } from 'node:fs';
import { federation } from '@module-federation/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const pkg = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8')) as {
  version: string;
};

/**
 * Build opcional como remote de Module Federation: expone `./module` (default export = manifest del módulo). Los
 * compartidos son singleton para no duplicar React, el router ni la caché de consultas.
 */
export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'teko_backoffice_operations',
      filename: 'remoteEntry.js',
      exposes: { './module': './src/module.tsx' },
      shared: {
        react: { singleton: true },
        'react-dom': { singleton: true },
        'react-router': { singleton: true },
        '@tanstack/react-query': { singleton: true },
        '@konnectere/ui': { singleton: true },
        '@konnectere/contracts': { singleton: true },
        '@konnectere/auth-web': { singleton: true },
      },
    }),
  ],
  // Puerto de desarrollo del remote (`pnpm dev`).
  server: { port: 5174, strictPort: true },
  preview: { port: 5174, strictPort: true },
  define: { __MODULE_VERSION__: JSON.stringify(pkg.version) },
  build: {
    outDir: 'dist-remote',
    target: 'esnext',
    emptyOutDir: true,
    rollupOptions: { input: { module: 'src/module.tsx' } },
  },
});
