export function generateBirthPlace() {
  const cities = [
    // Indonesia
    "Jakarta",
    "Bandung",
    "Surabaya",
    "Medan",
    "Semarang",
    "Yogyakarta",
    "Makassar",
    "Denpasar",
    "Palembang",
    "Malang",
    "Bogor",
    "Bekasi",
    "Depok",
    "Solo",
    "Balikpapan",

    // Global
    "Tokyo",
    "Osaka",
    "Seoul",
    "Busan",
    "Singapore",
    "Bangkok",
    "Kuala Lumpur",
    "Hanoi",
    "Manila",
    "New York",
    "Los Angeles",
    "Chicago",
    "London",
    "Berlin",
    "Paris",
    "Sydney",
    "Toronto",
    "Dubai",
  ];

  return cities[Math.floor(Math.random() * cities.length)];
}
