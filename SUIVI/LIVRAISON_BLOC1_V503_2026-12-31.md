# Livraison Bloc 1 — V503 — cohérence du registre de provisions d'expédition

Date : 31 décembre 2026  
Branche : `develop/bloc1-v136`

## État de départ

- HEAD vérifié : `9adf4d2f115a53a25e345638d181cd4aee77a0e2`.
- Références relues : `SUIVI/AVANCEMENT_HORAIRE.md`, `SUIVI/REFERENTIEL_PERIMETRE_BLOC1.md`, `SUIVI/LIVRAISON_BLOC1_V502_2026-12-31.md`, `engine.js`, tests de cycle des missions et de provisions.
- `SUIVI/CONTINUITE.md` absent.

## Défaut corrigé

`chargeExpeditionAnimalExtension` contrôlait les registres de provisions animales et totales séparément, sans vérifier leur cohérence. Un total explicite pouvait donc contredire les composantes d'équipe et d'animal, puis être incrémenté au cours d'une prolongation.

## Modifications

### `engine.js`

- Validation des provisions d'équipe et animales : valeurs numériques finies et non négatives.
- Rejet sans mutation si un total explicite est inférieur au registre animal ou ne correspond pas à la somme des deux composantes (tolérance de 0,01 pour l'arrondi).
- Si `totalProvisions` manque dans une ancienne sauvegarde, reconstruction à partir de `provisions` et `animalProvisions`.
- Aucun changement des coûts par espèce, coefficients ou règles de consommation.

Commit moteur : `ed1095df13328b4c693422a1f7deef55ae790b89`.

### `animal_mission_lifecycle.test.js`

Deux tests ajoutés :
1. Le total explicite contradictoire est rejeté et le stock/mission restent strictement inchangés.
2. Un total manquant dans une sauvegarde legacy est reconstruit avant prolongation et le débit est cohérent.

Commit tests : `8bdda33d0d0f14c47e50d5ab5c8e4ebb8cb04690`.

## Validation GitHub Actions

Toutes les validations ci-dessous ont été vérifiées sur le SHA final des tests `8bdda33d0d0f14c47e50d5ab5c8e4ebb8cb04690`.

| Campagne | Run | Résultat |
|---|---:|---:|
| Suite complète, 146 fichiers | [#606](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/53044014883) | SUCCESS — 671/671 |
| Provisions animales | [#262](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/53044014775) | SUCCESS — 55/55 |
| Identité mensuelle | [#272](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/53044014835) | SUCCESS — 87/87 |
| Régressions Bloc 1 | [#737](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/53044014866) | SUCCESS — 417/417 |

La suite complète a également exécuté et réussi 11 tests de préparation IA. Les journaux ont confirmé le SHA checkouté, les compteurs TAP et zéro échec dans chaque campagne.

## Périmètre et progression

- Bloc 1 uniquement.
- Bloc 2 non commencé.
- Progression officielle inchangée (delta +0) : la correction sécurise le registre, mais ne clôture pas à elle seule une tâche métier du classeur.
- Aucun tarif, coefficient, rendement ou seuil de gameplay modifié.
- Aucune dépense, activation de facturation ou modification des paramètres de paiement.

## Prochain travail

Poursuivre le rapprochement des écritures et stocks alimentaires lors du lancement, des prolongations, du retour et des cycles sauvegarde/rechargement. L'audit V460 sur la priorité de ration en cas de pénurie reste non tranché : aucune priorité de conception ne doit être inventée.
