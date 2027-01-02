# Tâche 14/15 — Cohérence des recettes et coûts des bâtiments

Date : 2027-01-02  
Branche : `develop/bloc1-v136`

## Périmètre
Vérifier que les recettes de construction sont centralisées et identiques pour le joueur et l'IA, avec coûts, durées et effectifs cohérents.

## Travail et preuve
Le contrat `building_recipes_economy.test.js` contrôle les recettes de maison, potager, atelier, infirmerie et tour de guet, le débit exact des matériaux par l'IA, l'utilisation du registre commun par l'interface joueur et les effets mensuels bornés.

## Validation
Inclus dans la suite complète validée sur `3aaf4aa4dde40381421d55021ac7f5af077eb961` : 721 tests réussis, 0 échec. Les coûts et durées existants sont préservés. Tâche clôturée par audit et preuve automatisée.
