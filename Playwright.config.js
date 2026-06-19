const { defineConfig } = require('@playwright/test');
const path = require('path');
const { getAuthFile } = require('./helpers/globalAuthSmart');

const useAuth = process.env.AUTH === 'true';
const authFilePath = getAuthFile('costwise');

module.exports = defineConfig({
  testDir: './src/tests',

  fullyParallel: false,
  workers: 1,
  retries: 0,
  timeout: 30 * 1000,

  globalSetup: useAuth
    ? path.resolve(__dirname, './src/tests/Costwise.setup.js')
    : undefined,

  globalTeardown: path.resolve(__dirname, './global-teardown.js'),

  expect: {
    timeout: 5000,
  },

  use: {
    baseURL: 'https://costwise.digiform.co.id/',

    browserName: 'chromium',
    headless: false,

    ignoreHTTPSErrors: true,
    viewport: null,

    navigationTimeout: 30000,
    actionTimeout: 10000,

    // 🔥 OPTIMIZED FOR EMAIL REPORT (LIGHTWEIGHT)
    screenshot: 'only-on-failure',
    video: 'off',
    trace: 'off',

    storageState: useAuth ? authFilePath : undefined,

    launchOptions: {
      slowMo: 0,
      args: ['--start-maximized'],
    },
  },

  projects: [
    {
      name: 'chromium',
      testMatch: /.*\.spec\.js$/,
    },
  ],

  reporter: [
    ['list'],

    // OPTIONAL: boleh tetap, tapi tidak wajib kalau kamu pakai ZIP report
    ['html', { open: 'never' }],

    // OPTIONAL: kalau tidak dipakai di custom report bisa dihapus nanti
    ['allure-playwright'],

    // 🔥 IMPORTANT: FIX PATH BIAR TIDAK ERROR DI GLOBAL TEARDOWN
    [
      'json',
      {
        outputFile: path.join(process.cwd(), 'test-results.json'),
      },
    ],
  ],
});