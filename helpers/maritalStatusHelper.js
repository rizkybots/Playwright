// helpers/maritalStatusHelper.js

const maritalOptions = ["Single", "Married", "Divorced", "Widowed"];

async function fillMaritalStatusIfEmpty(page) {
  const maritalContainer = page.locator(".ant-form-item").filter({
    has: page.locator(".ant-form-item-label").filter({
      hasText: "Marital Status",
    }),
  });

  const selectionItem = maritalContainer.locator(".ant-select-selection-item");

  const displayedText = await selectionItem
    .getAttribute("title")
    .catch(() => "");

  if (displayedText && displayedText.trim() !== "") {
    console.log(
      `[MaritalStatus] Sudah terisi: "${displayedText.trim()}" → skip`,
    );

    return displayedText.trim();
  }

  const randomOption =
    maritalOptions[Math.floor(Math.random() * maritalOptions.length)];

  console.log(`[MaritalStatus] Kosong → isi dengan: "${randomOption}"`);

  await maritalContainer.scrollIntoViewIfNeeded();

  const selector = maritalContainer.locator(".ant-select-selector");

  await selector.click();

  await page.waitForTimeout(300);

  await page.keyboard.type(randomOption);

  await page.keyboard.press("Enter");

  console.log(`[MaritalStatus] Berhasil memilih: "${randomOption}"`);

  return randomOption;
}

module.exports = {
  fillMaritalStatusIfEmpty,
};
