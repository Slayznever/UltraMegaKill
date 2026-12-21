import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

declare const process: { env: Record<string, string | undefined> };

const previewHosts = (process.env.PREVIEW_HOST ?? '')
  .split(',')
  .map((host) => host.trim())
  .filter(Boolean);

export default defineConfig({
  base: './',
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 3000,
    allowedHosts: previewHosts.length ? previewHosts : undefined,
  },
  build: { target: 'es2020', chunkSizeWarningLimit: 900 },
});
