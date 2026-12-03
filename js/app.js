

import { fetchPlants } from "./api.js";
import { affichage } from "./ui.js";
import { sortPlants, searchPlants, filterByCategory } from "./filters.js";

async function init() {
  const plants = await fetchPlants();

  const sortSelect = document.getElementById("sort-select")
  const input = document.getElementById("search-input")
  const caSelect = document.getElementById("filter-category")

  function updateDisplay() {
    const filteredPlants = searchPlants(plants, input.value)

    const catplants = filterByCategory(filteredPlants, caSelect.value)

    const sortedPlants = sortPlants(catplants, sortSelect.value)

    affichage(sortedPlants)
  }

  updateDisplay()


  sortSelect.addEventListener("change", () => {
    updateDisplay()
  })
  input.addEventListener("input", () => {
    updateDisplay()
  })
  caSelect.addEventListener("change", () => {
    updateDisplay()
  })
}

init()
