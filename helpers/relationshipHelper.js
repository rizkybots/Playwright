const relationships = [
  "Saudara Kandung",
  "Orang Tua",
  "Istri",
  "Suami",
  "Anak",
  "Sepupu",
  "Teman",
  "Rekan Kerja",
  "Selingkuhan",
  "Mantan Istri/Suami",
  "Kakek",
  "Nenek",
  "Paman",
  "Tante",
];

function generateRandomRelationship() {
  return relationships[Math.floor(Math.random() * relationships.length)];
}

async function fillEmergencyRelation(page) {
  const relationField = page.locator("#emergencyContactRelation");

  await relationField.waitFor({
    state: "visible",
    timeout: 15000,
  });

  const relation = generateRandomRelationship();

  console.log(`[Relation] diisi: "${relation}"`);

  await relationField.fill(relation);

  return relation;
}

module.exports = {
  fillEmergencyRelation,
};
