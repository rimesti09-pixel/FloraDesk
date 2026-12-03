import { loadPlants,ajouterPlante,supprimerPlante,plants } from "./data.js";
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
const plantList = document.querySelector("#plantList");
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

plantList.addEventListener("click", (event) => {
    const deleteButton = event.target.closest(".delete-button");

    if (!deleteButton) return;

    const card = deleteButton.closest(".plant-card");
    const id = card.dataset.id;

    const confirmation = confirm("Voulez-vous supprimer cette plante ?");

    if (!confirmation) return;

    supprimerPlante(id);

    afficherPlantes(plants);

    const kpis = calculerKpis(plants);
    afficherKips(kpis);
});
async function init(){
    const liste= await loadPlants();
    afficherPlantes(liste);

    const kpis = calculerKpis(liste)
    afficherKips(kpis);
}
init(); 