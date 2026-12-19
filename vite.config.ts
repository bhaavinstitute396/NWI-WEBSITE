import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const basePath = process.env.VITE_BASE_PATH || '/';
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
const resolvedSiteUrl =
  process.env.VITE_SITE_URL || (vercelHost ? `https://${vercelHost}` : 'http://localhost:3000');

export default defineConfig({
  base: basePath,
  define: {
    'import.meta.env.VITE_SITE_URL': JSON.stringify(resolvedSiteUrl),
  },
  plugins: [react()],
  server: {
    watch: {
      ignored: ['**/dist/**', '**/dist-ssr/**'],
    },
  },
  build: {
    outDir: 'dist',
    assetsInlineLimit: 0,
  },
});
