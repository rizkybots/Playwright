import { test, expect } from '@playwright/test';

test('Login dan Tetapkan Sertifikasi Komite Fatwa', async ({ page }) => {
  // Total timeout script 3 menit
  test.setTimeout(180000);

  // 1. Buka halaman
  await page.goto('https://staging-halalmaxcert.indonesiancloud.com/');

  // 2. Navigasi menu awal
  await page.locator('.w-8\\/12 > div > .flex.flex-col > .relative > .border').click();
  await page.getByText('Komite Fatwa', { exact: true }).click();
  await page.getByRole('button', { name: 'Konfirmasi' }).click();
  await page.getByRole('button', { name: 'Masuk sebagai Komite Fatwa' }).click();

  // 3. Login
  const emailInput = page.getByRole('textbox', { name: 'Masukkan Alamat Email' });
  const passInput = page.getByRole('textbox', { name: 'Masukkan Kata Sandi' });
  
  await emailInput.fill('KF.ZULFA');
  await passInput.fill('Development1Halal.go.id');
  await page.getByRole('button', { name: 'Masuk' }).click();

  // 4. Tunggu notifikasi/Mengerti muncul dan klik
  await page.getByRole('button', { name: 'Mengerti' }).waitFor({ state: 'visible', timeout: 3000 });
  await page.getByRole('button', { name: 'Mengerti' }).click();

  // 5. Pilih pengajuan ke-6 (index 5)
  await page.getByRole('cell', { name: 'Lihat' }).nth(5).click();

  // 6. Tetapkan sertifikasi
  await page.getByRole('button', { name: 'Tetapkan Sertifikasi' }).waitFor({ state: 'visible', timeout: 3000 });
  await page.getByRole('button', { name: 'Tetapkan Sertifikasi' }).click();

  // 7. Tunggu konfirmasi selesai (opsional)
  await page.waitForTimeout(5000);
});