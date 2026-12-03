import { defineConfig, devices } from '@playwright/test';

const port = 4173;

export default defineConfig({
  testDir: 'tests/e2e',
  outputDir: 'test-results',
  forbidOnly: !!process.env.CI,
  use: { baseURL: `http://127.0.0.1:${port}/`, trace: 'off' },
  projects: [{ name: 'dien-thoai', use: { ...devices['Pixel 7'] } }],
  webServer: {
    command: `npm run build:e2e && npx vite preview --mode e2e --host 127.0.0.1 --port ${port} --strictPort`,
    url: `http://127.0.0.1:${port}/`,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});
