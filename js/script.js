let tab = []


const listPlantes = document.getElementById("listPlantes")
const référenceStock = document.getElementById("référenceStock")
const unitéStock = document.getElementById("unitéStock")
const valeurTotale = document.getElementById("valeurTotale")
const plantCatégorie = document.getElementById("plantCatégorie")
const plantExposition = document.getElementById("expositionPlant")
const filtreCatégorie = document.getElementById("filtreCatégorie")
const plantName = document.getElementById("plantName")
const plantQuantité = document.getElementById("plantQuantité")
const plantPrix = document.getElementById("plantPrix")
const nomScientific = document.getElementById("nomScientific")
const plantWatering = document.getElementById("plantWatering")
const butonAjouter = document.getElementById("butonAjouter")
const formulaire = document.getElementById("formulaire")
const annulerModification = document.getElementById("annulerModification")
const buttonAficherForm = document.getElementById("buttonAficherForm")
const dialog = document.getElementById("dialog")
const message = document.getElementById("message")
const chercherPlant =document.getElementById("chercherPlant")
const triParPrix = document.getElementById("triParPrix")


let idPlantModifier = ""



async function gitData() {
    try {
        const data = await fetch("./plantes.json")
        const respones = await data.json()
        console.log(respones);

        respones.plants.forEach(plant => {
            tab.push(plant)
           

        })
        affichage(tab)
        calcule()

    } catch (error) {
        console.log(error);
    }

}
gitData()

buttonAficherForm.addEventListener("click", () => {
    dialog.showModal()
})

butonAjouter.addEventListener("click", () => {
    if (plantName.value != "" && plantQuantité.value != "" && plantCatégorie != "" &&
        plantPrix.value != "" && plantExposition.value != "") {

        if (idPlantModifier == "") {
            ajouterPlante()

        } else {
            enregistrerModification(idPlantModifier)
        }

        plantName.value = ""
        nomScientific.value= ""
        plantQuantité.value = ""
        plantCatégorie.value = ""
        plantPrix.value = ""
        plantWatering.value =""
        plantExposition.value = ""

        dialog.close()
        affichage(tab)
    }
})

annulerModification.addEventListener("click", () => {
    plantName.value = ""
    nomScientific.value=""
    plantQuantité.value = ""
    plantCatégorie.value = ""
    plantPrix.value = ""
    plantWatering.value=""
    plantExposition.value = ""
    dialog.close()

})

chercherPlant.addEventListener("input", ()=>{
    rechercheParNom()
})

filtreCatégorie.addEventListener("change",()=>{
    rechercheParNom()
})

triParPrix.addEventListener("change",()=>{
    rechercheParNom()
})

function calcule() {

    nombrePlante = tab.length
    const nombreStock = tab.reduce((somme, plante) => somme + plante.quantity, 0)
    const priceTotal = tab.reduce((somme, plante) => somme + (plante.quantity * plante.price), 0)
   

    référenceStock.textContent = (nombrePlante)
    unitéStock.textContent = (nombreStock)
    valeurTotale.textContent = (`${priceTotal} HD`)

}

function affichage(tab) {
    listPlantes.replaceChildren()
    tab.forEach(plant => {
        createCarte(plant)
        
    })
}

function createCarte(plant) {

    const plantCard = document.createElement("article")
    listPlantes.append(plantCard)
    plantCard.classList.add('rounded-lg', 'bg-white')

    const divImage = document.createElement("div")
    plantCard.append(divImage)
    divImage.classList.add('relative', 'w-full')

    const imagePlant = document.createElement("img")
    divImage.append(imagePlant)
    imagePlant.src = plant.image
    imagePlant.classList.add('object-cover', 'rounded-t-lg')

    const disponibilité = document.createElement("p")
    divImage.append(disponibilité)
    if (plant.quantity <= 5) {
        disponibilité.textContent = ("stock critique")
        disponibilité.classList.add('bg-red-700', 'border', 'border-white', 'rounded-lg', 'text-white', 'w-25', 'absolute', 'top-3', 'right-3')
    } else {
        disponibilité.textContent = ("Disponible")
        disponibilité.classList.add('bg-green-700', 'border', 'border-white', 'rounded-lg', 'text-white', 'w-20', 'absolute', 'top-4', 'right-3')
    }

    const plantinfo = document.createElement("div")
    plantCard.append(plantinfo)
    plantinfo.classList.add('px-4', 'my-5')

    const name = document.createElement("h3")
    plantinfo.append(name)
    name.textContent = (plant.name)
    name.classList.add('text-xl', 'font-bold')

    const catégorie = document.createElement("p")
    plantinfo.append(catégorie)
    catégorie.textContent = (plant.category)
    catégorie.classList.add('text-gray-700', 'font-bold', 'mb-5')

    const stockPrix = document.createElement("div")
    plantinfo.append(stockPrix)
    stockPrix.classList.add('grid', 'grid-cols-2', 'mb-6')

    const stock = document.createElement("p")
    stockPrix.append(stock)
    stock.textContent = (`Stock : ${plant.quantity}`)

    const prix = document.createElement("p")
    stockPrix.append(prix)
    prix.textContent = (`prix : ${plant.price} DH`)

    const actions = document.createElement("div")
    plantinfo.append(actions)
    actions.classList.add('grid', 'grid-cols-2', 'gap-5', 'mb-5')

    const buttonModifier = document.createElement("button")
    actions.append(buttonModifier)
    buttonModifier.textContent = ("Modifier")
    buttonModifier.classList.add('bg-green-700', 'p-3', 'rounded-md', 'text-white', 'font-bold')

    buttonModifier.addEventListener("click", () => {
        modifierPlante(plant.id)
        idPlantModifier = plant.id
    })

    const buttonSupprimer = document.createElement("button")
    actions.append(buttonSupprimer)
    buttonSupprimer.textContent = "Supprimer"
    buttonSupprimer.classList.add('bg-red-600', 'p-3', 'rounded-md', 'text-white', 'font-bold')
    buttonSupprimer.addEventListener("click", () => {
        console.log(plant.id);

        supprimerPLante(plant.id)
    })

}

function ajouterPlante() {
    let plantID = 121
    let plante = {
        id: `plt${plantID}`,
        name: plantName.value,
        scientificName:nomScientific.value,
        category: plantCatégorie.value,
        exposition: plantExposition.value,
        watering:plantWatering.value,
        quantity: plantQuantité.value,
        price: plantPrix.value,
        image: ""
    }

    tab.unshift(plante)


}

function supprimerPLante(id) {

    tab = tab.filter((plante) => plante.id != id)
    message.textContent=(`une plante à étè supprime`)
    setTimeout(() => {
            message.textContent=""
        }, 5000);

    affichage(tab)
}

function modifierPlante(id) {
    dialog.showModal()
    let plante = tab.find((plant) => plant.id == id)

    plantName.value = plante.name
    nomScientific.value=plante.scientificName
    plantQuantité.value = plante.quantity
    plantCatégorie.value = plante.category
    plantPrix.value = plante.price
    plantExposition.value = plante.exposition
    plantWatering.value = plante.watering

    butonAjouter.textContent = "enregistrer"
    formulaire.textContent = "modifier une plante"
  
}

function enregistrerModification(id) {
    let plante = tab.find((plant) => plant.id == id)

    plante.name = plantName.value
    plante.scientificName = nomScientific.value
    plante.quantity = plantQuantité.value
    plante.category = plantCatégorie.value
    plante.price = plantPrix.value
    plante.watering = plantWatering.value
    plante.exposition = plantExposition.value

   message.textContent=(`la plante ${plantName.value} à étè modifier`)
    setTimeout(() => {
            message.textContent=""
        }, 5000);
    affichage(tab)
}

function rechercheParNom() {
    let nom = chercherPlant.value.toLowerCase().trim()
    let catégorie = filtreCatégorie.value

    let res = tab.filter(plant => {

        let nomCorrespond = plant.name.toLowerCase().includes(nom)

        let catégoryCorrespond = plant.category === "" || plant.category.includes(catégorie)
        console.log(nomCorrespond && catégoryCorrespond);
        
        return nomCorrespond && catégoryCorrespond

    })
    tri(res)
    affichage(res)
    
}

function tri(tab){
    tab.sort((a,b) =>{
        if(triParPrix.value=="A-Z"){
            let nomA=a.name.toLowerCase().trim()
            let nomB=b.name.toLowerCase().trim()
            if (nomA<nomB)return -1
            if(nomA>nomB)return 1
            return 0
        }else if(triParPrix.value=="Z-A"){
            let nomA=a.name.toLowerCase().trim()
            let nomB=b.name.toLowerCase().trim()
            if (nomA<nomB)return 1
            if(nomA>nomB)return -1
            return 0
        }else if(triParPrix.value=="prix croissant "){ 
            let nomA=a.price
            let nomB=b.price
            return nomA-nomB
        }else if(triParPrix.value =="prix décroissant"){
            let nomA=a.price
            let nomB=b.price
            return nomB-nomA
        }else if(triParPrix.value=="quantité croissant"){
            return a.quantity-b.quantity
        }else if(triParPrix.value=="quantité décroissant"){
            return b.quantity-a.quantity
        }
        

    })
    
}
