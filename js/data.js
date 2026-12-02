import { saveData, getData } from "./storage.js";

export let plants = [];
export async function loadPlants() {
  try {
    const savedPlants = getData("plants", null);

    if (savedPlants !== null) {
      plants = savedPlants;
      return plants;
    }
    const response = await fetch("plants.json");

    if (!response.ok) {
      throw new Error(`Erreur${response.status}`);
    }
    const data = await response.json();
    plants = data.plants;

    saveData("plants", plants);

    console.table(plants);
    return plants;
  } catch (error) {
    console.error(error);
    return [];
  }
}
export function ajouterPlante(
  name,
  scientificName,
  category,
  exposition,
  watering,
  quantity,
  price,
  image,
) {
  const nouvellePlante = {
    id: `plt-${Date.now()}`,
    name: name,
    scientificName: scientificName,
    category: category,
    exposition: exposition,
    watering: watering,
    quantity: Number(quantity),
    price: Number(price),
    image: image,
  };
  plants.push(nouvellePlante);
  saveData("plants", plants);
  return nouvellePlante;
}
