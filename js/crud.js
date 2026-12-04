export function creerPlante(values) {
  return {
    id: String(Date.now()),
    name: values.name,
    category: values.category,
    exposition: values.exposition,
    quantity: Number(values.quantity),
    price: Number(values.price),
    image: values.image,
  };
}

export function ajouterPlante(plants, nouvellePlante) {
  return [...plants, nouvellePlante];
}