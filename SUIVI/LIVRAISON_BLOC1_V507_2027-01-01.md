# Livraison Bloc 1 — V507 — clôture de l’intégration mensuelle habitants/animaux

Date : 1er janvier 2027  
Branche : `develop/bloc1-v136`

## Tâche métier clôturée

**Référentiel source : ligne 341 — « Intégrer les besoins individuels, la fatigue, les compétences et les animaux dans la boucle ».**

Cette tâche est maintenant considérée terminée sur la base de l’intégration effective dans le cycle mensuel, et non d’une simple spécification :

- `monthly()` calcule la production avec les compétences individuelles, la santé, la fatigue et les états de maladie/blessure ; les habitants en mission sont exclus du travail villageois et comptés dans le plafond de main-d’œuvre.
- La boucle de `nextMonth()` exécute les soins animaux du joueur et de chaque faction IA une seule fois, après l’économie mensuelle et avant l’avancement des missions.
- Les animaux engagés en expédition sont exclus des soins villageois tant qu’ils sont réservés ; ils reprennent les soins au cycle suivant leur libération.
- Les charges d’entretien des bâtiments sont calculées dans `monthly()`, débitées une seule fois des stocks de bois et de fibres, et exposées dans le résultat mensuel pour audit.

## Preuves de tests

Les tests présents dans le dépôt couvrent les contrats correspondants :
- `person_skill_production_contract.test.js` : compétences individuelles et rendement métier.
- `monthly_animal_care_wiring.test.js` : ordre et unicité des soins animaux dans les cycles joueur et IA.
- `animal_mission_lifecycle.test.js` : provisions, réservation et reprise des soins des compagnons.
- `monthly_building_economy_contract.test.js` : débit mensuel de l’entretien, sans double débit.
- `mission_economy_construction_integration.test.js` : absence en mission, plafond de travail et reprise du chantier au retour.

Validation disponible sur le SHA moteur V506 `2b0183ba771052a3610e7937befff303f0a2fa26` : suite complète GitHub Actions #53107738330 SUCCESS, 675/675 ; régressions Bloc 1 #53107738310 SUCCESS, 418/418. Les tests spécialisés provisions animales, identité animale, recherche active et identité mensuelle sont également SUCCESS. Le changement V506 est un garde-fou de données ; la clôture V507 porte sur l’intégration mensuelle déjà présente et couverte par ces tests.

## Recalcul du périmètre strict Bloc 1

- Avant : 89 tâches — 71 terminées, 2 en cours, 16 à faire.
- Après : 89 tâches — **72 terminées, 2 en cours, 15 à faire**.
- Calcul pondéré descriptif : (72 + 2 × 0,5) / 89 = **82,02 %**.
- Progression : **+1,12 point** depuis 80,90 %.

Les dépendances et les tâches transverses de développement restent suivies séparément ; aucune autre tâche n’est clôturée. Bloc 1 uniquement ; Bloc 2 non commencé. Aucune règle économique ni aucun coefficient n’a été modifié. Aucune dépense ou activation de facturation.
