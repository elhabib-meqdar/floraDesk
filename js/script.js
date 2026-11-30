const listPlantes = document.getElementById("listPlantes")





let a=0
fetch("./plantes.json")

    .then(response => response.json())
    .then(data => {
        data.plants.forEach(plant => {
            a++
            if (a<=20){
                createCarte(plant)
            }
    
        });
    });




function createCarte(plant){

    const plantCard =document.createElement("article")
    listPlantes.append(plantCard)
    plantCard.classList.add('rounded-lg','bg-white','px-4')

    const imagePlant = document.createElement("img")
    plantCard.append(imagePlant)
    imagePlant.src=plant.image

    const name = document.createElement("h3")
    plantCard.append(name)
    name.textContent=(plant.name)
    name.classList.add('text-xl','font-bold')

    const catégorie = document.createElement("p")
    plantCard.append(catégorie)
    catégorie.textContent=(plant.category)
    catégorie.classList.add('text-gray-700','font-bold','mb-5')

    const stockPrix = document.createElement("div")
    plantCard.append(stockPrix)
    stockPrix.classList.add('grid','grid-cols-2','mb-6')
    
        const stock = document.createElement("p")
        stockPrix.append(stock)
        stock.textContent=(plant.quantity)

        const prix = document.createElement("p")
        stockPrix.append(prix)
        prix.textContent=(plant.price)

    const actions = document.createElement("div")
    plantCard.append(actions)
    actions.classList.add('grid','grid-cols-2','gap-5','mb-5')

        const buttonModifier = document.createElement("button")
        actions.append(buttonModifier)
        buttonModifier.textContent=("Modifier")
        buttonModifier.classList.add('bg-green-700','p-3','rounded-md','text-white','font-bold')

        const buttonSupprimer = document.createElement("button")
        actions.append(buttonSupprimer)
        buttonSupprimer.textContent="Supprimer"
        buttonSupprimer.classList.add('bg-red-600','p-3','rounded-md','text-white','font-bold')


}