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
const validationError =document.querySelectorAll(".validationError")
const villeChercher =document.getElementById("villeChercher")
const plantNameError = document.getElementById("plantNameError");
const nomScientificError = document.getElementById("nomScientificError");
const plantQuantitéError = document.getElementById("plantQuantitéError");
const plantPrixError = document.getElementById("plantPrixError");
const messageConseil = document.getElementById("messageConseil")
const météoPays = document.getElementById("météoPays")
const villeMetéo = document.getElementById("villeMetéo")
const villeNom = document.getElementById("villeNom")
const météoEreur = document.getElementById("météoEreur")
const divMétéo = document.getElementById("divMétéo")
const divMétéoErreur = document.getElementById("divMétéoErreur")
const buttonRéinitialiser = document.getElementById("buttonRéinitialiser")
const plantesRupture = document.getElementById("plantesRupture")


let valueValide= true

let idPlantModifier = ""


buttonRéinitialiser.addEventListener("click",()=>{
    chercherPlant.value=""
    filtreCatégorie.value=""
    triParPrix.value=""
    affichage(tab)
})

async function gitData() {
    message.textContent = "chargement ..."
    
    try {
        const data = await fetch("./plantes.json")
        if(!data.ok){
            throw new Error("impssible de charher les plantes");
            
        }
        const respones = await data.json()
        message.textContent=""
       
        
        respones.plants.forEach(plant => {
            tab.push(plant)
           

        })
        affichage(tab)
        calcule()

    } catch (error) {
        console.log(error);
        message.textContent=("impssible de charger les plantes")
    }

}
gitData()

buttonAficherForm.addEventListener("click", () => {
    plantNameError.textContent=""
    nomScientificError.textContent=""
    plantPrixError.textContent=""
    plantQuantitéError.textContent=""
    dialog.showModal()
})

butonAjouter.addEventListener("click", () => {
    champValide()
    if(!valueValide){
       
        return
    }else{ 
        if (plantName.value != "" && plantQuantité.value != "" && plantCatégorie.value != "" &&
            plantPrix.value != "" && plantExposition.value != "" ){

            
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
            rechercheEtFiltrage()
           
            idPlantModifier = ""
            formulaire.textContent = "Ajouter une plante"
        }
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

    idPlantModifier = ""
    formulaire.textContent = "Ajouter une plante"
    dialog.close()

})

chercherPlant.addEventListener("input", ()=>{
    rechercheEtFiltrage(tab)
})

filtreCatégorie.addEventListener("change",()=>{
    rechercheEtFiltrage(tab)
})

triParPrix.addEventListener("change",()=>{
    rechercheEtFiltrage(tab)
})

villeChercher.addEventListener("input",()=>{
    
    getville(villeChercher.value)
    if(villeChercher.value==""){
        getville("Youssoufia")
    }
    console.log(villeChercher.value);
    
})

plantPrix.addEventListener("input",()=>{
    if (plantPrix.value === "" || plantPrix.value <= 0) {
        plantPrixError.textContent = "Prix invalide";
        valueValide = false;
    } else {
        plantPrixError.textContent = "";
        
    }
})

plantName.addEventListener("input", ()=>{
    if (!/^[A-Za-zÀ-ÿ ]{3,}$/.test(plantName.value.trim())) {
        plantNameError.textContent = "Veuillez saisir uniquement des lettres (au moins 3 caractères)";
        valueValide = false;
       
    } else {
        plantNameError.textContent = "";
        
    }
})

nomScientific.addEventListener("input",()=>{
    if (!/^[A-Za-zÀ-ÿ ]{3,}$/.test(nomScientific.value.trim())) {
        nomScientificError.textContent = "Veuillez saisir uniquement des lettres (au moins 3 caractères)";
        valueValide = false;
    } else {
        nomScientificError.textContent = "";
        
    }
})

plantQuantité.addEventListener("input",()=>{
    if (!/^\d+$/.test(plantQuantité.value) || plantQuantité.value <= 0) {
        plantQuantitéError.textContent = "Quantité invalide";
        valueValide = false;
    } else {
        plantQuantitéError.textContent = "";
       
    }
})

function champValide(){
if(plantQuantitéError.textContent == "" && nomScientificError.textContent == "" && 
plantNameError.textContent == "" && plantPrixError.textContent == ""){
    valueValide = true
}
    
}

function calcule() {

    
    let référence=tab.filter((plant) => plant.quantity>0)
    nombrePlante = référence.length
    plantesRupture.textContent=(tab.length)-(référence.length)
    const nombreStock = tab.reduce((somme, plante) => somme + plante.quantity, 0)
    const priceTotal = tab.reduce((somme, plante) => somme + (plante.quantity * plante.price), 0)
   

    référenceStock.textContent = (nombrePlante)
    unitéStock.textContent = (nombreStock)
    valeurTotale.textContent = (`${priceTotal} DH`)

}

function affichage(tab) {
    if(tab.length==0){
        message.textContent =("aucune plante trouver")
    }else{
        message.textContent =""
    }
    listPlantes.replaceChildren()
    
    tab.forEach(plant => {
        createCarte(plant)
        
    })
    calcule()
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
    imagePlant.classList.add('object-cover', 'rounded-t-lg','h-[250px]','w-full')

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
    actions.classList.add('grid', 'grid-cols-2', 'gap-5')

    const buttonModifier = document.createElement("button")
    actions.append(buttonModifier)
    buttonModifier.textContent = ("Modifier")
    buttonModifier.classList.add('bg-green-700','h-[40px]', 'rounded-md', 'text-white', 'font-bold')

    buttonModifier.addEventListener("click", () => {
        modifierPlante(plant.id)
        idPlantModifier = plant.id
    })

    const buttonSupprimer = document.createElement("button")
    actions.append(buttonSupprimer)
    buttonSupprimer.textContent = "Supprimer"
    buttonSupprimer.classList.add('bg-red-600', 'h-[40px]', 'rounded-md', 'text-white', 'font-bold')
    buttonSupprimer.addEventListener("click", () => {
        console.log(plant.id);

        supprimerPLante(plant.id)
    })

}

function ajouterPlante() {
    let plantID = `apt-${Date.now()}`
    let plante = {
        id:plantID,
        name: plantName.value,
        scientificName:nomScientific.value,
        category: plantCatégorie.value,
        exposition: plantExposition.value,
        watering:plantWatering.value,
        quantity:Number(plantQuantité.value),
        price:Number(plantPrix.value),
        image: ajouterImage()
    }

    tab.unshift(plante)
    
    

}

function ajouterImage(){
    if(plantCatégorie.value == "Aromatique"){
        return "https://images.unsplash.com/photo-1515586000433-45406d8e6662?auto=format&fit=crop&w=600&q=80"

    }else if(plantCatégorie.value == "Plante d'intérieur"){
        return "https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=600&q=80"

    }else if(plantCatégorie.value == "Arbre fruitier"){
        return "https://images.unsplash.com/photo-1598512752271-33f913a5af13?auto=format&fit=crop&w=600&q=80"

    }else if(plantCatégorie.value =="Succulente"){
        return "https://images.unsplash.com/photo-1509587584298-0f3b3a3a1797?auto=format&fit=crop&w=600&q=80"

    }else {
        return "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=600&q=80"
    }
    
}

function supprimerPLante(id) {
    if(!confirm("vous voulez suprimer cette plante")){
        return
    }
    tab = tab.filter((plante) => plante.id != id)
    message.textContent=(`une plante à étè supprime`)
    setTimeout(() => {
            message.textContent=""
        }, 5000);
    rechercheEtFiltrage(tab)
    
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
    plantNameError.textContent=""
    nomScientificError.textContent=""
    plantPrixError.textContent=""
    plantQuantitéError.textContent=""
}

function enregistrerModification(id) {
    let plante = tab.find((plant) => plant.id == id)

    plante.name = plantName.value
    plante.scientificName = nomScientific.value
    plante.quantity = Number(plantQuantité.value)
    plante.category = plantCatégorie.value
    plante.price = Number(plantPrix.value)
    plante.watering = plantWatering.value
    plante.exposition = plantExposition.value

   message.textContent=(`la plante ${plantName.value} à étè modifier`)
    setTimeout(() => {
            message.textContent=""
        }, 5000);
    rechercheEtFiltrage(tab)
    
}

function rechercheEtFiltrage(plantes=tab) {
    let nom = chercherPlant.value.toLowerCase().trim()
    let catégorie = filtreCatégorie.value

    let res = plantes.filter(plant => {

        let nomCorrespond = plant.name.toLowerCase().includes(nom) || plant.scientificName.toLowerCase().includes(nom)

        let catégoryCorrespond = catégorie === "" || plant.category === catégorie
       
        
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
        }else if(triParPrix.value=="prix croissant"){ 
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

function afficherConseil(temperature, precipitation, weatherCode) {
    

    if (precipitation > 0 || weatherCode >= 50 && weatherCode <= 80) {
        messageConseil.textContent = "Pluie détectée : réduisez ou suspendez l'arrosage extérieur.";
    }
    else if (temperature >= 30) {
        messageConseil.textContent = "Forte chaleur : augmentez la surveillance de l'humidité du sol.";
    }
    else if (temperature <= 5) {
        messageConseil.textContent = "Température basse : réduisez l'arrosage et protégez les plantes sensibles.";
    }
    else {
        messageConseil.textContent = "Conditions normales : maintenez un arrosage régulier selon les besoins des plantes.";
    }

    
}

async function getville(ville) {
   divMétéo.hidden=false
   divMétéoErreur.hidden=true
    
    const url =`https://customer-geocoding-api.open-meteo.com/v1/search?apikey=&name=${ville}&count=1&language=en&format=json`
   try {
        const response = await fetch(url);
        if(!response.ok){
            throw new Error("erreur lors de la recherche de la ville");
        }
        const data = await response.json();
        
        if(data.results.length==0){
            throw new Error("ville introuvable");
            
        }
        if(data.results[0]){
            
            météoPays.textContent=`${data.results[0].country}/`
            villeNom.textContent=(data.results[0].name);
            villeMetéo.textContent=(data.results[0].name);
            divMétéo.hidden=false
            divMétéoErreur.hidden=true

            let latitude = data.results[0].latitude
            let longitude = data.results[0].longitude
            getWeather(latitude,longitude)

        } 
    } catch (error) {
        météoEreur.textContent=("erreur lors de la recherche de la ville")
        divMétéoErreur.hidden=false
        divMétéo.hidden =true
    }
    
  

    
}

async function getWeather(latitude,longitude) {

    const chargementMétéo =document.getElementById("chargementMétéo")
    const metéoVent = document.getElementById("metéoVent")
    const metéoPrécipitations =document.getElementById("metéoPrécipitations")
    const metéoTemperature =document.getElementById("metéoTemperature")
    const url =`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,precipitation,wind_speed_10m,weather_code,rain&timezone=auto&forecast_days=1`
    
        chargementMétéo.textContent="Chargement..."
    try {
            
        const response = await fetch(url);
        if(!response.ok){
            throw new Error("impossible de récupérer les information de la météo");
            
        }
        const data = await response.json();

        divMétéoErreur.hidden=true
        divMétéo.hidden =false

        chargementMétéo.textContent=""
        metéoVent.textContent=(`${data.current.wind_speed_10m} Km/h`)
        metéoPrécipitations.textContent = (`${data.current.precipitation} mm`)
        metéoTemperature.textContent = (`${data.current.temperature_2m}°C`)
        
        afficherConseil(data.current.temperature_2m,data.current.precipitation,data.current.weather_code)

    } catch (error) {
        météoEreur.textContent=("impossible de récupérer les information de la météo")
        divMétéoErreur.hidden=false
        divMétéo.hidden =true
    }finally{
        chargementMétéo.textContent=""
    }
    
}



if(villeChercher.value==""){
        getville("Youssoufia")
    }

