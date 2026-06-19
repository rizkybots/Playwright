const { test, expect } = require('@playwright/test');
const { attachScreenshot } = require('../../helpers/testHelpers');
  test.setTimeout(1200000);



test('Add New Employee Flow @costwise', async ({ page }, testInfo) => {
  await page.goto('https://costwise.digiform.co.id/login');
  

  await page.getByRole('button', { name: '✓ Human Resources Employee' }).click();

  
  const Nexttodasboard = page.getByRole('button', { name: 'Next to dashboard' });
  await expect(Nexttodasboard).toBeVisible();

  await page.getByRole('button', { name: 'Next to dashboard' }).click();

  //Reload Browser
  await page.reload();
  await page.reload({ waitUntil: 'networkidle' });

  await page.locator('header').getByText('E2E No Geofence Co').click();

  const PTAigen = page.getByText('PT Aigen Global Teknologi');
  await expect(PTAigen).toBeVisible();
  await PTAigen.click();


  await page.getByRole('menuitem', { name: 'team Direktori Karyawan' }).click();
  
  await page.getByRole('menuitem', { name: 'Daftar Karyawan' }).click();
  await expect(page).toHaveURL('https://costwise.digiform.co.id/admin/hr/employees');


  await page.getByRole('button', { name: 'plus Tambah karyawan' }).click();
  await expect(page).toHaveURL('https://costwise.digiform.co.id/admin/hr/employees/new');
  
  // --- Fill Personal Details ---
  await page.getByRole('textbox', { name: 'Nama depan' }).fill('Mohammad');
  await page.getByRole('textbox', { name: 'Nama belakang' }).fill('Rizky');
  await page.getByRole('textbox', { name: 'Email pribadi' }).fill('rizkybots@gmail.com');
  await page.getByRole('textbox', { name: 'Nomor telepon (optional)' }).fill('087780809280');
  await page.getByRole('textbox', { name: 'Tempat lahir (optional)' }).fill('Batam');

  // --- Birth Date ---
  const dateInput = page.locator('.ant-picker-input').first();
  await expect(dateInput).toBeVisible();
  await dateInput.click();

  await page.getByRole('button', { name: 'Choose a year' }).click();

  for (let i = 0; i < 3; i++) {
    await page.getByRole('button', {
      name: 'Last year (Control + left)'
    }).click();
  }

  await page.getByRole('cell', { name: '1996' }).click();
  await page.getByText('May').click();
  await page.getByText('27').click();

  // --- Gender ---
  await page.locator('label').filter({ hasText: 'Laki-laki' }).click();

  // --- Marital Status ---
  const StatusPernikahan = page.getByRole('combobox', { name: 'Status pernikahan' });

  await StatusPernikahan.click();

  const singleOption = page.getByText('Belum menikah', { exact: true });
  await expect(singleOption).toBeVisible({ timeout: 2000 });
  await singleOption.click();

  // --- Blood Type ---
  const bloodTypeDropdown = page.getByRole('combobox', { name: 'Golongan darah (optional)' });
  await expect(bloodTypeDropdown).toBeVisible();
  await bloodTypeDropdown.click();

  const bloodTypeOption = page.getByTitle('O', { exact: true });
  await expect(bloodTypeOption).toBeVisible({ timeout: 2000 });
  await bloodTypeOption.click();

  // --- Religion ---
  await page.getByRole('combobox', { name: 'Agama' }).click();
  await page.getByTitle('Islam').click();


  // --- NIK, Postal Code, Address ---
  await page.getByRole('textbox', { name: 'NIK NIK' }).fill('3674042705961001');

  await page.getByRole('textbox', { name: 'Kode pos (optional)' }).fill('15413');

  await page.getByRole('textbox', { name: 'Alamat KTP (optional)' }).fill('GRAHA PERMAI BLOK B4/3 KEL.SAWAH KEC.CIPUTAT');

  await page.getByRole('checkbox', { name: 'Gunakan alamat KTP sebagai' }).check();

  await page.getByRole('button', { name: 'Lanjut' }).click();

  await page.getByRole('textbox', { name: 'ID Karyawan' }).fill('88888');
  

  // --- Status Pekerjaan ---
  const StatusPekerjaan = page.getByRole('combobox', { name: 'Status pekerjaan' })
  await expect(StatusPekerjaan).toBeVisible();
  await StatusPekerjaan.click();

  const StatusPekerjaanOpsi = page.getByTitle('Active', { exact: true });
  await expect(StatusPekerjaanOpsi).toBeVisible({ timeout: 2000 });
  await StatusPekerjaanOpsi.click();

    // --- Tanggal Bergabung ---
  const Tanggalbergabung = page.getByRole('textbox', { name: 'Tanggal bergabung' });
  await expect(Tanggalbergabung).toBeVisible();
  await Tanggalbergabung.click();
  await page.getByTitle("2026-06-10").click();

  // Dropdown Pilih Cabang //
  const Pilihcabang = page.getByRole('combobox', { name: 'Cabang' });
  await expect(Pilihcabang).toBeVisible();
  await Pilihcabang.click();

// Dropdown Pilih Cabang //
await page.getByRole('combobox', { name: 'Cabang' }).click();

await page
  .locator('div, li, span')
  .filter({ hasText: 'PT Aigen Global Teknologi' })
  .first()
  .click({ force: true });


  // Dropdown Oraganisasi //
  const Organisasi = page.getByRole('combobox', { name: 'Organisasi' });
  await expect(Organisasi).toBeVisible();
  await Organisasi.click();

  const Organisasiopsi = page.getByText('Halalmax Project');
  await expect(Organisasiopsi).toBeVisible();
  await Organisasiopsi.click();

  //Drodown Posisi Jabatan //
  const PosisiJabatan = page.getByRole('combobox', { name: 'Posisi jabatan' });
  await expect(PosisiJabatan).toBeVisible();
  await PosisiJabatan.click();

  const PosisiJabatanopsi = page.getByText('QA Engineer');
  await expect(PosisiJabatanopsi).toBeVisible();
  await PosisiJabatanopsi.click();

  // Dropdown Level Jabatan //
  const LevelJabatan = page.getByRole('combobox', { name: 'Level jabatan' });
  await expect(LevelJabatan).toBeVisible();
  await LevelJabatan.click();

  const LevelJabatanopsi = page.getByText('J1 - Junior');
  await expect(LevelJabatanopsi).toBeVisible();
  await LevelJabatanopsi.click();

  // Dropdown Garis Persetuan //
  await page.getByRole('combobox', { name: 'Garis persetujuan (optional)' }).fill('hrm');
  await page.getByText('HRM-AGT-001 - HR Manager').click();

  // Dropdown Manager //
  await page.getByRole('combobox', { name: 'Manajer (optional)' }).fill('hrs');
  await page.getByText('HRS-NFT-002 - HR Specialist').click();

      // --- Tanggal Bergabung ---
  const MulaiKontrak = page.getByRole('textbox', { name: 'Mulai kontrak (optional)' });
  await expect(MulaiKontrak).toBeVisible();
  await MulaiKontrak.click();
  await page.getByRole('table').getByTitle('-06-10').click();

       // --- Tanggal Berakhir ---
const input = page.getByRole('textbox', { name: /akhir kontrak/i });
await input.click();

// langsung klik (Playwright auto-wait)
await page.getByRole('button', { name: /month|choose a month/i }).click();

// pilih bulan
await page.getByRole('option', { name: /dec/i }).click();

// pilih tanggal
await page.getByText('10', { exact: true }).click();
  await page.getByRole('textbox', { name: 'Catatan (optional)' }).fill('Tes tes tes tes tes tes tes tes tes tes tes');
  
  await page.getByRole('button', { name: 'Lanjut' }).click();
  
  await page.getByRole('spinbutton', { name: 'Gaji pokok' }).fill('10,000,0000');
  
  const NamaBank = page.getByRole('combobox', { name: 'Nama bank' });
  await expect(NamaBank).toBeVisible();
  await NamaBank.click();
 
  const NamaBankopsi = page.getByText('Mandiri');
  await expect(NamaBankopsi).toBeVisible();
  await NamaBankopsi.click();

  await page.getByRole('textbox', { name: 'Nomor rekening' }).fill('12345678910');

  await page.getByRole('textbox', { name: 'Nama pemilik rekening' }).fill('Testing Kibot');
  
});