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
export function ajouterPlante(name, category, exposition, quantity, price, image){
    const nouvellePlante = {
    id: `plt-${Date.now()}`,
    name: name,
    category: category,
    exposition: exposition,
    quantity: Number(quantity),
    price: Number(price),
    image: image
};
plants.push(nouvellePlante);
return nouvellePlante;

}
