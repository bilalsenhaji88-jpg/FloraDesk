

export  function affichage(list){
    const espace=document.getElementById("plants-grid")
    if (list.length === 0){
        espace.innerText="Aucune plante trouvée"
        return
    }
   
    const totalHtml=list.map((element)=>{
      return   `<article class="card plant-card">
            <img src="${element.image || './data/img-error.jpeg'}" alt="${element.image}">
            <div class="plant-body">
              <div class="plant-top">
                <span class="tag">${element.category}</span>
                <span class="badge-critical">${element.quantity <= 5 ? 'Stock critique</span>' : ""}</span>
              </div>
              <h3>${element.name}</h3>
              <p class="exposure">${element.exposition}</p>
              <div class="plant-meta">
                <span>Stock: <strong>${element.quantity}</strong></span>
                <span class="price">${element.price}DH</span>
              </div>
                        <div class="card-actions">
            <button type="button" class="btn btn-edit" data-id="${element.id}" data-action="edit">Modifier</button>
            <button type="button" class="btn btn-delete" data-id="${element.id}" data-action="delete">Supprimer</button>
            </div>
            </div>
          </article>`
    }
)
return espace.innerHTML=totalHtml.join("")
}





function ajouter(){
    document.getElementById("btn-ajouter").addEventListener("click",()=>{

    })

}
