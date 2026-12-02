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
import { loadPlants,ajouterPlante,plants } from "./data.js";
import{afficherPlantes,afficherKips} from "./ui.js";
import { calculerKpis } from "./kpis.js";

const plantDialog = document.querySelector("#plantDialog");
const plantForm = document.querySelector("#plantForm");
const openPlantForm = document.querySelector("#openPlantForm");
const closePlantDialog = document.querySelector("#closePlantDialog");
const cancelPlantForm = document.querySelector("#cancelPlantForm");
const plantName = document.querySelector("#plantName");
const plantCategory = document.querySelector("#plantCategory");
const plantExposition = document.querySelector("#plantExposition");
const plantScientificName = document.querySelector("#plantScientificName");
const plantWatering = document.querySelector("#plantWatering");
const plantQuantity = document.querySelector("#plantQuantity");
const plantPrice = document.querySelector("#plantPrice");
const plantImage = document.querySelector("#plantImage");
const formError = document.querySelector("#formError");
openPlantForm.addEventListener("click", () => {
    plantDialog.showModal();
});

closePlantDialog.addEventListener("click", () => {
    plantDialog.close();
});

cancelPlantForm.addEventListener("click", () => {
    plantDialog.close();
});
plantForm.addEventListener("submit", (event) => {
event.preventDefault();
formError.hidden = true;
const name = plantName.value.trim();
const scientificName = plantScientificName.value.trim();
const category = plantCategory.value;
const exposition = plantExposition.value;
const watering = plantWatering.value;
const quantity = plantQuantity.value;
const price = plantPrice.value;
const image = plantImage.value.trim();
const nameRegex = /^[\p{L}\p{M}0-9'’ -]{2,50}$/u;
    const quantityRegex = /^\d+$/;
    const priceRegex = /^\d+(\.\d{1,2})?$/;

    if (!nameRegex.test(name)) {
        formError.textContent = "Nom invalide.";
        formError.hidden = false;
        return;
    }

    if (!quantityRegex.test(quantity) || !priceRegex.test(price)) {
        formError.textContent = "Quantité ou prix invalide.";
        formError.hidden = false;
        return;
    }

    ajouterPlante(
        name,
        scientificName,
        category,
        exposition,
        watering,
        quantity,
        price,
        image
    );

    afficherPlantes(plants);

    const kpis = calculerKpis(plants);
    afficherKips(kpis);

    plantForm.reset();
    plantDialog.close();
});
export function supprimerPlante(id) {
    plants = plants.filter(plant => plant.id !== id);
}
