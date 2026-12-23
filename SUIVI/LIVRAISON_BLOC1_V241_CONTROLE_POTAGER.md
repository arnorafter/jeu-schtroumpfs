# Livraison technique — contrôle ciblé potager et connaissances — V241

Date : 23 décembre 2026
Périmètre : Bloc 1 uniquement.
Branche : `develop/bloc1-v136`.

## Correction de précision du potager

L'audit du calcul V240 a révélé un point à préciser : le multiplicateur du potager s'appliquait aussi aux aliments issus de la cueillette. Ce n'est pas cohérent avec le rôle d'un potager.

Le moteur sépare désormais :
- `gardenFoodProd` : récolte cultivée par les jardiniers, bonus saisonnier existant des Amazones inclus, puis multiplicateur du potager ;
- `gatheredFoodProd` : récolte des cueilleurs, sans bonus du potager ;
- `foodProd` : somme des deux productions.

Le résultat mensuel expose `gardenFoodProd` afin que les simulations mesurent le bonus agricole réel, sans attribuer au potager les aliments ramassés dans la nature.

## Couverture de tests renforcée

Le fichier `bloc1_garden_research_effects.test.js` comprend désormais trois tests :
1. niveaux 0, 1 et 2 : +0 %, +10 % et +20 % sur la récolte cultivée des trois factions ;
2. progression de connaissances identique pour les trois factions avec deux bâtisseurs effectifs ;
3. absence de bonus du potager sur la cueillette, même avec deux niveaux de potager.

Le test de simulation longue `fifty_year_three_faction_building_services_simulation.test.js` a été renforcé :
- 3 factions × 12 graines × 600 mois, soit 21 600 mois-village ;
- cumul de la production alimentaire et de la récolte cultivée supplémentaire ;
- comptage des mois où le bonus du potager est actif ;
- cumul réel des gains de connaissances (au lieu de remplacer la métrique par la valeur courante à chaque mois) ;
- vérification des connaissances pour les trois factions, et non uniquement les Bleus ;
- vérification que le potager initial reste présent après 50 ans.

Cette campagne initialise les trois villages avec un potager de niveau 1 ; elle teste la tenue des effets sur la durée, pas encore la décision de l'IA de construire ou d'améliorer un potager.

## Commits V241

- Moteur : `67f73e3b6982e934ab20880747ade30e6abf4fd9`.
- Tests ciblés : `7d11cba00ef788d2eedc25194167bc92d62c5fc6`.
- Exposition de la récolte cultivée : `30e141351fa09ea61793746cb103efed99e22ef4`.
- Simulation longue : `7ae024e6275a86ff1692102f1a9615aa3c562f01`.
- Mesures 50 ans : `a9cce0e2b35bb9f15e90c7886fdf83d19b94041c`.

## Vérification

Les fichiers ont été relus sur la branche après modification. Aucun résultat d'exécution Node n'est disponible pour cette session : les tests sont renforcés mais ne sont pas déclarés PASS. Aucun nouveau déploiement Render ni test navigateur n'est revendiqué.

## Suite

1. Obtenir une exécution réelle de la campagne 50 ans et corriger les éventuels échecs.
2. Étudier l'IA de construction du potager sans inventer de coût ou de priorité non validé.
3. Définir les règles de recherche (projets, coûts, durée, effets débloqués) avant leur implémentation.
4. Concevoir le système de dégradation et de réparation, séparément de l'entretien des ressources.

Classement du projet inchangé : aucune tâche du classeur n'est déclarée terminée par cette livraison.
Bloc 2 : non commencé.
