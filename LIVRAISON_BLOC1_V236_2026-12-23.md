# Livraison Bloc 1 — V236

Date : 23 décembre 2026  
Périmètre : validation comparative des compétences métier sur 50 ans. Bloc 2 non commencé.

## Simulation

Pour chaque faction, le test crée un village de 15 habitants avec les profils réels de la faction, puis exécute le moteur mensuel pendant **600 mois** (50 ans). Un scénario témoin est cloné à l'identique ; seule la compétence correspondant au métier exercé est ramenée au niveau 1. Les traits, affectations, stocks initiaux, population, saisonnalité et règles du moteur restent identiques.

Indicateur : production cumulée de nourriture, bois, fibres et outils sur les 600 mois.

| Faction | Profils spécialisés | Témoin niveau 1 | Gain |
|---|---:|---:|---:|
| Bleus | 200,87 | 186,41 | **+7,76 %** |
| Schtroumpfs noirs | 233,70 | 215,84 | **+8,28 %** |
| Village des filles | 177,10 | 154,61 | **+14,55 %** |

Les unités sont les points de production cumulés renvoyés par le moteur sur la simulation contrôlée ; elles ne représentent pas une valeur monétaire.

## Conclusion

- Les spécialisations ont un effet mesurable et positif dans les trois factions.
- Les amplitudes sont différentes ; le résultat **ne prouve pas** que les factions sont globalement équilibrées.
- Aucun coefficient de rendement ou de production n'a été recalibré.
- La suite doit comparer plusieurs graines et intégrer davantage de chaînes, matériaux, bâtiments, coûts et entretien avant toute décision d'équilibrage.

## Validation

- Test ajouté : `ai_specialist_profiles_50_year_simulation.test.js`.
- Trois scénarios faction × 600 cycles mensuels, chacun comparé à son témoin neutralisé.
- CI Bloc 1 : **153/153 PASS, 0 échec** — [run #51311857562](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51311857562).
- Code/test : commit `9c657ac79f4df689f8f1b05116415c8a3e8486ee`.

## Avancement

- V90 : 335 terminées / 19 en cours / 74 à faire — 80,49 %.
- V91 : 336 terminées / 19 en cours / 73 à faire — **80,72 %**.
- Progression : **+0,23 point** ; une seule tâche changée de statut.
- Classeur V90 conservé ; V91 fourni séparément.

## Limites

Il s'agit d'une comparaison contrôlée du moteur mensuel et des profils spécialisés, pas d'une campagne complète avec IA autonome, missions, bâtiments et événements sur 50 ans. Les simulations multi-graines et la validation de l'équité globale restent ouvertes. Tests réels navigateur/iPhone non revendiqués. Bloc 1 uniquement.
