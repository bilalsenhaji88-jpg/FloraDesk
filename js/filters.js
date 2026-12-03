
export function sortPlants(plants, sortType) {
  const sortedPlants = [...plants];

  switch (sortType) {
    case "name-asc":
      return sortedPlants.sort((a, b) => a.name.localeCompare(b.name));

    case "name-desc":
      return sortedPlants.sort((a, b) => b.name.localeCompare(a.name));

    case "price-asc":
      return sortedPlants.sort((a, b) => a.price - b.price);

    case "price-desc":
      return sortedPlants.sort((a, b) => b.price - a.price);

    case "qty-asc":
      return sortedPlants.sort((a, b) => a.quantity - b.quantity);

    default:
      return sortedPlants;
  }

}


export function searchPlants(plants, searchTerm) {
  return plants.filter((plant) =>
    plant.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
}

export function filterByCategory(plants, category) {
  if (category === "all") {
    return plants;
  }
else{
 return plants.filter((plant) => plant.category === category);
}
}
 
