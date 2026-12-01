export let plants = [];
export async function loadPlants() {
  try {
    const response = await fetch("plants.json");

    if (!response.ok) {
      throw new Error(`Erreur${response.status}`);
    }
    const data = await response.json();
    plants = data.plants;

    console.table(plants);
    return plants;
  } catch (error) {
    console.error(error);
    return[];
  }
}
