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
  return nouvellePlante;
}

export function supprimerPlante(id) {
    plants = plants.filter(plant => plant.id !== id);
    return plants;
}