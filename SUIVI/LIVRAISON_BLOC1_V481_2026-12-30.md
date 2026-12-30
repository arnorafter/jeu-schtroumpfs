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

## Validation finale — SHA exact `e5f68cd1fa49bb56ad85e77044f3db8bdf481dd9`
- Suite complète #541 / run `52835163563` : **626/626 PASS**, 0 échec, 0 ignoré. Le journal confirme le checkout du SHA exact. Les deux nouveaux tests sont PASS (tests 292 et 293).
- Régressions affectations/repos #694 / run `52835163564` : **400/400 PASS**, 0 échec, 0 ignoré.
- Quatre workflows complémentaires — recherche active `52835163630`, identité mensuelle `52835163619`, provisions animales `52835163697`, identité animale `52835163646` — tous SUCCESS.
- **6 workflows SUCCESS** au total. Aucun correctif additionnel requis.
- Le clone local a échoué à cause du DNS GitHub ; les tests ont été exécutés sur GitHub Actions avec Node.js 22. Aucun résultat local n'est revendiqué.

## Progression
Delta officiel : +0. Aucun pourcentage augmenté. Bloc 1 uniquement. Bloc 2 non commencé. Aucune dépense ni modification de facturation.
