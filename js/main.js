import { loadPlants } from "./data.js";
import{afficherPlantes} from "./ui.js"

async function init(){
    const plants= await loadPlants();
    afficherPlantes(plants);
}
init();