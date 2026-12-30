# Livraison Bloc 1 — V482 — validation des provisions animales d'expédition

Date : 30 décembre 2026

## Défaut
Les durées non finies passées au calcul des provisions animales pouvaient produire un coût non fini. Le chemin de débit ne rejetait pas explicitement ces durées avant le calcul.

## Correction
- Le calcul pur retourne 0 pour une durée non finie.
- Le chemin de débit refuse une durée non finie avec `invalid_duration` avant tout débit ou cumul.
- Les durées finies conservent l'arrondi au mois supérieur.

## Commits
- Moteur : `aa194d4bcae860cdc6dbb994a3a5dffcd5125dcd`
- Tests : `2907eadc64b59a2b6d4eed2261511a84711f5b12`

## Tests ajoutés
- `Infinity`, `-Infinity`, `NaN` : rejet du débit et absence de mutation des stocks/cumuls.
- Durée 1.2 mois : arrondi à 2 mois et débit normal.

## Validation — EN COURS
- Premier SHA de test `2907eadc64b59a2b6d4eed2261511a84711f5b12` : suite complète 627 PASS / 1 FAIL et régressions 401 PASS / 1 FAIL. L'unique défaut était une valeur attendue erronée dans le test : le tarif réel du `squirrel` est 1 unité/mois, et non 0,5. Le code moteur n'a pas été modifié à la suite de cet échec.
- Test corrigé dans le commit `e4c12ca85c81c1e423e001cfc5365049e065e532` (1,2 mois arrondis à 2 mois, coût attendu 2).
- Relance sur le SHA exact corrigé : suite complète run `52842949358` (in_progress) et régressions run `52842949335` (queued) au moment du dernier relevé. Les journaux finaux restent à récupérer.
- Clone local indisponible par DNS GitHub. Aucun résultat local revendiqué. V482 reste non validée jusqu'au succès des deux workflows.

Progression : delta +0. Bloc 1 uniquement ; Bloc 2 non commencé. Aucune dépense ni modification de facturation.
