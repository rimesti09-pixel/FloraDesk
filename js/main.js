import { loadPlants,ajouterPlante,supprimerPlante,modifierPlante,plants } from "./data.js";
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
const plantIdInput = document.querySelector("#plantId");
const formTitle = document.querySelector("#formTitle");
const searchInput = document.querySelector("#searchInput");
const categoryFilter = document.querySelector("#categoryFilter");
const nameError = document.querySelector("#nameError");
const quantityError = document.querySelector("#quantityError");
const priceError =document.querySelector("#priceError");
const sortSelect = document.querySelector("#sortSelect");


function resetForm() {
    plantForm.reset();
    plantIdInput.value = "";

    formTitle.textContent = "Ajouter une plante";
    formError.hidden = true;

     nameError.textContent = "";
     quantityError.textContent="";
     priceError.textContent="";
}
openPlantForm.addEventListener("click", () => {
        resetForm();
    plantDialog.showModal();
});

closePlantDialog.addEventListener("click", () => {
        resetForm();
    plantDialog.close();
});

cancelPlantForm.addEventListener("click", () => {
        resetForm();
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


const nameRegex = /^[a-zA-ZÀ-ÿ\s'-]{2,50}$/;
    const quantityRegex = /^\d+$/;
    const priceRegex = /^(0|[1-9]\d*)(\.\d{1,2})?$/;

   if (!nameRegex.test(name)) {
    nameError.textContent = "Nom invalide : 2 à 50 lettres.";
}else{
    nameError.textContent="";
}

    if (!quantityRegex.test(quantity)) {
     quantityError.textContent = "La quantité doit être un nombre entier positif.";

    }else{
    quantityError.textContent="";
    }
    if (!priceRegex.test(price)) {
    priceError.textContent = "Prix invalide : saisissez un prix positif.";
}else {

priceError.textContent = "";
}

    if (
        !nameRegex.test(name) ||
        !quantityRegex.test(quantity) ||
        !priceRegex.test(price)
    ) {
        return;
    }

    const id = plantIdInput.value;

if (id) {
    modifierPlante(id, name, scientificName, category,
        exposition, watering, quantity, price, image);
} else {
    ajouterPlante(name, scientificName, category,
        exposition, watering, quantity, price, image);
}

    afficherPlantes(plants);

    const kpis = calculerKpis(plants);
    afficherKips(kpis);

    resetForm();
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

plantList.addEventListener("click", (event) => {
    const editButton = event.target.closest(".edit-button");

    if (!editButton) return;

    const card = editButton.closest(".plant-card");
    const id = card.dataset.id;

    const plant = plants.find((item) => item.id === id);

    if (!plant) return;

    plantIdInput.value = plant.id;
    plantName.value = plant.name;
    plantScientificName.value = plant.scientificName || "";
    plantCategory.value = plant.category;
    plantExposition.value = plant.exposition;
    plantWatering.value = plant.watering;
    plantQuantity.value = plant.quantity;
    plantPrice.value = plant.price;
    plantImage.value = plant.image || "";

    formTitle.textContent = "Modifier une plante";
    formError.hidden = true;
    nameError.textContent = "";
    quantityError.textContent="";
    priceError.textContent="";
    plantDialog.showModal();
});
function filtrerPlantes(){
    const recherche = searchInput.value.trim().toLowerCase();
    const categorie = categoryFilter.value;
    
    const resultat = plants.filter((plant) =>
    (
    plant.name.toLowerCase().includes(recherche)||(plant.scientificName || "").toLowerCase().includes(recherche)
)&& 
(
   !categorie || plant.category===categorie
    )
);
const plantesTriees = trierPlantes(resultat);
afficherPlantes(plantesTriees);

}
sortSelect.addEventListener("change", filtrerPlantes);
searchInput.addEventListener("input",filtrerPlantes);
categoryFilter.addEventListener("change",filtrerPlantes);

function trierPlantes(liste) {
    const choix = sortSelect.value;
    let resultat = [...liste];

    if (choix === "name-asc") {
        resultat.sort((a, b) => a.name.localeCompare(b.name));
    } else if (choix === "name-desc") {
        resultat.sort((a, b) => b.name.localeCompare(a.name));
    } else if (choix === "price-asc") {
        resultat.sort((a, b) => a.price - b.price);
    } else if (choix === "price-desc") {
        resultat.sort((a, b) => b.price - a.price);
    } else if (choix === "quantity-asc") {
        resultat.sort((a, b) => a.quantity - b.quantity);
    } else if (choix === "quantity-desc") {
        resultat.sort((a, b) => b.quantity - a.quantity);
    }

    return resultat;
}


async function init(){
    const liste= await loadPlants();
    filtrerPlantes();

    const kpis = calculerKpis(liste)
    afficherKips(kpis);
}
init(); 