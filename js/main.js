import { loadPlants } from "./data.js";
import{afficherPlantes,afficherKips} from "./ui.js";
import { calculerKpis } from "./kpis.js";

async function init(){
    const plants= await loadPlants();
    afficherPlantes(plants);
    const kpis = calculerKpis(plants)
    afficherKips(kpis);
}
init(); 