
export function calculerKPIs(plants) {
  const references = plants.length;

  const quantiteTotale = plants.reduce((total, plant) => total + plant.quantity, 0);

  const valeurTotale = plants.reduce(
    (total, plant) => total + plant.price * plant.quantity,
    0);
    return { references, quantiteTotale, valeurTotale };
}