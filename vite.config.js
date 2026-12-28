import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  root: 'web',
  publicDir: '../public',
  plugins: [react()],
  build: { outDir: '../dist', emptyOutDir: true },
  // `npm run dev` forwards API calls to `uv run pywrangler dev`.
  server: { proxy: { '/api': 'http://127.0.0.1:8787' } },
});
