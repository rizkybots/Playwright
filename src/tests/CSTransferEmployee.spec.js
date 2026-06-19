import { test, expect } from '@playwright/test';
import path from 'path';

test('employee transfer tanpa login ulang @costwise', async ({ page }) => {
  test.setTimeout(1200000);

  await page.goto('https://costwise.digiform.co.id/');

  await page.getByRole('button', { name: '✓ Human Resources Employee' }).click();

  const nextToDashboard = page.getByRole('button', { name: 'Next to dashboard' });
  await expect(nextToDashboard).toBeVisible();
  await nextToDashboard.click();

  await page.reload({ waitUntil: 'networkidle' });

  await page.getByText('Direktori Karyawan').click();
  await page.getByText('Employee Transfer').click();
  await page.getByRole('button', { name: 'plus Buat transfer' }).click();

  await page.getByRole('button', { name: 'Pilih' }).click();
  await page.getByRole('row', { name: 'HRM-AGT-001 HR Manager QA' }).getByLabel('', { exact: true }).click();
  await page.getByRole('button', { name: 'Simpan' }).click();



  await page.getByRole('textbox', { name: '* Tanggal Efektif' }).click();
  await page.getByText('26', { exact: true }).click();

  const Jenistransfer = page.getByRole('combobox', { name: '* Jenis Transfer' });
  await expect (Jenistransfer).toBeVisible();
  await Jenistransfer.click();


  const Jenistransferopsi = page.getByTitle('Perpanjang Kontrak');
  await expect (Jenistransferopsi).toBeVisible();
  await Jenistransferopsi.click();

  const Statuspegawai = page.getByRole('combobox', { name: 'Status Kepegawaian' });
  await expect (Statuspegawai).toBeVisible();
  await Statuspegawai.click();

  const Statuspegawaiopsi = page.getByText('Active');
  await expect (Statuspegawaiopsi).toBeVisible();
  await Statuspegawaiopsi.click();

  const Cabang = page.getByRole('combobox', { name: 'Cabang' });
  await expect (Cabang).toBeVisible();
  await Cabang.click();

  const Cabangopsi = page.getByText('PT Aigen Global Teknologi').nth(1);
  await expect (Cabangopsi).toBeVisible();
  await Cabangopsi.click();

  const Organisasi = page.getByRole('combobox', { name: 'Organisasi' });
  await expect (Organisasi).toBeVisible();
  await Organisasi.click();

  const Organisasiopsi = page.getByText('Halalmax Project');
  await expect (Organisasiopsi).toBeVisible();
  await Organisasiopsi.click();

  const Jabatan = page.getByRole('combobox', { name: 'Jabatan', exact: true });
  await expect (Jabatan).toBeVisible();
  await Jabatan.click();
  
  const Jabatanopsi = page.getByText('QA Engineer')
  await expect (Jabatanopsi).toBeVisible();
  await Jabatanopsi.click();

  const Leveljabatan = page.getByRole('combobox', { name: 'Level Jabatan' });
  await expect (Leveljabatan).toBeVisible();
  await Leveljabatan.click();

  const Leveljabatanopsi = page.getByText('J1 - Junior');
  await expect (Leveljabatanopsi).toBeVisible();
  await Leveljabatanopsi.click();

  const Garispersetujuan = page.getByRole('combobox', { name: 'Garis Persetujuan' });
  await expect (Garispersetujuan).toBeVisible();
  await Garispersetujuan.click();

  const Garispersetujuanopsi = page.getByText('HRS-AGT-002 - HR Specialist');
  await expect (Garispersetujuanopsi).toBeVisible();
  await Garispersetujuanopsi.click();

  const Manajer = page.getByRole('combobox', { name: 'Manajer' });
  await expect (Manajer).toBeVisible();
  await Manajer.click();

  const Manajeropsi = page.getByText('HRM-AGT-001 - HR Manager').nth(1);
  await expect (Manajeropsi).toBeVisible();
  await Manajeropsi.click();

  const filePath = path.resolve(
    __dirname,
    '../../fixtures/WhatsApp Image 2026-04-21 at 17.32.02.jpeg'
  );

  const uploadInput = page.locator('input[type="file"]');
  await uploadInput.waitFor({ state: 'attached' });
  await uploadInput.setInputFiles(filePath);

  await page.getByRole('button', { name: 'Ajukan Transfer' }).click();

  await expect(page).toHaveURL(
    'https://costwise.digiform.co.id/admin/hr/employee-transfer'
  );

  await page.pause();
});