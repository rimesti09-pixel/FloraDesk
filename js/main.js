import { loadPlants,ajouterPlante,supprimerPlante,modifierPlante,plants } from "./data.js";
import{afficherPlantes,afficherKips,afficherAlertes} from "./ui.js";
import { calculerKpis } from "./kpis.js";
import { validerNom, validerQuantite, validerPrix ,validerImage} from "./validation.js";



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
const imageError = document.querySelector("#imageError");


const searchInput = document.querySelector("#searchInput");
const categoryFilter = document.querySelector("#categoryFilter");
const nameError = document.querySelector("#nameError");
const quantityError = document.querySelector("#quantityError");
const priceError =document.querySelector("#priceError");
const sortSelect = document.querySelector("#sortSelect");
const inventoryStatus = document.querySelector("#inventoryStatus");


const weatherForm = document.querySelector("#weatherForm");
const weatherCity = document.querySelector("#weatherCity");
const weatherStatus = document.querySelector("#weatherStatus");
const weatherTemp = document.querySelector("#weatherTemp");
const weatherCondition = document.querySelector("#weatherCondition");
const weatherLocation = document.querySelector("#weatherLocation");
const weatherWind = document.querySelector("#weatherWind");
const weatherRain = document.querySelector("#weatherRain");
const weatherAdvice = document.querySelector("#weatherAdvice");

function resetForm() {
    plantForm.reset();
    plantIdInput.value = "";

    formTitle.textContent = "Ajouter une plante";
    formError.hidden = true;

     nameError.textContent = "";
     quantityError.textContent="";
     priceError.textContent="";
     imageError.textContent="";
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
const quantityNumber = Number(quantity);
const priceNumber = Number(price.replace(",", "."));


  if (!validerNom(name)) {
    nameError.textContent = "Nom invalide : 2 à 40 lettres.";
} else {
    nameError.textContent = "";
}

if (!validerQuantite(quantity)) {
    quantityError.textContent = "La quantité doit être un nombre entier positif.";
} else {
    quantityError.textContent = "";
}

if (!validerPrix(price)) {
    priceError.textContent = "Prix invalide : saisissez un prix positif.";
} else {
    priceError.textContent = "";
}
if (!validerImage(image)) {
    imageError.textContent = "URL d'image invalide.";
} else {
    imageError.textContent = "";
}

if (
    !validerNom(name) ||
    !validerQuantite(quantity) ||
    !validerPrix(price)||
    !validerImage(image)
) {
    return;
}
    
if (!category || !exposition || !watering) {
    formError.textContent = "Veuillez remplir tous les champs obligatoires.";
    formError.hidden = false;
    return;
}

    const id = plantIdInput.value;

if (id) {
    modifierPlante(id, name, scientificName, category,
        exposition, watering, quantityNumber, priceNumber, image);
        
        inventoryStatus.textContent = "Plante modifiée avec succès.";
} else {
    ajouterPlante(name, scientificName, category,
        exposition, watering, quantityNumber, priceNumber, image);
        
        inventoryStatus.textContent = "Plante ajoutée avec succès.";

}

    filtrerPlantes();

    actualiserAlertesEtKpis();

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

    filtrerPlantes();

    actualiserAlertesEtKpis();

    inventoryStatus.textContent="Plante supprimée avec succès."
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
    imageError.textContent="";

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

async function getCoordinates(city) {
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=fr&format=json`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Erreur lors de la recherche");
    }

    const data = await response.json();

    if (!data.results || data.results.length === 0) {
        throw new Error("Ville introuvable");
    }

    const latitude = data.results[0].latitude;
    const longitude = data.results[0].longitude;

    return { latitude, longitude };
}
async function getWeather(latitude, longitude) {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,precipitation,weather_code,wind_speed_10m&timezone=auto`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Erreur lors du chargement de la météo");
    }

    const data = await response.json();

    return data.current;
}
function getWeatherDescription(code) {
    if (code === 0) return "Ciel dégagé";
    else if (code <= 3) return "Nuageux";
    else if (code <= 48) return "Brouillard";
    else if (code <= 67) return "Pluie";
    else if (code <= 77) return "Neige";
    else if (code <= 82) return "Averses";
    else if (code >= 95) return "Orage";

    return "Conditions variables";
}

function getWeatherAdvice(temperature, precipitation) {
    if (precipitation > 0) {
        return "Risque de pluie : réduire l'arrosage.";
    } else if (temperature >= 30) {
        return "Forte chaleur : surveiller les plantes.";
    } else {
        return "Conditions normales : vérifier le sol.";
    }
}



weatherForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const city = weatherCity.value.trim();

    weatherStatus.textContent = "Chargement...";

    if (!city) {
    weatherStatus.textContent = "Veuillez saisir une ville.";
    return;
}

    try {
        const coordinates = await getCoordinates(city);

        const weather = await getWeather(
            coordinates.latitude,
            coordinates.longitude
        );

        weatherLocation.textContent = city;
        weatherTemp.textContent = `${weather.temperature_2m} °C`;
        weatherWind.textContent = `${weather.wind_speed_10m} km/h`;
        weatherRain.textContent = `${weather.precipitation} mm`;

        weatherCondition.textContent =
            getWeatherDescription(weather.weather_code);

        weatherAdvice.textContent =
            getWeatherAdvice(weather.temperature_2m, weather.precipitation);

        weatherStatus.textContent = "Météo mise à jour.";

    } catch (error) {
        weatherStatus.textContent = error.message;
        weatherAdvice.textContent = "";
}
});

function actualiserAlertesEtKpis() {
    const kpis = calculerKpis(plants);

    afficherKips(kpis);
    afficherAlertes(plants);
}



async function init(){
  try{ 
    await loadPlants();

    filtrerPlantes();

    actualiserAlertesEtKpis();
    
} catch (error) {
        console.error("Erreur :", error);
        inventoryStatus.textContent=
                    "Erreur lors du chargement des plantes.";


    }
}

init(); 



