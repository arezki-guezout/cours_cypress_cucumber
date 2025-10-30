# 1-PREPARATION DU PROJET CUCUMBER
-1- Création d'un projet cypress via les commandes `npm init -y` pour la création du fichier package.json, et `npm install cypress --save-dev` pour la création du projet cypress
-2- Exécuter la commande `npx cypress open` afin de créer la structure arborescente d'un projet cypress
-3- suppression du répertoire e2e

# 2-INSTALLATION DE LA LIBRAIRIE CUCUMBER
-1- Installez les librairie nécessaires via la commande `npm install --save-dev cucumber cypress-cucumber-preprocessor`
-2- Modifiez le contenu du fichier config.cypress.js comme suit:
const { defineConfig } = require("cypress");
const cucumber = require("cypress-cucumber-preprocessor").default; //a ajouter

module.exports = defineConfig({
  e2e: {
    specPattern: "**/*.feature", // a ajouter
    setupNodeEvents(on, config) { 
      on("file:preprocessor", cucumber()); // ajouter
    },
  },
});
-3- Modifiez le fichier package.json comme suit:
{
  "devDependencies": {
    "cucumber": "^6.0.7",
    "cypress": "^13.15.1",
    "cypress-cucumber-preprocessor": "^4.3.1"
  },
  // ajouter ce qui suit
  "cypress-cucumber-preprocessor": {
    "nonGlobalStepDefinitions": false,
    "step_definitions": "cypress/steps"
  }
}

# 3-CREATION DES TEST CUCMBER
-1- Créez les répertoires cypress/features (déstiné à recevoir les fichiers features) et cypress/steps (déstiné à recevoir les steps definitions).
-2- Installez l'extension vscode cucumber, et ajoutez le chemin des steps definition (cypress/steps) dans le paramètre glue de cette extension
-3- Créez une première feature (cypress/features/login.feature) valorisée, et associez-lui son fichier de step definition (cypress/steps.login.step.js)
-4- Lancez vos tests via la commande `npx cypress run`