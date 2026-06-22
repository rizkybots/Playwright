// helpers/religionHelper.js

const religionOptions = [
  "Islam",
  "Kristen",
  "Katolik",
  "Protestan",
  "Konghucu",
  "Buddha",
  "Hindu",
];

async function fillOrClearReligion(page) {
  const religionField = page.locator("#religion");
  const currentValue = await religionField.inputValue();

  // ✅ Kalau sudah terisi → ganti dengan random yang berbeda
  if (currentValue && currentValue.trim() !== "") {
    const otherOptions = religionOptions.filter(
      (r) => r !== currentValue.trim(),
    );
    const randomOption =
      otherOptions[Math.floor(Math.random() * otherOptions.length)];
    console.log(
      `[Religion] Sudah terisi: "${currentValue.trim()}" → diganti: "${randomOption}"`,
    );
    await religionField.clear();
    await religionField.fill(randomOption);
    return randomOption;
  }

  // Kosong → isi random
  const randomOption =
    religionOptions[Math.floor(Math.random() * religionOptions.length)];
  console.log(`[Religion] Kosong → isi dengan: "${randomOption}"`);
  await religionField.fill(randomOption);
  return randomOption;
}

// ✅ Export nama yang sama dengan yang dipakai di test
module.exports = { fillOrClearReligion };
