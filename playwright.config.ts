import { defineConfig } from '@playwright/test';

const baseURL = 'http://127.0.0.1:4322/The-Way-of-SRE/';

export default defineConfig({
  testDir: './tests/e2e',
  forbidOnly: !!process.env.CI,
  use: { baseURL, trace: 'retain-on-failure' },
  projects: [
    { name: 'chromium', use: { browserName: 'chromium' } },
    { name: 'firefox', use: { browserName: 'firefox' } },
    { name: 'webkit', use: { browserName: 'webkit' } },
  ],
  webServer: {
    // Без --ignore-lock Astro в сессии агента уводит preview в фон мимо Playwright.
    command: 'bun run preview --ignore-lock --host 127.0.0.1 --port 4322',
    url: baseURL,
  },
});
