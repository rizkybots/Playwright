const citizenList = [
  "Jl. KH. Hasyim Ashari No. 2 KM 02",
  "Jl. Otto Iskandar Dinatan No. 20",
  "Jl. Imam Bonjol No. 35",
  "Jl. Gatot Subroto No. 32",
  "Jl. Kepala Bapak Kau",
  "Myeongdong-gil",
  "Garosu-gil ",
  "Insadong-gil",
];

function generateCitizenAddress() {
  return citizenList[Math.floor(Math.random() * citizenList.length)];
}

async function fillCitizenRandom(page) {
  const citizenField = page.locator("#residentialAddress");

  await citizenField.waitFor({
    state: "visible",
    timeout: 15000,
  });

  const randomCitizen = generateCitizenAddress();
  console.log(`[Address] diisi random: "${randomCitizen}"`);
  await citizenField.fill(randomCitizen);

  return randomCitizen;
}

module.exports = {
  fillCitizenRandom,
};
