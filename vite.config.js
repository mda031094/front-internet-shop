import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api/v1/catalog': 'http://127.0.0.1:8001',
      '/api/v1/orders': 'http://127.0.0.1:8002',
    },
  },
});
