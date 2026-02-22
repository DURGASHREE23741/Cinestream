import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { copyFileSync, existsSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

// After build, copy index.html to 404.html so SPA works when host serves 404
function copy404Plugin() {
  return {
    name: 'copy-404',
    closeBundle() {
      const out = resolve(__dirname, 'dist');
      const index = resolve(out, 'index.html');
      const dest = resolve(out, '404.html');
      if (existsSync(index)) {
        copyFileSync(index, dest);
      }
    },
  };
}

export default defineConfig({
  base: '/',
  plugins: [react(), copy404Plugin()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
    },
  },
});
