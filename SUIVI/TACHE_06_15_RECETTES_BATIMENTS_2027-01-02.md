# Tâche 6/15 — Recettes et consommations exactes des bâtiments

Date : 2027-01-02  
Branche : develop/bloc1-v136

## Recettes centralisées

Les coûts et durées sont désormais définis dans `BUILDING_RECIPES`, source unique utilisée par le joueur et l'IA.

| Bâtiment | Bois | Pierre | Fibres | Durée | Bâtisseurs actifs |
|---|---:|---:|---:|---:|---:|
| Maison champignon | 8 | 0 | 4 | 2 mois | 2 |
| Potager | 5 | 0 | 2 | 2 mois | 1 |
| Atelier | 8 | 4 | 0 | 3 mois | 1 |
| Infirmerie | 7 | 0 | 3 | 3 mois | 1 |
| Tour de guet | 6 | 5 | 0 | 2 mois | 1 |

Les matériaux sont débités au lancement du chantier. Un chantier suspendu ne consomme pas de matériaux supplémentaires ; il attend le nombre requis de bâtisseurs actifs.

## Effets économiques mensuels vérifiés

- Potager : +10 % de récolte cultivée par niveau ; ne multiplie pas la cueillette sauvage.
- Entrepôt : capacité de nourriture +30, bois +20 et fibres +20 par niveau ; la couverture de service ajoute jusqu'à 15 de capacité de nourriture.
- Atelier : production de 0,25 outil par mois lorsque le service artisan est couvert à 100 %.
- Cuisine, infirmerie et tour de guet : leur couverture dépend de l'effectif réellement affecté et de l'efficacité du service.
- Les coûts d'entretien récurrents restent dans la formule dédiée `maintenance` et seront traités dans la tâche 7/15.

## Validation

- Joueur et IA utilisent la même table de recettes.
- Tests ajoutés dans `building_recipes_economy.test.js` pour les coûts, durées, débit IA, branchement joueur et effets mensuels.
- Le workflow global inclut les tests `*.test.js`.

Tâche clôturée au niveau de l'intégration et des tests ajoutés. L'exécution GitHub Actions n'est pas encore confirmée.
