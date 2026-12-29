import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  root: import.meta.dirname,
  plugins: [react(), tailwindcss()],
  define: { __MODULE_VERSION__: JSON.stringify('0.0.0') },
  build: { outDir: '../../dist-e2e', emptyOutDir: true, target: 'esnext' },
});
