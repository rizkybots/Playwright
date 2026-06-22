// helpers/randomGender.js

const genderOptions = ["Male", "Female", "Other"];

async function fillGenderIfEmpty(page) {
  const genderContainer = page.locator(".ant-form-item").filter({
    has: page.locator(".ant-form-item-label").filter({
      hasText: "Gender",
    }),
  });

  const selectionItem = genderContainer.locator(".ant-select-selection-item");

  const displayedText = await selectionItem
    .getAttribute("title")
    .catch(() => "");

  if (displayedText && displayedText.trim() !== "") {
    console.log(`[Gender] Sudah terisi: "${displayedText.trim()}" → skip`);

    return displayedText.trim();
  }

  const randomOption =
    genderOptions[Math.floor(Math.random() * genderOptions.length)];

  console.log(`[Gender] Kosong → isi dengan: "${randomOption}"`);

  await genderContainer.scrollIntoViewIfNeeded();

  const selector = genderContainer.locator(".ant-select-selector");

  await selector.click();

  await page.waitForTimeout(500);

  // pilih option via keyboard
  await page.keyboard.type(randomOption);

  await page.keyboard.press("Enter");

  console.log(`[Gender] Berhasil memilih: "${randomOption}"`);

  return randomOption;
}

module.exports = {
  fillGenderIfEmpty,
};
