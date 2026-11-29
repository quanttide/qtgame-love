import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// 量潮恋爱游戏 · 静态互动小说
// 产物即 dist/：index.html + 打包后的 JS/CSS + public/ 原样拷贝（assets/comic、assets/story）
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
  // 归 Vitest（单元/组件/集成）；端到端见 playwright.config.js
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.js'],
    include: ['src/**/*.test.{js,jsx}'],
    testTimeout: 30_000,
  },
});
