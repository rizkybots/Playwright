const { test, expect } = require("@playwright/test");

const { clickRandomActionMenu } = require("../../helpers/randomActionMenu");

const {
  generateFirstName,
  generateLastName,
  generateFullName,
} = require("../../helpers/nameGenerator");

const { generateEmail } = require("../../helpers/emailGenerator");
const { generatePhoneNumber } = require("../../helpers/generatePhoneNumber");
const { generateRandomDate } = require("../../helpers/generateDOB");
const { generateBirthPlace } = require("../../helpers/generateBirthPlace");
const { generateGender } = require("../../helpers/randomGender");

test.setTimeout(1200000);

test("Add New Employee Flow @costwise", async ({ page }) => {
  // =========================
  // 1. LOGIN & LANDING
  // =========================
  await test.step("Login as HR Employee", async () => {
    await page.goto("https://costwise.digiform.co.id/login");

    await page
      .getByRole("button", { name: "✓ Human Resources Employee" })
      .click();

    await expect(
      page.getByRole("button", { name: "Next to dashboard" }),
    ).toBeVisible();

    await page.getByRole("button", { name: "Next to dashboard" }).click();
  });

  // =========================
  // 2. NAVIGATION
  // =========================
  await test.step("Navigate to employee list", async () => {
    await page.reload();
    await page.reload({ waitUntil: "networkidle" });

    await page.locator("header").getByText("E2E No Geofence Co").click();

    await expect(page.getByText("PT Aigen Global Teknologi")).toBeVisible();
    await page.getByText("PT Aigen Global Teknologi").click();

    await page
      .getByRole("menuitem", { name: "team Direktori Karyawan" })
      .click();
    await page.getByRole("menuitem", { name: "Daftar Karyawan" }).click();

    await expect(page).toHaveURL(
      "https://costwise.digiform.co.id/admin/hr/employees",
    );
  });

  // =========================
  // 3. OPEN EMPLOYEE PROFILE
  // =========================
  await test.step("Open employee profile", async () => {
    const index = await clickRandomActionMenu(page);
    console.log(`Clicked action menu index: ${index}`);

    await page.getByRole("menuitem", { name: "Lihat Profil" }).click();
    await page.getByRole("button", { name: "Edit Personal Info" }).click();
  });

  // =========================
  // 4. GENERATE TEST DATA
  // =========================
  const firstName = generateFirstName();
  const lastName = generateLastName();
  const fullName = generateFullName();

  const email = generateEmail(firstName, lastName);

  const phone = generatePhoneNumber();
  let secondaryPhone = generatePhoneNumber();

  while (secondaryPhone === phone) {
    secondaryPhone = generatePhoneNumber();
  }

  const dob = generateRandomDate();
  const birthPlace = generateBirthPlace();

  // (optional debug only)
  // console.log({ firstName, lastName, fullName, email, phone, secondaryPhone, dob, birthPlace });

  // =========================
  // 5. FILL FORM
  // =========================
  await test.step("Fill personal information form", async () => {
    await page.getByLabel("Given Name").fill(firstName);
    await page.getByLabel("Family Name").fill(lastName);

    await page.locator("#email").fill(email);

    await page.locator("#phone").fill(phone);
    await page.locator("#secondaryPhone").fill(secondaryPhone);

    const dateField = page.locator("#dateOfBirth");
    await dateField.fill(dob);
    await dateField.press("Enter");
    await expect(dateField).toHaveValue(dob);

    const birthPlaceField = page.locator("#birthPlace");
    await birthPlaceField.fill(birthPlace);
    await expect(birthPlaceField).toHaveValue(birthPlace);
  });

  // Isi Gender kalo KOSONG, KALO ADA ISI GAUSAH GANTI BUKAN THAILAND INI

  await test.step("Change Gender IF isEmpty", async () => {
    const genderValue = await page
      .locator(".ant-select-selection-item")
      .first()
      .textContent();

    const normalizedGender = genderValue?.trim() || "";

    const placeholderVisible = await page
      .locator(".ant-select-selection-placeholder")
      .isVisible()
      .catch(() => false);

    const isGenderEmpty =
      placeholderVisible ||
      !normalizedGender ||
      normalizedGender.toLowerCase().includes("select");

    if (isGenderEmpty) {
      const gender = generateGender();

      const genderSelect = page
        .locator(".ant-select")
        .filter({ hasText: "Gender" });

      await genderSelect.click();
      await page.getByRole("option", { name: gender }).click();

      console.log(`Gender set to: ${gender}`);
    } else {
      console.log(`Gender already filled: ${normalizedGender} (SKIP)`);
    }
  });
});
