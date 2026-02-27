import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 15000,
  use: {
    baseURL: 'http://localhost:3456',
    screenshot: 'only-on-failure',
  },
  webServer: {
    command: 'python3 -m http.server 3456',
    port: 3456,
    reuseExistingServer: true,
  },
});
