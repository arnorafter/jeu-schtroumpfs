# Livraison V323 — coût de soin des animaux dans les anciennes sauvegardes

Date : 26 décembre 2026 — 18 h 21 (Europe/Paris)  
Périmètre : Bloc 1 — Personnages et économie.

## Défaut constaté

Le moteur reconnaissait déjà deux formats d'identification d'espèce pour les expéditions :
- le format courant `species` ;
- le format historique `type`.

Le calcul des provisions d'expédition utilisait les deux, mais le nourrissage mensuel ne lisait que `species`. Une sauvegarde ancienne ne contenant que `type: "stork"` était donc traitée comme un animal au coût générique de 0,5 ration, alors que le coût défini pour une cigogne est de 0,8.

## Correction livrée

Dans `engine.js`, le calcul du besoin alimentaire mensuel utilise maintenant `species` ou, à défaut, `type`, comme les autres fonctions du système animal.

Aucun tarif, coefficient ou règle de coût n'a été changé. Le moteur applique désormais le tarif déjà défini pour l'espèce, y compris aux anciennes sauvegardes.

## Tests

Nouveau fichier : `animal_legacy_type_care.test.js`.

1. Avec 0,79 ration, une ancienne cigogne ne peut pas être nourrie ; elle reçoit le traitement prévu en cas de manque.
2. Avec 0,8 ration, elle est nourrie et le coût correspond exactement à `animalMissionProvisionCost`.

Résultats GitHub Actions :
- [Workflow ciblé #51981710644](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51981710644) : réussi sur le commit moteur.
- [Suite complète #51981710615](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51981710615) : 319/319 PASS sur le commit moteur.
- [Suite complète finale #51981715631](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51981715631) : **321/321 PASS, 0 FAIL, 0 skipped**, Node.js 22.24.0, sur le commit exact `2e7dba394067403926b972be4d89c999a26fdd76`. Les journaux confirment les deux nouveaux tests.

## Fichiers et commits

- `engine.js` — correction du coût alimentaire des animaux historiques.
- `animal_legacy_type_care.test.js` — deux tests de non-régression.
- Commit moteur : [78c35e4](https://github.com/arnorafter/jeu-schtroumpfs/commit/78c35e4eb5a7583bafb60543b2ea4c0c5f745199).
- Commit des tests : [2e7dba3](https://github.com/arnorafter/jeu-schtroumpfs/commit/2e7dba394067403926b972be4d89c999a26fdd76).

## Suivi métier

438 tâches : 340 terminées, 18 en cours, 80 à faire ; **79,68036529680366 %**. Delta officiel : **+0,00 point**. Cette correction technique ne clôt pas une tâche métier du classeur maître.

Bloc 1 uniquement ; Bloc 2 fermé. La branche de travail reste divergente de `main` ; aucune fusion automatique. Le classeur `Suivi_avancement_Projet_Schtroumpfs_maj69_2.xlsx` est présent dans le dépôt, mais son contenu reste à lire et à rapprocher du référentiel.

Aucune dépense, activation de facturation ou modification des paramètres de paiement. Aucun déploiement Render LIVE ni test manuel iPhone/Safari revendiqué.

## Prochaine priorité

Extraire et lire le classeur de suivi présent dans le dépôt, puis rapprocher ses lignes avec le référentiel Bloc 1. Ensuite, poursuivre la vérification des cycles économiques réels sans modifier les règles ni coefficients validés.
