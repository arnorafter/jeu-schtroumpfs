# Livraison Bloc 1 — V469 : fatigue des compagnons en mission historique

Date : 30 décembre 2026  
Branche : `develop/bloc1-v136`  
SHA final testé : `95f9653ff6513dcecb74ae2f1d0cfa1fab1d03a4`

## Travail réalisé
Le chemin de libération des missions historiques sans pointeur `animalId` utilisait encore `Number(fatigue) || 0`. Cette expression ne traite pas `Infinity` comme une donnée corrompue et pouvait conduire à une fatigue de 100. Elle est désormais alignée sur `releaseAnimalFromMission` : conversion numérique explicite, remplacement de toute valeur non finie par zéro, ajout des 12 points de retour et clamp 0–100.

## Contrat ajouté
`animal_mission_release_duplicate_identity_contract.test.js` vérifie le retour à 12 pour `Infinity`, `-Infinity` et `NaN`, ainsi que la libération de la réservation et le retour à la disponibilité.

## Fichiers et commits
- `animal_mission_release_duplicate_identity_contract.test.js` — test préalable : `a9364871002e0e671b85b16d1d897347ad3e75c7`.
- `engine.js` — correction : `95f9653ff6513dcecb74ae2f1d0cfa1fab1d03a4`.
- `SUIVI/AVANCEMENT_HORAIRE.md` — journal append-only mis à jour après validation.

## Validation GitHub Actions
Tous les workflows ci-dessous ont testé exactement le SHA `95f9653ff6513dcecb74ae2f1d0cfa1fab1d03a4` :
- [Régressions Bloc 1 #52759681493](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52759681493) — SUCCESS, 390/390.
- [Suite complète #52759681456](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52759681456) — SUCCESS, 613/613.
- [Identité animale #52759681509](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52759681509) — SUCCESS, 26/26.
- [Provisions animales #52759681504](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52759681504) — SUCCESS, 50/50.
- [Identité mensuelle #52759681414](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52759681414) — SUCCESS, 82/82.

Les journaux confirment le checkout du commit exact ; la suite complète confirme Node.js 22. Le premier test ajouté avant correction a échoué sur #52759674807, reproduisant le défaut, puis passe sur le SHA final.

## Avancement
Pourcentage officiel inchangé. Cette correction de robustesse ne clôt pas une tâche métier du classeur. Bloc 1 ouvert ; Bloc 2 non commencé. Aucun frais, facturation ou paramètre de paiement touché.

## Prochain travail
Poursuivre les contrats de cycle complet des expéditions. Ne pas modifier la priorité de rationnement des compagnons tant que la règle métier reste à arbitrer.
