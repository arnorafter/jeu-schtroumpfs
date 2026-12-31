# Livraison Bloc 1 — V502 — validation stricte des nombres de bâtiments

Date : 31 décembre 2026.

## État de départ et commit testé
- Branche : `develop/bloc1-v136`.
- HEAD testé et confirmé par le journal de checkout GitHub Actions : `656ce551d4225e962449ff375235f08ce1e0f446`.
- Références relues : `SUIVI/AVANCEMENT_HORAIRE.md`, `SUIVI/REFERENTIEL_PERIMETRE_BLOC1.md). `SUIVI/CONTINUITE.md` est absent.

## Défaut corrigé
La fonction interne `buildingCount` appelait `Number(value)` sans contrôler le type. Des booléens et tableaux convertibles pouvaient donc être interprétés comme des bâtiments, modifiant l'entretien, les capacités et les bonus économiques.

## Modifications
- `engine.js` : seuls les nombres et chaînes numériques restent admissibles ; la normalisation existante (valeur finie, plancher, minimum zéro) est conservée.
- `monthly_building_economy_contract.test.js` : test de non-régression pour `true`, `false`, tableaux, objets et `null`, sur entretien, production, capacités et état initial des bâtiments.
- Commit moteur : `697e63441ddb2532dc239566063fa69b6d9b80c4`.
- Commit tests : `656ce551d4225e962449ff375235f08ce1e0f446`.

## Validation finale — journaux relus
- Suite complète run #604, ID `53016370123`, job `164158444077` : **SUCCESS**, Node.js 22, checkout exact du SHA `656ce551d4225e962449ff375235f08ce1e0f446`, **669 tests passés, 0 échec, 0 annulé, 0 ignoré**.
- Régressions Bloc 1 run #735, ID `53016370139`, job `164158443873` : **SUCCESS**, checkout exact du même SHA, **415 tests passés, 0 échec, 0 annulé, 0 ignoré**.
- Les étapes checkout et tests des deux jobs sont terminées avec succès. Les journaux ont été récupérés et les compteurs TAP contrôlés.
- Suite complète : https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/53016370123
- Régressions Bloc 1 : https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/53016370139

## Périmètre et progression
Bloc 1 uniquement. Aucun coût, rendement ou coefficient de gameplay n'a été changé. Progression officielle inchangée (delta +0), car un correctif de robustesse ne clôt pas une tâche métier du classeur. Bloc 2 non commencé. Aucune dépense ni modification de paiement.

## Prochaine action
Auditer l'imputation des provisions animales d'expédition dans le cycle mensuel et rapprocher les provisions consommées/enregistrées, en contrôlant l'absence de double débit avec les soins du village. Conserver les coefficients économiques gelés.
