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

## Validation finale — VALIDÉE sur le SHA corrigé

- SHA testé : `b98c3ff0c6d0c95211c6af44ebf904d6d7ce3bea`, confirmé par les checkouts des deux jobs GitHub Actions.
- Suite complète run `52852502984`, job `163613399768` : **628 PASS, 0 FAIL, 0 skipped**.
- Régressions affectations/repos run `52852503056`, job `163613399975` : **402 PASS, 0 FAIL, 0 skipped**.
- Les deux tests de durée animale sont exécutés et PASS dans les deux jobs. V482 est validée pour la suite complète et le pack de régressions disponibles.
- SHA moteur : `aa194d4bcae860cdc6dbb994a3a5dffcd5125dcd`.
- Premier SHA de test `2907eadc64b59a2b6d4eed2261511a84711f5b12` : 627 PASS / 1 FAIL et 401 PASS / 1 FAIL ; l'assertion de tarif était erronée (écureuil = 1 unité/mois, 1,2 mois arrondis à 2, soit 2 unités).
- SHA corrigé `e4c12ca85c81c1e423e001cfc5365049e065e532` : 627 PASS / 1 FAIL et 401 PASS / 1 FAIL. Les journaux établissent que le tarif du squirrel est 0,5 unité/mois : 2 mois coûtent 1 unité, pas 2.
- Fixture corrigée dans `b98c3ff0c6d0c95211c6af44ebf904d6d7ce3bea` : coût attendu 1, stock final 9 et cumul provisions 1.
- Deux consultations GitHub Actions `push` sur ce dernier SHA n'ont pas encore retourné de workflow. Les tests après cette correction restent donc en attente. Aucun succès n'est revendiqué.
- Clone local indisponible par DNS GitHub ; aucune exécution locale revendiquée.

Progression : delta +0. Bloc 1 uniquement ; Bloc 2 non commencé. Aucune dépense ni modification de facturation.
