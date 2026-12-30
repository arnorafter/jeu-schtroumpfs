# Livraison Bloc 1 — V481 — validation cohérente des décomptes de bâtiments

Date : 30 décembre 2026

## Objet
Corriger l'incohérence introduite par le fait que l'entretien mensuel traitait les décomptes invalides comme absents alors que les capacités de stockage et certains effets du bâtiment utilisaient encore les valeurs brutes.

## Défauts couverts
- Entrepôt avec quantité infinie : plafonds de stockage non bornés.
- Entrepôt avec quantité négative : capacités réduites sous les valeurs de base.
- Jardin avec quantité infinie : bonus de production alimentaire non fini.
- Couverture des services : les décomptes de bâtiments doivent suivre la même règle de validation.

## Changements
- Ajout de deux tests à `monthly_building_economy_contract.test.js` couvrant les cas `Infinity`, `NaN` et `-1`.
- Dans `engine.js`, ajout d'un normaliseur local de décompte fini et non négatif, utilisé par la couverture des services, le bonus du jardin et les plafonds nourriture/bois/fibres/médicaments.
- Aucun coefficient nominal ou règle économique gelée n'a été changé.

## Commits
- Tests : `c91d25e39a4e07e3790715a72d1cafa30fa6abb7`
- Correction : `e5f68cd1fa49bb56ad85e77044f3db8bdf481dd9`

## État des tests — NON VALIDÉ
- Clone local impossible : DNS de github.com non résolu. Node.js 22 est présent mais les fichiers complets n'ont pas pu être récupérés localement.
- Aucun run Actions associé aux commits V481 n'a été retourné par l'API Actions pour l'événement push.
- Les six workflows SUCCESS de V480 concernent un SHA antérieur et ne sont pas une preuve de validation de V481.
- Cette livraison reste en attente d'exécution de la suite complète et des régressions sur le SHA exact `e5f68cd1fa49bb56ad85e77044f3db8bdf481dd9`.

## Progression
Delta officiel : +0. Aucun pourcentage augmenté. Bloc 1 uniquement. Bloc 2 non commencé. Aucune dépense ni modification de facturation.
