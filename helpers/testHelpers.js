const fs = require('fs');
const path = require('path');
const os = require('os');

// Folder global untuk menyimpan auth file default
const GLOBAL_AUTH_DIR = path.join(os.homedir(), '.playwright-auth');
if (!fs.existsSync(GLOBAL_AUTH_DIR)) fs.mkdirSync(GLOBAL_AUTH_DIR, { recursive: true });

// Path default auth file project
const authFilePath = path.join(GLOBAL_AUTH_DIR, 'user.json');

/**
 * Helper universal untuk screenshot
 * Bisa dipakai di globalSetup (tanpa testInfo) atau di test biasa (dengan testInfo)
 *
 * @param {object|null} testInfo - Playwright testInfo, bisa null
 * @param {import('playwright').Page} page - Page object
 * @param {string} name - nama screenshot
 * @param {object} options - opsi tambahan { outputDir?, fullPage? }
 */
async function attachScreenshot(testInfo, page, name = 'screenshot', options = {}) {
  if (!page) return;

  const outputDir = options.outputDir
    ? path.resolve(options.outputDir)
    : path.resolve(process.cwd(), 'test-results', 'screenshots');

  if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir, { recursive: true });

  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const safeName = name.replace(/[<>:"/\\|?*\x00-\x1F]/g, '-').replace(/\s+/g, ' ').trim();
  const fileName = `${timestamp}-${safeName}.png`;
  const filePath = path.join(outputDir, fileName);

  await page.screenshot({
    path: filePath,
    fullPage: options.fullPage ?? true,
  });

  // Attach ke report Playwright kalau ada testInfo
  if (testInfo && typeof testInfo.attach === 'function') {
    await testInfo.attach(safeName, {
      path: filePath,
      contentType: 'image/png',
    });
  }

  return filePath;
}

module.exports = {
  attachScreenshot,
  authFilePath,
  GLOBAL_AUTH_DIR,
};