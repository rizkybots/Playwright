const { generateFirstName, generateLastName } = require("./nameGenerator");

function generateFullName() {
  return `${generateFirstName()} ${generateLastName()}`;
}

function generateUniqueEmergencyContactName(excludeFullName, maxRetry = 10) {
  let attempt = 0;
  let name = "";

  const normalizedExclude = (excludeFullName || "").toLowerCase().trim();

  do {
    name = generateFullName();

    attempt++;

    if (attempt >= maxRetry) {
      throw new Error("Failed to generate unique emergency contact name");
    }
  } while (name.toLowerCase().trim() === normalizedExclude);

  return name;
}

module.exports = {
  generateUniqueEmergencyContactName,
};
