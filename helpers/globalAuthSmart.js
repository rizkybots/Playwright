const fs = require('fs');
const path = require('path');
const os = require('os');
const { chromium } = require('@playwright/test');
const { attachScreenshot } = require('./testHelpers');

const GLOBAL_AUTH_DIR = path.join(os.homedir(), '.playwright-auth');

if (!fs.existsSync(GLOBAL_AUTH_DIR)) {
  fs.mkdirSync(GLOBAL_AUTH_DIR, { recursive: true });
}

function sanitizeName(name = 'default') {
  return String(name)
    .replace(/[^a-z0-9_-]/gi, '_')
    .toLowerCase();
}

function getAuthFile(projectName = 'default') {
  const safeName = sanitizeName(projectName);
  return path.join(GLOBAL_AUTH_DIR, `${safeName}.json`);
}

function readStorageState(authFile) {
  if (!fs.existsSync(authFile)) return null;

  try {
    const raw = fs.readFileSync(authFile, 'utf-8');
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

/**
 * versi baru: cukup ada cookie, tidak peduli expires
 */
function hasValidCookies(storageState) {
  if (!storageState) return false;
  if (!Array.isArray(storageState.cookies)) return false;
  if (storageState.cookies.length === 0) return false;

  // cukup cek ada cookie, ignore expires
  return storageState.cookies.some(cookie => true);
}

function isAuthValid(projectName = 'default') {
  const authFile = getAuthFile(projectName);
  const storageState = readStorageState(authFile);

  return hasValidCookies(storageState);
}

function deleteAuthFile(projectName = 'default') {
  const authFile = getAuthFile(projectName);

  if (fs.existsSync(authFile)) {
    fs.unlinkSync(authFile);
  }
}

async function ensureGlobalAuth(projectName, loginUrl, loginFn, options = {}) {
  if (!projectName) throw new Error('ensureGlobalAuth membutuhkan projectName.');
  if (!loginUrl) throw new Error('ensureGlobalAuth membutuhkan loginUrl.');
  if (typeof loginFn !== 'function')
    throw new Error('ensureGlobalAuth membutuhkan loginFn berupa function async.');

  const authFile = getAuthFile(projectName);
  const forceLogin = options.forceLogin ?? false;

  if (!forceLogin && isAuthValid(projectName)) {
    console.log(`[GlobalAuth] Token masih valid: ${authFile}`);
    return authFile;
  }

  console.log(`[GlobalAuth] Token tidak ada / expired. Login ulang untuk: ${projectName}`);

  const browser = await chromium.launch({
    headless: options.headless ?? true,
  });

  const context = await browser.newContext({
    ignoreHTTPSErrors: options.ignoreHTTPSErrors ?? true,
    viewport: options.viewport ?? null,
  });

  const page = await context.newPage();

  try {
    await page.goto(loginUrl, {
      waitUntil: options.waitUntil ?? 'domcontentloaded',
      timeout: options.timeout ?? 30000,
    });

    await loginFn(page, context);

    await page.waitForLoadState('networkidle', {
      timeout: options.timeout ?? 30000,
    }).catch(() => {
      console.log('[GlobalAuth] networkidle timeout dilewati.');
    });

    fs.mkdirSync(path.dirname(authFile), { recursive: true });

    await context.storageState({ path: authFile });

    console.log(`[GlobalAuth] Token berhasil disimpan: ${authFile}`);

    return authFile;
  } catch (error) {
    const outputDir = options.outputDir || 'test-results/global-auth';

    await attachScreenshot(null, page, `${projectName} - Login Failed`, {
      outputDir,
      fullPage: true,
    }).catch(() => {});

    console.error(`[GlobalAuth] Login gagal untuk ${projectName}`);
    console.error(error);

    throw error;
  } finally {
    await browser.close();
  }
}

module.exports = {
  GLOBAL_AUTH_DIR,
  getAuthFile,
  isAuthValid,
  deleteAuthFile,
  ensureGlobalAuth,
};