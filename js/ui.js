const plantList = document.querySelector("#plantList");
const emptyState = document.querySelector("#emptyState");
const totalPlants = document.querySelector("#totalPlants");
const totalStock = document.querySelector("#totalStock");
const totalValue = document.querySelector("#totalValue");
const lowStock = document.querySelector("#lowStock");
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
    image.src = plant.image || "./images/default-plant.png";
    image.alt = plant.name;
    card.append(image);

    const content = document.createElement("div");
    content.className = "plant-card-content";

    const cardActions = document.createElement("div");
    cardActions.className = "plant-card-actions";

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete-button";
    deleteButton.textContent = "Supprimer";

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.className = "edit-button";
    editButton.textContent = "Modifier";

    cardActions.append(editButton);

    cardActions.append(deleteButton);

    const titleRow = document.createElement("div");
    titleRow.className = "plant-card-title-row";

    const nom = document.createElement("h3");
    nom.textContent = plant.name;
    titleRow.append(nom);

    if (plant.quantity <= 5) {
      const badge = document.createElement("span");
      badge.className = "critical-badge";
      badge.textContent = "Stock critique";
      titleRow.append(badge);
    }
    content.append(titleRow);
    const category = document.createElement("p");
    category.textContent = plant.category;
    content.append(category);

    const quantity = document.createElement("p");
    quantity.textContent = plant.quantity;
    content.append(quantity);

    const price = document.createElement("p");
    price.textContent = plant.price + " DH";
    content.append(price);

    card.append(content);
    card.append(cardActions);
    plantList.append(card);
  });
}
export function afficherKips(Kips) {
  totalPlants.textContent = Kips.references;
  totalStock.textContent = Kips.totalQuantity.toLocaleString("en-US");
  totalValue.textContent = Kips.totalValue.toLocaleString("en-US") + " DH";
  lowStock.textContent = Kips.lowStock;
}
