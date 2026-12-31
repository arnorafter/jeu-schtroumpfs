# Livraison Bloc 1 — V488 — rationnement des soins animaux en pénurie

Date : 31 décembre 2026

## État préalable V487 — VALIDÉE
SHA exact `22cc97aad5255aad66f1de0362a43026e689d7f0` :
- Suite complète run `52901748466` : **636/636 PASS**, 0 échec, 0 ignoré.
- Régressions run `52901748508` : **410/410 PASS**, 0 échec, 0 ignoré.
- Les journaux confirment le checkout du SHA exact et les deux nouveaux tests de soins animaux PASS.

## Tâche V488
Ajout d'un test contractuel dans `monthly_building_economy_contract.test.js` pour `careAnimals()` en cas de nourriture insuffisante. Avec 0,75 unité et deux écureuils demandant chacun 0,5, un seul animal est nourri ; le coût est 0,5 et le stock final 0,25. Le test vérifie également les conséquences sur santé, confiance, fatigue et disponibilité.

## Analyse de conception
`monthly()` ne déclenche pas `careAnimals()` directement dans `engine.js`. Cette étape est distincte. Ne pas l'intégrer sans vérifier l'orchestration applicative afin de prévenir une double ration.

## Commit
Tests : `d252c93cd3ea8fb1f1de5d3873ba5cd070cbbce6`.

## État CI — EN ATTENTE
Deux interrogations GitHub Actions pour l'événement push ont retourné une liste vide. Le test est publié mais pas encore déclaré exécuté. Attendre les workflows automatiques et vérifier le checkout du SHA exact, les résultats et les logs avant validation.

## Progression
Delta +0. Aucun pourcentage augmenté. Bloc 1 uniquement ; Bloc 2 non commencé. Aucune dépense ni modification de facturation.
