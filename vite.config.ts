import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// `npm run build:preview` makes a self-contained copy (relative paths, in-memory router) for the hosted preview.
const preview = !!process.env.VITE_MEMORY_ROUTER;

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'strip-fontshare-in-preview',
      transformIndexHtml: (html) => (preview ? html.replace(/<!--FONTSHARE-->[\s\S]*?<!--\/FONTSHARE-->/, '') : html),
    },
  ],
  base: preview ? './' : '/',
  server: { port: 5173, open: true },
});
