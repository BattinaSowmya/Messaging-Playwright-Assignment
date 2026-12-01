
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  retries: process.env.CI ? 2 : 0,
  reporter: 'html',

  use: {
    baseURL: 'http://127.0.0.1:4173',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
     launchOptions: {
    slowMo: 1000,
  },
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],

  webServer: {
    command: 'python3 -m http.server 4173 --bind 127.0.0.1 --directory app',
    url: 'http://127.0.0.1:4173/dummy-messaging-app.html',
    reuseExistingServer: !process.env.CI,
  },
});
