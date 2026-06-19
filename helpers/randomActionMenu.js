// helpers/randomActionMenu.js

async function clickRandomActionMenu(page) {
  // Ambil semua button "Menu aksi" yang ada di halaman
  const actionButtons = page.getByRole("button", { name: "Menu aksi" });

  // Hitung total button
  const count = await actionButtons.count();
  console.log(`Total Menu aksi ditemukan: ${count}`);

  if (count === 0) {
    throw new Error("Tidak ada button Menu aksi ditemukan!");
  }

  // Random pilih index 0 sampai count-1
  const randomIndex = Math.floor(Math.random() * count);
  console.log(`Button dipilih index ke: ${randomIndex}`);

  // Klik button yang terpilih
  await actionButtons.nth(randomIndex).click();

  return randomIndex;
}

module.exports = { clickRandomActionMenu };
