// helpers/nameGenerator.js

const firstNames = [
  "Andi",
  "Budi",
  "Citra",
  "Dewi",
  "Eko",
  "Fajar",
  "Gita",
  "Hendra",
  "Indra",
  "Joko",
  "Kartika",
  "Lina",
  "Mira",
  "Nanda",
  "Omar",
  "Putri",
  "Raka",
  "Sari",
  "Tono",
  "Umar",
  "Vina",
  "Wahyu",
  "Xena",
  "Yudi",
  "Zahra",
];

const lastNames = [
  "Santoso",
  "Wijaya",
  "Kusuma",
  "Pratama",
  "Hidayat",
  "Nugroho",
  "Saputra",
  "Wibowo",
  "Setiawan",
  "Rahayu",
  "Susanto",
  "Hartono",
  "Putra",
  "Sari",
  "Utama",
  "Permata",
  "Gunawan",
  "Halim",
  "Irawan",
  "Jaya",
];

function generateFirstName() {
  return firstNames[Math.floor(Math.random() * firstNames.length)];
}

function generateLastName() {
  return lastNames[Math.floor(Math.random() * lastNames.length)];
}

function generateFullName() {
  return `${generateFirstName()} ${generateLastName()}`;
}

module.exports = { generateFirstName, generateLastName, generateFullName };
