const { defineConfig } = require('@playwright/test');
const path = require('path');
const { getAuthFile } = require('./helpers/globalAuthSmart');

// =========================
// ENV FLAGS
// =========================
const useAuth = process.env.AUTH === 'true';
const useAllure = process.env.ALLURE === 'true';

// =========================
// AUTH FILE
// =========================
const authFilePath = getAuthFile('costwise');

// =========================
// CONFIG
// =========================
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

    screenshot: 'only-on-failure',
    video: 'off',
    trace: 'off',

    storageState: useAuth ? authFilePath : undefined,

    launchOptions: {
      slowMo: 3000,
      args: ['--start-maximized'],
    },
  },

  projects: [
    {
      name: 'chromium',
      testMatch: /.*\.spec\.js$/,
    },
  ],

  // =========================
  // REPORTER (ALLURE TOGGLE)
  // =========================
  reporter: (() => {
    const baseReporter = [
      ['list'],
      ['html', { open: 'never' }],
    ];

    // JSON report tetap jalan
    baseReporter.push([
      'json',
      {
        outputFile: path.join(process.cwd(), 'test-results.json'),
      },
    ]);

    // ALLURE hanya aktif kalau env ALLURE=true
    if (useAllure) {
      baseReporter.splice(1, 0, ['allure-playwright']);
    }

    return baseReporter;
  })(),
});