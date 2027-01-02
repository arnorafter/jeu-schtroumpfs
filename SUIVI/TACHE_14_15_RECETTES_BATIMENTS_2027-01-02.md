# Tâche 14/15 — audit des recettes de bâtiments

Date de validation : 2 janvier 2027  
Branche : `develop/bloc1-v136`

## Couverture vérifiée

- Les cinq bâtiments constructibles utilisent le registre unique `BUILDING_RECIPES` : maison, potager, atelier, infirmerie et tour de guet. Joueur et IA partagent les mêmes coûts, durées et besoins en bâtisseurs.
- Les sept catégories suivies par l'entretien (maisons, potager, cuisine, entrepôt, atelier, infirmerie et tour) ont chacune une consommation mensuelle explicite en bois et/ou fibres.
- Le débit d'entretien combiné est vérifié sur un village possédant les sept catégories, et contrôlé dans le résultat mensuel pour éviter un double prélèvement.
- Les cinq bâtiments disposant d'une recette de construction disposent aussi d'une réparation proportionnelle à leur recette, avec débit exact des matériaux et restauration de l'état à 100 %.
- Cuisine et entrepôt n'ont pas de recette de construction/réparation dans le registre actuel ; aucune recette supplémentaire n'a été inventée.

## Tests

`building_recipes_economy.test.js` vérifie les cinq recettes, le partage joueur/IA, les effets mensuels, l'entretien individuel et combiné des sept catégories, ainsi que les coûts de réparation des cinq bâtiments constructibles.

## Validation CI

- SHA final : `6b470fb3c09df856796392bd7b36f1343dc81f83`.
- Suite complète #53341703272 : **SUCCESS, 760/760, zéro échec**.
- Régressions ciblées #53341703164 : **SUCCESS, 463/463, zéro échec**.

**Statut : audit des recettes et des coûts d'exploitation validé.** Cela ne vaut pas clôture automatique de toutes les lignes du classeur relatives aux bâtiments ou à l'économie sur 50 ans.