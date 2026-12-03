import { fetchPlants } from "./api.js";
import { affichage } from "./ui.js";
import { sortPlants, searchPlants } from "./filters.js";


let plants = [];


const searchInput = document.getElementById("search-input");
const categorySelect = document.getElementById("filter-category");
const sortSelect = document.getElementById("sort-select");
const grid = document.getElementById("plants-grid");


function refresh() {
 
  let resultat = searchPlants(plants, searchInput.value);

 
  const categorie = categorySelect.value;
  if (categorie !== "all") {
    resultat = resultat.filter((plant) => plant.category === categorie);
  }

 
  resultat = sortPlants(resultat, sortSelect.value);


  affichage(resultat);
}


async function init() {
  try {
    plants = await fetchPlants();
    refresh();
  } catch (error) {
    grid.innerText = "Impossible de charger les plantes. Réessayez plus tard.";
  }

  
  searchInput.addEventListener("input", refresh);
  categorySelect.addEventListener("change", refresh);
  sortSelect.addEventListener("change", refresh);
}

init();