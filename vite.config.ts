import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/roadmap/',
  plugins: [react()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  build: {
    // 코드 에디터(CodeMirror) 청크는 lazy load되므로 기준 상향
    chunkSizeWarningLimit: 700,
  },
  css: {
    modules: { localsConvention: 'camelCaseOnly' },
  },
});
