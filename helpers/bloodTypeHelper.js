// helpers/bloodTypeHelper.js

const bloodTypeOptions = ["A", "B", "AB", "O"];

async function fillOrReplaceBloodType(page) {
  const bloodTypeField = page.locator("#bloodType");
  const currentValue = await bloodTypeField.inputValue();

  if (currentValue && currentValue.trim() !== "") {
    // ✅ Sudah terisi → hapus lalu ganti dengan random yang berbeda
    const otherOptions = bloodTypeOptions.filter(
      (b) => b !== currentValue.trim(),
    );
    const randomOption =
      otherOptions[Math.floor(Math.random() * otherOptions.length)];
    console.log(
      `[BloodType] Sudah terisi: "${currentValue.trim()}" → diganti: "${randomOption}"`,
    );
    await bloodTypeField.clear();
    await bloodTypeField.fill(randomOption);
    return randomOption;
  }

  // ✅ Kosong → isi random
  const randomOption =
    bloodTypeOptions[Math.floor(Math.random() * bloodTypeOptions.length)];
  console.log(`[BloodType] Kosong → isi dengan: "${randomOption}"`);
  await bloodTypeField.fill(randomOption);
  return randomOption;
}

module.exports = { fillOrReplaceBloodType };
