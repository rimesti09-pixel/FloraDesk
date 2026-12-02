const plantList = document.querySelector("#plantList");
const emptyState = document.querySelector("#emptyState");
const totalPlants = document.querySelector("#totalPlants");
const totalStock = document.querySelector("#totalStock");
const totalValue = document.querySelector("#totalValue");
const lowStock = document.querySelector("#lowStock")
export function afficherPlantes(liste) {
  plantList.textContent = "";
  if (liste.length === 0) {
    emptyState.hidden = false;
    return;
  }
  emptyState.hidden = true;

  liste.forEach((plant) => {
    const card = document.createElement("article");
    card.className = "plant-card";
    card.dataset.id = plant.id;

    const image = document.createElement("img");
    image.src = plant.image;
    image.alt = plant.name;
    card.append(image);
    const nom = document.createElement("h3");
    nom.textContent = plant.name;
    card.append(nom);
    const category = document.createElement("p");
    category.textContent = plant.category;
    card.append(category);

    const quantity = document.createElement("p");
    quantity.textContent = plant.quantity;
    card.append(quantity);

    const price = document.createElement("p");
    price.textContent = plant.price + " DH";
    card.append(price);


    if (plant.quantity <= 5) {
      const badge = document.createElement("span");
      badge.className = "critical-badge";
      badge.textContent = "Stock critique";
      card.append(badge);
      
    }
    
    plantList.append(card);
  });
}
export function afficherKips(Kips){
    totalPlants.textContent = Kips.references;
    totalStock.textContent = Kips.totalQuantity.toLocaleString("en-US");
    totalValue.textContent = Kips.totalValue.toLocaleString("en-US") + " DH";
    lowStock.textContent = Kips.lowStock
  
}