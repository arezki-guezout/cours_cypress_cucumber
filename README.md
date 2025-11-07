# 1- PREPARATION DU PROJET CUCUMBER
- 1- Création d'un projet cypress via les commandes `npm init -y` pour la création du fichier package.json, et `npm install cypress --save-dev` pour la création du projet cypress
- 2- Exécuter la commande `npx cypress open` afin de créer la structure arborescente d'un projet cypress
- 3- suppression du répertoire e2e

# 2- INSTALLATION DE LA LIBRAIRIE CUCUMBER
- 1- Installez les librairie nécessaires via la commande `npm install --save-dev cucumber cypress-cucumber-preprocessor`
- 2- Modifiez le contenu du fichier config.cypress.js comme suit:
```javascript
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
```
- 3- Modifiez le fichier package.json comme suit:
```javascript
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
```

# 3- CREATION DES TEST CUCMBER
- 1- Créez les répertoires cypress/features (déstiné à recevoir les fichiers features) et cypress/steps (déstiné à recevoir les steps definitions).
- 2- Installez l'extension vscode cucumber, et ajoutez le chemin des steps definition (cypress/steps) dans le paramètre glue de cette extension
- 3- Créez une première feature (cypress/features/login.feature) valorisée, et associez-lui son fichier de step definition (cypress/steps.login.step.js)
- 4- Lancez vos tests via la commande `npx cypress run`
- 5- Ajoutez un Background (dans Feature) pour simuler un hook

# 4- Generation de rapport
- 1- Installez le dependance avec la commande `npm install multiple-cucumber-html-reporter --save-dev`
- 2- Ajoutez le code suivant dans le fichier package.json (dans l'objet cypress-cucumber-preprocessor : {...}):
```javascript
"cucumberJson": { 
      "generate": true,
      "outputFolder": "cypress/cucumber-json",
      "filePrefix": "",
      "fileSuffix": ".cucumber"
    }
```
- 3- Ajoutez la dep suivante pour faire des capture d'ecrans pour les tests echoué `npm install --save-dev cypress-cucumber-attach-screenshots-to-failed-steps`
- 4- ajoutez le import dans le fichier e2e:
```javascript
//importer ce fichier dans cypress/support/e2e.js
import "cypress-cucumber-attach-screenshots-to-failed-steps";
```
- 5- executez vos tests, un dossier cucmber-json sera créer contenant le fichier json
- 6- créez à la racine de votre projet un fichier `cucumber-report-generator.js`
- 7- remplissez-le avec le code suivant:
````javascript
const report = require("multiple-cucumber-html-reporter");

report.generate({
  jsonDir: "cypress/cucumber-json/",
  reportPath: "rapports",
  metadata: {
    browser: {
      name: "chrome",
      version: "100",
    },
    device: "Local test machine",
    platform: {
      name: "ubuntu",
      version: "24.04",
    },
  },
  customData: {
    title: "Run info",
    data: [
      { label: "Project", value: "Custom project" },
      { label: "Release", value: "1.2.3" },
      { label: "Cycle", value: "B11221.34321" },
      { label: "Execution Start Time", value: "Nov 19th 2017, 02:31 PM EST" },
      { label: "Execution End Time", value: "Nov 19th 2017, 02:56 PM EST" },
    ],
  },
});
````
- 8- Exécutez la commande `node cucumber-report-generator.js` pour génerer un rapport html dans un dossier raports

# 5- UTILISATION DES TAGS
- 1- Tagguez vos scenario
- 2- Lancez vos tests avec la commande `npx cypress run --env TAGS=@smoke`