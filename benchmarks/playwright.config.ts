import { defineConfig } from '@playwright/test';

const baseURL = 'http://127.0.0.1:4181';

export default defineConfig({
  testDir: '.',
  testMatch: '**/quality.spec.ts',
  outputDir: './output',
  timeout: 90_000,
  reporter: 'list',
  use: { baseURL, browserName: 'chromium' },
  webServer: {
    command: 'npm run dev -- --host 127.0.0.1 --port 4181 --strictPort',
    cwd: '..',
    env: { BROWSER: 'none' },
    url: baseURL,
    timeout: 30_000
  }
});
