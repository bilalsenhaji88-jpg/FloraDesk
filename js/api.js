export async function fetchPlants() {
    try {
        const response=await fetch("./data/plants.json")
        if(!response.ok){
        throw new Error("error http:"+response.status)
    }
    const data=await response.json()
    return data.plants;
     
    } catch(Error){
        console.error("le propléme c'est :"+Error.message)
        throw Error;
    }
    
}