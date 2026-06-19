// helpers/emailGenerator.js

function generateEmail(firstName, lastName) {
  const random = Math.floor(Math.random() * 9000) + 1000; // 1000-9999
  const domains = ["gmail.com", "yahoo.com", "outlook.com", "hotmail.com"];
  const domain = domains[Math.floor(Math.random() * domains.length)];

  // Bersihkan spasi dan lowercase
  const cleanFirst = firstName.toLowerCase().replace(/\s+/g, "");
  const cleanLast = lastName.toLowerCase().replace(/\s+/g, "");

  return `${cleanFirst}.${cleanLast}${random}@${domain}`;
}

module.exports = { generateEmail };
