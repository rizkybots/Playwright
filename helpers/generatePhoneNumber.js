export function generatePhoneNumber() {
  const prefixes = ["0812", "0813", "0857", "0878", "0895"];

  const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];

  const number = Math.floor(Math.random() * 100000000)
    .toString()
    .padStart(8, "0");

  return prefix + number;
}
