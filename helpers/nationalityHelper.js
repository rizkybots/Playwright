// helpers/nationalityHelper.js

const cityToNationality = {
  // Indonesia
  Jakarta: "Indonesian",
  Bandung: "Indonesian",
  Surabaya: "Indonesian",
  Medan: "Indonesian",
  Semarang: "Indonesian",
  Yogyakarta: "Indonesian",
  Makassar: "Indonesian",
  Denpasar: "Indonesian",
  Palembang: "Indonesian",
  Malang: "Indonesian",
  Bogor: "Indonesian",
  Bekasi: "Indonesian",
  Depok: "Indonesian",
  Solo: "Indonesian",
  Balikpapan: "Indonesian",

  // Global
  Tokyo: "Japanese",
  Osaka: "Japanese",
  Seoul: "South Korean",
  Busan: "South Korean",
  Singapore: "Singaporean",
  Bangkok: "Thai",
  "Kuala Lumpur": "Malaysian",
  Hanoi: "Vietnamese",
  Manila: "Filipino",
  "New York": "American",
  "Los Angeles": "American",
  Chicago: "American",
  London: "British",
  Berlin: "German",
  Paris: "French",
  Sydney: "Australian",
  Toronto: "Canadian",
  Dubai: "Emirati",
};

async function fillNationalityByBirthPlace(page, birthPlace) {
  const nationalityField = page.locator("#nationality");
  const nationality = cityToNationality[birthPlace] || "Indonesian";

  console.log(
    `[Nationality] BirthPlace: "${birthPlace}" → Nationality: "${nationality}"`,
  );

  await nationalityField.clear();
  await nationalityField.fill(nationality);

  return nationality;
}

module.exports = { fillNationalityByBirthPlace };
