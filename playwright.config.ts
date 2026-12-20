import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: 'tests',
  // One emulator holds one household, so tests must not run side by side.
  workers: 1,
  use: {
    ...devices['Pixel 7'],
    baseURL: 'http://127.0.0.1:5173',
    trace: 'retain-on-failure',
  },
  webServer: {
    command: 'npx vite --host 127.0.0.1 --port 5173 --strictPort',
    url: 'http://127.0.0.1:5173',
    // Lets Vite release its lock; a killed Vite can block the next run in a container.
    gracefulShutdown: { signal: 'SIGTERM', timeout: 5000 },
  },
});
