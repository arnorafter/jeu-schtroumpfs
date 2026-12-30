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

## Validation — EN ATTENTE
Aucun run GitHub Actions n'est encore associé au SHA de test `2907eadc64b59a2b6d4eed2261511a84711f5b12` lors de la vérification. Le clone local est indisponible par DNS GitHub. Aucun test n'est revendiqué comme exécuté pour V482. La suite complète et les régressions doivent être lancées sur ce SHA exact avant validation.

Progression : delta +0. Bloc 1 uniquement ; Bloc 2 non commencé. Aucune dépense ni modification de facturation.
