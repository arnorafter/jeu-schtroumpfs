# Livraison Bloc 1 — V485 — traçabilité des mouvements nets mensuels

Date : 31 décembre 2026

## Travail
Dans `engine.js`, `monthly()` calcule désormais explicitement `woodNet` et `fibreNet` à partir de la production brute et des charges d'entretien, applique ces mouvements nets une seule fois aux stocks et les expose dans l'objet résultat. Les coefficients et coûts ne sont pas modifiés.

## Test ajouté
Pour les factions blue, black et girls, un village sans production, avec une maison et 10 unités de bois/fibres, doit avoir :
- entretien : bois 0,12, fibres 0,02 ;
- mouvement net : bois -0,12, fibres -0,02 ;
- stocks finaux : bois 9,88, fibres 9,98.
Tolérance flottante : 1e-12.

## Commits
- Moteur : `24d62fcdbc5f8b0df54cc09123b6fa6fd66c10a8`
- Test : `c0085d04ec75e28ba731db585e5f6b147f4689ad`

## CI V485 — EN ATTENTE
Deux contrôles de l'API GitHub Actions pour l'événement push sur le SHA test `c0085d04ec75e28ba731db585e5f6b147f4689ad` ont retourné zéro workflow. Aucun test de ce SHA n'est donc déclaré exécuté ou réussi. Les workflows verts de V484 portent sur le SHA antérieur et ne valident pas V485. Récupérer ou déclencher la suite complète et les régressions, puis lire les logs.

## Validation V484 retrouvée
SHA `cd1afa62790322951cbba0fa5d1b9a48934262d3` :
- Suite complète #554 : 631/631 PASS, 0 FAIL, 0 skipped.
- Régressions #707 : 405/405 PASS, 0 FAIL, 0 skipped.
Les deux jobs SUCCESS ont confirmé le checkout du SHA exact.

## Progression
Delta +0. Bloc 1 uniquement ; Bloc 2 non commencé. Aucune dépense ni modification de facturation.
