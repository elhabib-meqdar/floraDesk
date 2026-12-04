# -FloraDesk

🌿 FloraDesk — Gestion de Pépinière & Météo Agricole

   Présentation du projet

FloraDesk est une application web Front-End développée en JavaScript Vanilla permettant de gérer 
l'inventaire d'une pépinière et de consulter les conditions météorologiques d'une ville.

L'application facilite la gestion des plantes, le suivi des stocks et l'estimation des besoins en 
arrosage grâce aux données météorologiques fournies par une API externe.

   Objectifs du projet

- Gérer efficacement l'inventaire d'une pépinière.
- Faciliter l'ajout, la modification et la suppression des plantes.
- Surveiller les quantités disponibles et les stocks critiques.
- Consulter la météo de différentes villes marocaines.
- Fournir des conseils d'arrosage selon les conditions météorologiques.
- Créer une interface responsive et facile à utiliser.

   Technologies utilisées


HTML5 : Structure de l'application
Tailwind CSS : Mise en forme et responsive design
JavaScript Vanilla (ES6+) : Logique et interactions
DOM : Manipulation dynamique des éléments
Fetch API : Récupération des données
Open-Meteo API : Géolocalisation et météo
JSON: Données initiales des plantes
localStorage : Persistance locale des données (à intégrer)

   Fonctionnalités

   Gestion des plantes (CRUD)

- Ajouter une nouvelle plante.
- Afficher la liste des plantes.
- Modifier les informations d'une plante.
- Supprimer une plante après confirmation.
- Afficher automatiquement une image selon la catégorie.

   Gestion des stocks

- Afficher le nombre de références.
- Calculer la quantité totale des plantes.
- Calculer la valeur financière totale du stock.
- Identifier les plantes dont le stock est inférieur ou égal à 5 unités.

   Recherche, filtrage et tri

- Rechercher une plante par son nom commun.
- Rechercher une plante par son nom scientifique.
- Filtrer les plantes par catégorie.
- Trier les plantes par nom (A-Z / Z-A).
- Trier par prix croissant ou décroissant.
- Trier par quantité croissante ou décroissante.

   Météo agricole

Grâce à l'API Open-Meteo, l'application permet de :

- Rechercher une ville.
- Afficher la température actuelle.
- Consulter la vitesse du vent.
- Afficher les précipitations.
- Obtenir des conseils d'arrosage adaptés aux conditions météorologiques.

   Validation des formulaires

- Vérification des noms avec des expressions régulières (Regex).
- Vérification des quantités entières.
- Vérification des prix strictement positifs.
- Affichage de messages d'erreur pour les champs invalides.

   Structure du projet

FloraDesk/
│
├── index.html
│
├── plantes.json
│
├── js/
│ └── script.js
│
└── README.md

   Installation et lancement

1. Cloner le dépôt GitHub :

git clone URL_DU_REPOSITORY

2. Accéder au dossier :

cd FloraDesk

3. Ouvrir le projet avec Visual Studio Code.

4. Lancer "index.html" avec l'extension Live Server.

«Le serveur local est recommandé pour permettre le chargement du fichier JSON avec Fetch API.»

   API utilisées

Open-Meteo Geocoding API

Permet de rechercher les coordonnées géographiques d'une ville.

Documentation : https://open-meteo.com/en/docs/geocoding-api

Open-Meteo Weather API

Permet de récupérer les informations météorologiques actuelles.

Documentation : https://open-meteo.com/en/docs

Ces API sont accessibles sans clé API pour une utilisation standard.

   Responsive Design

L'interface est conçue avec Tailwind CSS pour s'adapter à différentes tailles d'écran :

- Mobile : 375 px
- Tablette : 768 px
- Ordinateur : 1024 px



   Auteur

Elhabib Meqdar

Projet réalisé dans le cadre d'une formation de développement Web Front-End.