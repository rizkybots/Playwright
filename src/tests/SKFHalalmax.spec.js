import { test, expect } from '@playwright/test';

test('full workflow Sekretariat Komite Fatwa', async ({ page }, testInfo) => {
  test.setTimeout(1600000);

  const attachScreenshot = async (name) => {
    await testInfo.attach(name, {
      body: await page.screenshot({
        fullPage: true
      }),
      contentType: 'image/png'
    });
  };

  // 1. Buka halaman
  await page.goto('https://staging-halalmaxcert.indonesiancloud.com/');

  // 2. Navigasi menu awal
  await page.locator('.w-8\\/12 > div > .flex.flex-col > .relative > .border').click();
  await page.getByText('Sekretariat Komite Fatwa').click();
  await page.getByRole('button', { name: 'Konfirmasi' }).click();
  await page.getByRole('button', { name: 'Masuk sebagai Sekretariat' }).click();

  // 3. Login
  const emailInput = page.getByRole('textbox', { name: 'Masukkan Alamat Email' });
  await emailInput.fill('WIMPYAN');

  const passwordInput = page.getByRole('textbox', { name: 'Masukkan Kata Sandi' });
  await passwordInput.fill('Development1Halal.go.id');

  await page.getByRole('button', { name: 'Masuk' }).click();

  // 4. Pastikan masuk ke halaman daftar pengajuan
  await page.waitForURL('**/daftar-pengajuan', { timeout: 30000 });
  await expect(page).toHaveURL(
    'https://staging-halalmaxcert.indonesiancloud.com/daftar-pengajuan'
  );

  await attachScreenshot('01 - Login Berhasil');

  // 5. Popup Mengerti
  const mengertiButton = page.getByRole('button', { name: 'Mengerti' });

  try {
    await mengertiButton.waitFor({
      state: 'visible',
      timeout: 15000,
    });

    await mengertiButton.click();

    await page
      .locator('div.fixed.inset-0')
      .filter({ has: mengertiButton })
      .waitFor({
        state: 'hidden',
        timeout: 15000,
      });

    console.log('Popup Mengerti diklik dan ditutup');
  } catch {
    console.log('Popup Mengerti tidak muncul atau sudah tertutup');
  }

  // 6. Pastikan overlay hilang
  await page
    .locator('div.fixed.inset-0')
    .waitFor({
      state: 'hidden',
      timeout: 15000,
    })
    .catch(() => {
      console.log('Tidak ada overlay aktif atau sudah hilang');
    });

  // 7. Klik ikon lonceng notifikasi
  await page.locator('svg').nth(4).click();

  await expect(page).toHaveURL(
    'https://staging-halalmaxcert.indonesiancloud.com/pengajuan-baru'
  );

  await attachScreenshot('02 - Halaman Pengajuan Baru');

  // 8. Tunggu daftar pengajuan muncul
  await page
    .getByText(/No Pendaftaran\s*:\s*\d+/)
    .first()
    .waitFor({
      state: 'visible',
      timeout: 10000,
    });

  // 9. Pilih No Pendaftaran random
  const daftarNoPendaftaran = page.getByText(
    /No Pendaftaran\s*:\s*\d+/
  );

  const jumlah = await daftarNoPendaftaran.count();

  if (jumlah === 0) {
    throw new Error('Tidak ada No Pendaftaran ditemukan.');
  }

  const indexRandom = Math.floor(Math.random() * jumlah);
  const selectedNoPendaftaran = daftarNoPendaftaran.nth(indexRandom);

  const noPendaftaranClean = (
    await selectedNoPendaftaran.textContent()
  )?.trim();

  console.log(
    `No Pendaftaran dipilih random: ${noPendaftaranClean}`
  );

  // 10. Ambil Penugasan
  const row = selectedNoPendaftaran.locator(
    'xpath=ancestor::*[.//button[normalize-space()="Ambil Penugasan"]][1]'
  );

  await row.scrollIntoViewIfNeeded();

  const ambilPenugasanButton = row.getByRole('button', {
    name: 'Ambil Penugasan',
  });

  await ambilPenugasanButton.waitFor({
    state: 'visible',
    timeout: 10000,
  });

  console.log(
    `Klik Ambil Penugasan untuk ${noPendaftaranClean}`
  );

  await ambilPenugasanButton.click();

  // 11. Masuk ke menu Proses Sidang Sekretariat
  await page.getByText('Proses Sidang Sekretariat').click();

  await page.waitForURL('**/daftar-pengajuan', {
    timeout: 30000,
  });

  const noPendaftaranAngka =
    noPendaftaranClean?.match(/\d+/)?.[0];

  if (!noPendaftaranAngka) {
    throw new Error(
      `Format No Pendaftaran tidak valid: ${noPendaftaranClean}`
    );
  }

  console.log(
    `Mencari No Pendaftaran / ID Pengajuan: ${noPendaftaranAngka}`
  );

  await attachScreenshot(
    `03 - Pengajuan ${noPendaftaranAngka}`
  );

  await page.getByText('ID Pengajuan').click();
  await page.waitForTimeout(1000);

  await attachScreenshot('04 - Proses Sidang Sekretariat');

  // 12. Loop cari No Pendaftaran di tabel dengan Next page aman
  let found = false;
  let pageNumber = 1;

  while (!found) {
    console.log(`Cek tabel halaman ke-${pageNumber}`);

    await page
      .getByRole('row')
      .first()
      .waitFor({
        state: 'visible',
        timeout: 10000,
      });

    const targetRow = page
      .getByRole('row')
      .filter({
        hasText: noPendaftaranAngka,
      });

    if ((await targetRow.count()) > 0) {
      found = true;

      const selectedRow = targetRow.first();

      await selectedRow.scrollIntoViewIfNeeded();

      const lihatButton = selectedRow
        .locator('div.cursor-pointer')
        .filter({
          hasText: 'Lihat',
        });

      await lihatButton.waitFor({
        state: 'visible',
        timeout: 10000,
      });

      const expectedUrl =
        `https://staging-halalmaxcert.indonesiancloud.com/sertifikasi/${noPendaftaranAngka}/fatwa`;

      console.log(
        `Klik Lihat untuk No Pendaftaran: ${noPendaftaranAngka}`
      );

      await lihatButton.click();

      await page.waitForURL(expectedUrl, {
        timeout: 30000,
        waitUntil: 'domcontentloaded',
      });

      await expect(page).toHaveURL(expectedUrl);

      await page.waitForLoadState('domcontentloaded', {
        timeout: 30000,
      });

      await page
        .waitForLoadState('networkidle', {
          timeout: 15000,
        })
        .catch(() => {
          console.log(
            'Network belum idle sepenuhnya, tetapi DOM sudah loaded.'
          );
        });

      console.log(
        `Berhasil masuk halaman detail fatwa: ${page.url()}`
      );

      await attachScreenshot('05 - Detail Fatwa');

      break;
    }

    console.log(
      `No Pendaftaran ${noPendaftaranAngka} belum ditemukan di halaman ke-${pageNumber}`
    );

    const nextButton = page.locator(
      '[aria-label="Next page"]'
    );

    const isNextVisible = await nextButton
      .isVisible()
      .catch(() => false);

    const isNextDisabled = await nextButton
      .isDisabled()
      .catch(() => false);

    if (!isNextVisible || isNextDisabled) {
      console.log(
        `No Pendaftaran ${noPendaftaranAngka} tidak ditemukan sampai halaman terakhir.`
      );
      break;
    }

    console.log('Klik Next page');

    await nextButton.click();
    await page.waitForTimeout(2500);

    await page
      .getByRole('row')
      .first()
      .waitFor({
        state: 'visible',
        timeout: 10000,
      });

    pageNumber++;
  }

  await page.getByRole('button', { name: 'Tandai OK' }).click();

  const iyaButton = page.getByRole('button', {
    name: 'Iya',
  });

  await expect(iyaButton).toBeVisible({
    timeout: 10000,
  });

  await Promise.all([
    page.waitForURL(
      'https://staging-halalmaxcert.indonesiancloud.com/daftar-pengajuan?status=on-review',
      {
        timeout: 30000,
        waitUntil: 'domcontentloaded',
      }
    ),
    iyaButton.click(),
  ]);

  await expect(page).toHaveURL(
    'https://staging-halalmaxcert.indonesiancloud.com/daftar-pengajuan?status=on-review'
  );

  await attachScreenshot('06 - Status On Review');

  console.log(
    'Berhasil klik Iya dan berpindah ke halaman daftar pengajuan status on-review'
  );

  await page.waitForTimeout(5000);
});