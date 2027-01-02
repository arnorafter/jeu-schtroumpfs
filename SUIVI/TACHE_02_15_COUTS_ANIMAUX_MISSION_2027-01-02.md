# Tâche 2/15 — Coûts alimentaires et entretien des animaux en mission

Date : 2027-01-02  
Branche : develop/bloc1-v136

## Contrôle effectué

Audit du moteur partagé `engine.js` et des tests ciblés existants.

- Le coût de ration est calculé à partir de l'espèce (avec compatibilité du champ historique `type`) et sert à la fois aux soins mensuels et aux provisions d'expédition.
- Les animaux affectés à une mission sont exclus des soins mensuels du village : leur ration est financée par les provisions de mission. Une prolongation débite une ration supplémentaire et met à jour les deux compteurs de provisions.
- Au retour, l'animal est libéré puis réintègre les soins mensuels ; les tests couvrent aussi la sauvegarde/reprise en mission et la reprise des soins après retour.
- En cas de ration insuffisante, aucun coût partiel n'est débité : confiance et santé diminuent, fatigue augmente.
- Les identités ambiguës sont mises en quarantaine pour éviter les doubles débits.
- Les soldes alimentaires corrompus et les registres animaux mal formés sont traités sans créer de soins gratuits ni bloquer les animaux valides.
- La planification IA inclut la demande alimentaire des animaux admissibles et exclut ceux qui ne peuvent pas recevoir de soins.

## Couverture de tests constatée

`animal_legacy_type_care.test.js`, `animal_care_invalid_condition_values.test.js`, `animal_care_invalid_food_balance.test.js`, `animal_identity_cross_alias_care.test.js`, `ai_legacy_animal_food_reserve.test.js`, `animal_mission_lifecycle.test.js`, `animal_mission_provision_identity_guard.test.js`, `monthly_animal_care_wiring.test.js`.

## Décision

Tâche 2 clôturée sur audit du code et de la couverture existante : les coûts alimentaires et l'entretien des animaux en mission sont déjà reliés au cycle de mission et au cycle mensuel. Aucun changement de règle ni de code de jeu n'a été ajouté, car l'audit n'a pas révélé de défaut justifiant une modification. Ce commit consigne la validation ; il ne prétend pas qu'une nouvelle exécution CI a été lancée.
