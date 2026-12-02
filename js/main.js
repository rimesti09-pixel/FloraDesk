import { loadPlants,ajouterPlante } from "./data.js";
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
const name = plantName.value.trim();
const category = plantCategory.value;
});
async function init(){
    const plants= await loadPlants();
    afficherPlantes(plants);

    const kpis = calculerKpis(plants)
    afficherKips(kpis);
}
init(); 