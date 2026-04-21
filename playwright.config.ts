import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  fullyParallel: true,
  use: {
    baseURL: process.env.BASE_URL || 'http://localhost:3001',
    headless: true,
    trace: 'off',
  },
  reporter: [['list']]
});
