function generatePostalCodeByNationality(nationality) {
  const nat = (nationality || "").toLowerCase();

  // 🇮🇩 Indonesia
  if (nat.includes("indonesian")) {
    return String(Math.floor(10000 + Math.random() * 90000));
  }

  // 🇯🇵 Japan
  if (nat.includes("japanese")) {
    return String(Math.floor(1000000 + Math.random() * 9000000));
  }

  // 🇺🇸 USA
  if (nat.includes("american")) {
    return String(Math.floor(10000 + Math.random() * 90000));
  }

  // 🇬🇧 UK
  if (nat.includes("british")) {
    return "SW1A 1AA";
  }

  // 🇸🇬 Singapore
  if (nat.includes("singaporean")) {
    return String(Math.floor(100000 + Math.random() * 900000));
  }

  // fallback
  return String(Math.floor(10000 + Math.random() * 90000));
}

async function fillPostalCodeByNationality(page, testData) {
  // FIX 2 👉 ambil dari object, bukan variable bebas
  const nationality = testData?.nationality;

  const postalField = page.locator(
    '#postalCode, input[name="postalCode"], #zipCode, #postal_code',
  );

  await postalField.waitFor({
    state: "visible",
    timeout: 15000,
  });

  const postalCode = generatePostalCodeByNationality(nationality);

  console.log(`[PostalCode] nationality: ${nationality} → ${postalCode}`);

  await postalField.fill(postalCode);

  return postalCode;
}

module.exports = {
  fillPostalCodeByNationality,
};
