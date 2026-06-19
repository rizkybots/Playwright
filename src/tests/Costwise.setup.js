const { ensureGlobalAuth } = require('../../helpers/globalAuthSmart');
const { attachScreenshot } = require('../../helpers/testHelpers');

module.exports = async () => {
  await ensureGlobalAuth(
    'costwise', // nama project/domain
    'https://costwise.digiform.co.id/login', // URL login
    async (page) => {
      // Screenshot halaman login
      await attachScreenshot(null, page, '01 - Costwise Login Page', {
        outputDir: 'test-results/global-auth',
      });

      // Isi username
      await page.getByRole('textbox', { name: 'User ID or email' }).fill('admin');

      // Isi password
      await page.locator('input[type="password"]').fill('password123');

      const signInButton = page.getByRole('button', { name: 'Sign in' });
      await signInButton.waitFor({ state: 'visible' });

      // Klik login dan tunggu URL berubah dari halaman login
      await Promise.all([
        page.waitForURL(url => !url.toString().includes('/login'), { timeout: 30000 }),
        signInButton.click(),
      ]);

      // Tunggu halaman dashboard selesai load
      await page.waitForLoadState('networkidle');

      // Screenshot login sukses
      await attachScreenshot(null, page, '02 - Costwise Login Success', {
        outputDir: 'test-results/global-auth',
      });
    },
    {
      headless: true,
      outputDir: 'test-results/global-auth',
    }
  );
};