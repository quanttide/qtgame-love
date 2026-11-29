import { defineConfig } from '@playwright/test';

// 端到端层：真浏览器跑真实构建产物（webServer 先 build 再 preview）。
// channel: 'chrome' 用系统 Chrome（本机与 GitHub ubuntu runner 都预装），免下载浏览器。
export default defineConfig({
  testDir: 'e2e',
  timeout: 90_000,
  expect: { timeout: 15_000 },
  fullyParallel: false,
  workers: 1,
  use: {
    baseURL: 'http://localhost:4173',
    channel: 'chrome',
    headless: true,
  },
  webServer: {
    command: 'npm run build && npm run preview -- --port 4173 --strictPort',
    url: 'http://localhost:4173',
    reuseExistingServer: true,
    timeout: 120_000,
  },
});
