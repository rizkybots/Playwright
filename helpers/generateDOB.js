export function generateRandomDate() {
  const start = new Date(1980, 0, 1);
  const end = new Date(2005, 11, 31);

  const randomTime =
    start.getTime() + Math.random() * (end.getTime() - start.getTime());

  const randomDate = new Date(randomTime);

  const year = randomDate.getFullYear();

  const month = String(randomDate.getMonth() + 1).padStart(2, "0");

  const day = String(randomDate.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}
