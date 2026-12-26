# Livraison V324 — prise en compte des animaux historiques dans les réserves alimentaires de l'IA

Date : 26 décembre 2026 — 18 h 35 (Europe/Paris)  
Périmètre : Bloc 1 — Personnages et économie uniquement.

## Défaut constaté

Le soin mensuel des animaux et le calcul des provisions d'expédition reconnaissaient déjà les deux identifiants d'espèce :
- format courant : `species` ;
- format historique : `type`.

En revanche, la planification de la réserve alimentaire de l'IA ne lisait que `species`. Pour une ancienne sauvegarde contenant une cigogne avec `type: "stork"`, l'IA sous-estimait donc son besoin récurrent (0,5 ration générique au lieu de 0,8 ration par mois). Cela pouvait retarder l'affectation d'un habitant supplémentaire à la production alimentaire, alors que le soin mensuel débitait bien 0,8 ration.

## Correction livrée

Dans `engine.js`, le calcul de `animalFoodDemand` utilise désormais `a.species || a.type`, en cohérence avec `careAnimals` et `animalMissionProvisionCost`.

Aucun tarif, seuil, coefficient ou règle économique validée n'a été modifié. La planification de l'IA tient simplement compte du coût déjà défini pour l'espèce historique.

## Tests ajoutés

Nouveau fichier : `ai_legacy_animal_food_reserve.test.js`.

1. Vérifie qu'une cigogne au format historique augmente correctement le seuil de sécurité alimentaire et déclenche la priorité de production attendue.
2. Vérifie que le même animal, enregistré au format historique ou courant, produit exactement la même allocation de postes.

## Validation GitHub Actions

Commit testé : [355eace958d0028c1c9e266f571e556cabc35b23](https://github.com/arnorafter/jeu-schtroumpfs/commit/355eace958d0028c1c9e266f571e556cabc35b23).

- Suite complète [#51982888092](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51982888092) : **323/323 PASS, 0 échec, 0 ignoré**.
- Le journal confirme le checkout du SHA exact ci-dessus et l'exécution des deux nouveaux tests (tests 19 et 20 du job ciblé).
- Régressions Bloc 1 ciblées [#51982888155](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51982888155) : SUCCESS.
- Identité animale [#51982888176](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51982888176) : SUCCESS.
- Identité mensuelle [#51982888129](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51982888129) : SUCCESS.
- Recherche active [#51982888209](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51982888209) : SUCCESS.
- Provisions animales en expédition [#51982888138](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51982888138) : SUCCESS.

## Fichiers modifiés

- `engine.js` — calcul de la demande alimentaire animale compatible avec les anciennes sauvegardes.
- `ai_legacy_animal_food_reserve.test.js` — deux tests de non-régression.
- `LIVRAISON_BLOC1_V324_2026-12-26.md` — présent rapport.
- `SUIVI/AVANCEMENT_HORAIRE.md` — ajout de cette livraison à l'historique.

## Avancement métier

Aucun pourcentage n'est augmenté : cette correction technique et ses tests ne clôturent pas à eux seuls une tâche métier du classeur maître. La dernière base documentée reste 438 tâches, 340 terminées, 18 en cours et 80 à faire ; **79,6803652968 %**, delta **+0,00 point**.

Le classeur `Suivi_avancement_Projet_Schtroumpfs_maj69_2.xlsx` est bien présent dans la branche, mais son contenu n'a pas encore été exploité pour rapprocher les tâches métier. Aucune clôture métier n'est revendiquée.

Bloc 1 uniquement ; Bloc 2 fermé. Aucun test manuel iPhone/Safari ni nouveau déploiement Render n'est revendiqué. Aucune dépense, activation de facturation ou modification des paramètres de paiement.

## Prochaine priorité

Lire et rapprocher le classeur maître des 438 tâches avec les livraisons présentes, puis tester l'économie des trois factions avec les stocks réellement utilisés à la création d'une partie, sans modifier les règles validées.
