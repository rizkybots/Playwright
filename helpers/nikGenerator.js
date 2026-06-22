function generateRandomNIK() {
  let nik = "";

  for (let i = 0; i < 16; i++) {
    nik += Math.floor(Math.random() * 10);
  }

  return nik;
}

async function fillNIK(page) {
  const nikField = page.locator("#ktp");

  await nikField.waitFor({
    state: "visible",
    timeout: 15000,
  });

  const nik = generateRandomNIK();

  console.log(`[NIK] diisi: ${nik}`);

  await nikField.fill(nik);

  return nik;
}

module.exports = {
  fillNIK,
};
