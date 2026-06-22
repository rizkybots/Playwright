import { test, expect } from "@playwright/test";
import path from "path";

test.describe("Employee Transfer @costwise", () => {
  test.setTimeout(1200000);

  test("employee transfer tanpa login ulang", async ({ page }, testInfo) => {
    // =========================
    // 1. LOGIN & LANDING
    // =========================
    await test.step("Login as HR Employee", async () => {
      await page.goto("https://costwise.digiform.co.id/");

      await page
        .getByRole("button", { name: "✓ Human Resources Employee" })
        .click();

      await expect(
        page.getByRole("button", { name: "Next to dashboard" }),
      ).toBeVisible();

      await page.getByRole("button", { name: "Next to dashboard" }).click();
      await page.reload({ waitUntil: "networkidle" });
    });

    // =========================
    // 2. NAVIGATE TO EMPLOYEE TRANSFER
    // =========================
    await test.step("Navigate to Employee Transfer", async () => {
      await page.getByText("Direktori Karyawan").click();
      await page.getByText("Employee Transfer").click();
      await page.getByRole("button", { name: "plus Buat transfer" }).click();
    });

    await test.step("Select random employee from table", async () => {
      await page.getByRole("button", { name: "Pilih" }).click();

      // ✅ Tunggu modal terbuka dulu - pakai page.waitForSelector
      await page.waitForSelector(".ant-modal-content", {
        state: "visible",
        timeout: 10000,
      });

      // ✅ Scope semua locator ke dalam modal
      const modal = page.locator(".ant-modal-content");

      // ✅ Tunggu rows dengan .waitFor() bukan .waitForSelector()
      await modal
        .locator("tbody.ant-table-tbody tr.ant-table-row")
        .first()
        .waitFor({ state: "visible", timeout: 10000 });

      const rows = modal.locator("tbody.ant-table-tbody tr.ant-table-row");
      const rowCount = await rows.count();
      console.log(`Total employee ditemukan: ${rowCount}`);

      const randomIndex = Math.floor(Math.random() * rowCount);
      console.log(`Employee dipilih index ke: ${randomIndex}`);

      await rows.nth(randomIndex).locator("td").first().click();

      const employeeName = await rows
        .nth(randomIndex)
        .locator("td")
        .nth(1)
        .textContent();
      console.log(`Employee dipilih: ${employeeName?.trim()}`);

      await modal.getByRole("button", { name: "Simpan" }).click();
    });
    await test.step("Fill transfer form", async () => {
      // =========================
      // Tanggal Efektif
      // =========================
      await page.getByRole("textbox", { name: "* Tanggal Efektif" }).click();

      await page.getByText("26", { exact: true }).last().click();

      // =========================
      // Jenis Transfer
      // =========================
      await page.getByRole("combobox", { name: "* Jenis Transfer" }).click();

      await page
        .locator(".ant-select-dropdown")
        .getByText("Perpanjang Kontrak", { exact: true })
        .click();

      // =========================
      // Status Kepegawaian
      // =========================
      await page.getByRole("combobox", { name: "Status Kepegawaian" }).click();

      await page
        .locator(".ant-select-dropdown")
        .getByText("Active", { exact: true })
        .click();

      // =========================
      // Cabang
      // =========================
      await page.getByRole("combobox", { name: "Cabang" }).click();

      await page
        .locator(".ant-select-dropdown")
        .getByText("PT Aigen Global Teknologi", { exact: true })
        .click();

      // =========================
      // Organisasi
      // =========================
      await page.getByRole("combobox", { name: "Organisasi" }).click();

      await page
        .locator(".ant-select-dropdown")
        .getByText("Halalmax Project", { exact: true })
        .click();

      // =========================
      // Jabatan
      // =========================
      await page
        .getByRole("combobox", { name: "Jabatan", exact: true })
        .click();

      await page
        .locator(".ant-select-dropdown")
        .getByText("QA Engineer", { exact: true })
        .click();

      // =========================
      // Level Jabatan
      // =========================
      await page.getByRole("combobox", { name: "Level Jabatan" }).click();

      await page
        .locator(".ant-select-dropdown")
        .getByText("J1 - Junior", { exact: true })
        .click();

      // =========================
      // Garis Persetujuan Random
      // =========================
      await page.getByRole("combobox", { name: "Garis Persetujuan" }).click();

      const approvalDropdown = page.locator(".ant-select-dropdown:visible");

      await approvalDropdown.waitFor({
        state: "visible",
      });

      const approvalOptions = approvalDropdown.locator(
        ".ant-select-item-option",
      );

      const approvalCount = await approvalOptions.count();

      console.log(`Total Garis Persetujuan: ${approvalCount}`);

      const randomApproval = Math.floor(Math.random() * approvalCount);

      const approvalText = await approvalOptions
        .nth(randomApproval)
        .innerText();

      console.log(`Garis Persetujuan dipilih: ${approvalText}`);

      await approvalOptions.nth(randomApproval).click();

      // =========================
      // Manajer Random
      // =========================
      await page.getByRole("combobox", { name: "Manajer" }).click();

      const managerDropdown = page.locator(".ant-select-dropdown:visible");

      await managerDropdown.waitFor({
        state: "visible",
      });

      const managerOptions = managerDropdown.locator(".ant-select-item-option");

      const managerCount = await managerOptions.count();

      console.log(`Total Manajer: ${managerCount}`);

      const randomManager = Math.floor(Math.random() * managerCount);

      const managerText = await managerOptions.nth(randomManager).innerText();

      console.log(`Manajer dipilih: ${managerText}`);

      await managerOptions.nth(randomManager).click();
    });
    // =========================
    // 5. UPLOAD FILE
    // =========================
    await test.step("Upload supporting document", async () => {
      // ✅ Pakai testInfo.file untuk dapat path relatif tanpa __dirname
      const filePath = path.resolve(
        path.dirname(testInfo.file),
        "../../fixtures/WhatsApp Image 2026-04-21 at 17.32.02.jpeg",
      );

      const uploadInput = page.locator('input[type="file"]');
      await uploadInput.waitFor({ state: "attached" });
      await uploadInput.setInputFiles(filePath);

      console.log(`File uploaded: ${path.basename(filePath)}`);
    });

    // =========================
    // 6. SUBMIT
    // =========================
    await test.step("Submit transfer", async () => {
      await page.getByRole("button", { name: "Ajukan Transfer" }).click();

      await expect(page).toHaveURL(
        "https://costwise.digiform.co.id/admin/hr/employee-transfer",
      );

      console.log("Transfer berhasil diajukan!");
    });
  });
});
