# Tâche 5/15 — Régénération des ressources et contraintes des biomes

Date : 2027-01-02  
Branche : develop/bloc1-v136

## Règle implémentée

Chaque mois simulé, les stocks naturels des biomes récupèrent une quantité fixe, sans dépasser leur capacité initiale :

| Biome | Ressource | Capacité | Régénération mensuelle |
|---|---|---:|---:|
| Prairie fleurie | Fibres | 24 | 2 |
| Forêt profonde | Bois | 32 | 1 |
| Marais aux roseaux | Médicaments | 16 | 0,5 |
| Berge rocheuse | Pierre | 22 | 0,5 |
| Grottes anciennes | Ressource rare | 8 | 0,1 |
| Clairière commune | Fibres | 18 | 1,5 |

Les stocks sont plafonnés à leur capacité ; un stock invalide non numérique est laissé intact plutôt que transformé silencieusement. Les stocks négatifs sont ramenés à zéro avant régénération.

## Couverture

- Carte du joueur (`state.map`) et nœuds locaux des factions IA (`localNodes`) utilisent la même règle.
- La régénération est déclenchée par le cycle mensuel de l'économie.
- L'extraction en expédition reste limitée au stock présent au retour ; les ressources rares se reconstituent volontairement plus lentement.
- Les capacités sont rétablies pour les anciennes sauvegardes qui n'enregistraient pas encore `maxStock`.

## Validation

Tests ajoutés dans `biome_resource_regeneration.test.js` : taux par biome, plafonds, stock négatif, valeur non numérique, factions IA et déclenchement mensuel.

Tâche clôturée au niveau du code et des tests ajoutés. Le résultat d'exécution GitHub Actions n'est pas encore confirmé.
