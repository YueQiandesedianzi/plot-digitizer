import { defineConfig, devices } from '@playwright/test';

const testBuild = process.env.PLOT_DIGITIZER_TEST_BUILD === '1';
const sitePath = testBuild ? '/plot-digitizer/' : '/';
const siteUrl = `http://127.0.0.1:4173${sitePath}`;

export default defineConfig({
  testDir: './tests/e2e',
  timeout: 45_000,
  fullyParallel: false,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? 'github' : 'list',
  use: {
    baseURL: siteUrl,
    trace: 'retain-on-failure',
    ...(process.env.CI ? {} : { channel: 'chrome' })
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: `npm run ${testBuild ? 'preview' : 'dev'} -- --host 127.0.0.1 --port 4173 --strictPort --base ${sitePath}`,
    url: siteUrl,
    reuseExistingServer: !process.env.CI && !testBuild,
    timeout: 120_000
  }
});
