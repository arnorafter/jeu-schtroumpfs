# Livraison V275 — provisions autonomes des animaux en expédition

Date : 24 décembre 2026
Périmètre : Bloc 1 uniquement.
Décision fonctionnelle : solution 2 validée par l'utilisateur.

## Règle retenue

Un animal affecté à une expédition est autonome pendant toute la mission :
- sa ration alimentaire mensuelle est exclue de `careAnimals` ;
- sa demande alimentaire mensuelle est exclue de `animalFoodDemand` ;
- ses provisions sont calculées et débitées une seule fois au départ ;
- au retour, il est libéré de sa mission et retrouve le cycle normal de soins et d'alimentation.

## Implémentation

- Ajout de `animalMissionProvisionCost(animal, months)` dans `engine.js`.
- Calcul : ration mensuelle de l'espèce × durée estimée de la mission (arrondie au mois supérieur), arrondi à deux décimales.
- Lancement IA : ajout des provisions du compagnon au coût des éclaireurs ; débit unique au départ ; enregistrement de `animalProvisions` et `totalProvisions` sur la mission ; remboursement intégral si la réservation de l'animal échoue.
- Lancement joueur : même calcul après validation de l'itinéraire ; vérification du stock avant débit ; coût total enregistré sur la mission ; remboursement intégral en cas d'échec de réservation.
- Aucun changement des taux alimentaires mensuels des espèces ni des coefficients de production.

## Tests ajoutés

- `animal_mission_lifecycle.test.js` : calcul des provisions par espèce et durée ; exclusion de l'animal en mission des soins récurrents.
- `player_expedition_launch_contract.test.js` : calcul après validation de l'itinéraire, débit combiné au départ, enregistrement et remboursement.

## État de validation

Les quatre fichiers concernés ont été enregistrés sur `develop/bloc1-v136`.
Les statuts GitHub Actions consultés pour le dernier commit ne retournent encore aucun statut ni workflow associé ; les tests ne sont donc pas déclarés PASS.
Aucun déploiement Render LIVE n'est revendiqué.
Aucun pourcentage officiel du classeur n'est modifié : la synthèse V274 reste contradictoire et non réconciliée.

Bloc 1 uniquement. Bloc 2 non commencé.
