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

const { fillGenderIfEmpty } = require("../../helpers/randomGender");

const {
  fillMaritalStatusIfEmpty,
} = require("../../helpers/maritalStatusHelper");

const { fillOrClearReligion } = require("../../helpers/religionHelper");

const { fillOrReplaceBloodType } = require("../../helpers/bloodTypeHelper");

const {
  fillNationalityByBirthPlace,
} = require("../../helpers/nationalityHelper");

const { fillAddressRandom } = require("../../helpers/randomAddress");
const { fillCitizenRandom } = require("../../helpers/randomCitizen");

const {
  fillPostalCodeByNationality,
} = require("../../helpers/postalCodeHelper");
const {
  generateUniqueEmergencyContactName,
} = require("../../helpers/emergencyContactGenerator");
const { fillEmergencyRelation } = require("../../helpers/relationshipHelper");
const { fillNIK } = require("../../helpers/nikGenerator");

test.setTimeout(1200000);

test("Add New Employee Flow @costwise", async ({ page }) => {
  // =========================
  // GLOBAL TEST DATA (FIX 2)
  // =========================
  const testData = {};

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

  // =========================
  // 6. OPTIONAL FIELDS (FIX 2 PATTERN)
  // =========================

  await test.step("Change Gender IF Empty", async () => {
    testData.gender = await fillGenderIfEmpty(page);
    console.log(`Gender: ${testData.gender}`);
  });

  await test.step("Change Marital Status IF Empty", async () => {
    testData.maritalStatus = await fillMaritalStatusIfEmpty(page);

    console.log(`Marital: ${testData.maritalStatus}`);
  });

  await test.step("Change Religion", async () => {
    testData.religion = await fillOrClearReligion(page);

    console.log("Religion:", testData.religion);
  });

  await test.step("Change Blood Type", async () => {
    testData.bloodType = await fillOrReplaceBloodType(page);

    console.log("Blood:", testData.bloodType);
  });

  await test.step("Change Nationality", async () => {
    console.log("Birth Place:", birthPlace);

    testData.nationality = await fillNationalityByBirthPlace(page, birthPlace);

    console.log("Nationality:", testData.nationality);
  });

  await test.step("Fill NIK", async () => {
    testData.nik = await fillNIK(page);

    console.log("NIK:", testData.nik);
  });

  await test.step("Fill Address Random", async () => {
    testData.address = await fillAddressRandom(page);

    console.log("Address:", testData.address);
  });

  await test.step("Fill Citizen Address Random", async () => {
    testData.citizen = await fillCitizenRandom(page);

    console.log("Citizen:", testData.citizen);
  });

  // =========================
  // 7. POSTAL CODE (FIXED)
  // =========================
  await test.step("Fill Postal Code", async () => {
    testData.postalCode = await fillPostalCodeByNationality(page, testData);

    console.log("Postal Code:", testData.postalCode);
  });

  await test.step("Fill Emergency Contact Name", async () => {
    testData.emergencyContact = generateUniqueEmergencyContactName(
      `${firstName} ${lastName}`,
    );

    await page.locator("#emergencyContactName").fill(testData.emergencyContact);

    console.log("Emergency Contact:", testData.emergencyContact);
  });
  await test.step("Fill Emergency Contact Relation", async () => {
    testData.emergencyRelation = await fillEmergencyRelation(page);

    console.log("Relation:", testData.emergencyRelation);
  });

  await test.step("Klik Save", async () => {
    await page.getByRole("button", { name: "Save" }).click();
  });
});
