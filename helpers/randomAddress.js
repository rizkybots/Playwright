const addressList = [
  "Jl. Sudirman No. 10, Jakarta",
  "Jl. Gatot Subroto No. 25, Bandung",
  "Jl. Ahmad Yani No. 15, Surabaya",
  "Jl. Diponegoro No. 8, Yogyakarta",
  "Jl. Merdeka No. 20, Medan",
];

function generateRandomAddress() {
  return addressList[Math.floor(Math.random() * addressList.length)];
}

async function fillAddressRandom(page) {
  // ✅ FIX: pakai selector yang benar
  const addressField = page.locator("#citizenIDAddress");

  await addressField.waitFor({
    state: "visible",
    timeout: 15000,
  });

  const randomAddress = generateRandomAddress();

  console.log(`[Address] diisi random: "${randomAddress}"`);

  await addressField.fill(randomAddress);

  return randomAddress;
}

module.exports = {
  fillAddressRandom,
};
