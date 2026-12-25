import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');

  return {
    base: '/',
    plugins: [react()],
    server: {
      proxy: {
        '/api/vera-qa': {
          target: env.VERA_QA_BACKEND_URL || 'https://rag.omerharmankaya.com/api/external/vera-qa',
          changeOrigin: true,
          rewrite: () => '',
          configure: (proxy) => {
            proxy.on('proxyReq', (proxyReq) => {
              if (env.VERA_QA_SHARED_SECRET) {
                proxyReq.setHeader('X-Vera-QA-Secret', env.VERA_QA_SHARED_SECRET);
              }
            });
          },
        },
      },
    },
    build: {
      outDir: 'dist',
      emptyOutDir: true,
    },
  };
});
