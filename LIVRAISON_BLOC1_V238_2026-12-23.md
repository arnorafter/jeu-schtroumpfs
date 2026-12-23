# Livraison Bloc 1 — V238

Date : 23 décembre 2026  
Périmètre : **Bloc 1 — Personnages et économie exclusivement**. Bloc 2 non commencé.

## Validation intégrée sur 50 ans

Ajout du test `fifty_year_three_faction_building_services_simulation.test.js` : 12 graines pour chacune des trois factions, 600 mois par trajectoire.

- **36 trajectoires de 50 ans**
- **21 600 mois-village**
- Pour chaque faction : 12 ateliers, 12 infirmeries et 12 tours de guet achevés.
- **Aucune pénurie alimentaire** et aucun mois avec stock nul de nourriture, bois ou fibres.
- 324 expéditions lancées et revenues par faction.
- 298 à 301 traitements par faction.
- 27 299 à 27 362 nourrissages d'animaux par faction.
- Production cumulée d'outils : environ 481 unités par faction.
- Sauvegarde/restauration et intégrité des habitants contrôlées après chaque campagne.

## Résultats par faction

| Indicateur | Bleus | Noirs | Village des filles |
|---|---:|---:|---:|
| Mois-village | 7 200 | 7 200 | 7 200 |
| Pénuries alimentaires | 0 | 0 | 0 |
| Mois à stock nul nourriture/bois/fibres | 0 | 0 | 0 |
| Ateliers achevés | 12 | 12 | 12 |
| Infirmeries achevées | 12 | 12 | 12 |
| Tours de guet achevées | 12 | 12 | 12 |
| Expéditions lancées / revenues | 324 / 324 | 324 / 324 | 324 / 324 |
| Traitements | 300 | 301 | 298 |
| Nourrissages d'animaux | 27 362 | 27 332 | 27 299 |
| Production d'outils | 481,23 | 481,97 | 481,54 |
| Connaissance cumulée | 80,17 | 0 | 0 |

La connaissance n'est actuellement alimentée que pour les Bleus. Ce résultat n'est pas présenté comme un équilibre satisfaisant : les effets de recherche des autres factions et les effets productifs de l'ensemble des bâtiments restent à spécifier et raccorder.

## CI et déploiement

- **155/155 tests PASS, 0 échec**.
- [Exécution GitHub Actions #51314001874](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51314001874).
- Commit code/test/workflow : `1a7ec64543503dddac7294d86cbec3c1c3b2a4b8`.
- Render : LIVE sur ce commit avant la présente mise à jour documentaire.

## Suivi V92

La tâche « Simuler la production réelle, les soins, les animaux et la recherche des bâtiments » passe de **À faire** à **En cours**. Elle n'est pas clôturée : les effets productifs/recherche de tous les bâtiments et factions restent incomplets.

- Terminées : 336
- En cours : 20
- À faire : 72
- Total : 428
- Avancement pondéré : **80,84 %**, contre 80,72 % en V91 (+0,12 point).

V91 est conservé sans modification. Les classeurs et exports V92 sont produits séparément.

## Limites et prochaine étape

Cette campagne teste les systèmes déjà présents dans le moteur. Elle ne constitue pas un test navigateur/iPhone réel. L'audit du moteur n'a pas trouvé de boucle effective de dégradation et de réparation des bâtiments : ce chantier reste ouvert. Ne pas déclarer les tâches correspondantes terminées avant intégration et simulation des coûts réels.

Prochaine étape : étendre les effets opérationnels des bâtiments et de la recherche, puis spécifier et raccorder la dégradation/réparation avec des paramètres validés.
