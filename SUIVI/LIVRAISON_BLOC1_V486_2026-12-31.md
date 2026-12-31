# Livraison Bloc 1 — V486 — intégrité du registre des provisions animales

Date : 31 décembre 2026

## État initial V485
SHA `c0085d04ec75e28ba731db585e5f6b147f4689ad` :
- Suite complète : 632/632 PASS, 0 échec, 0 ignoré.
- Régressions affectations/repos : 406/406 PASS, 0 échec, 0 ignoré.
- Les journaux confirment le checkout du SHA exact et le passage du test de registre mensuel sans double débit.

## Anomalie corrigée
`chargeExpeditionAnimalExtension()` additionnait les compteurs sauvegardés avec `Number(value)||0`. Les valeurs `Infinity` et négatives pouvaient donc corrompre le registre, et `NaN` était silencieusement converti en zéro.

## Correction
Avant tout débit, le moteur valide les compteurs `animalProvisions` et `totalProvisions` :
- ils doivent être finis et non négatifs ;
- les champs absents des anciennes sauvegardes sont considérés comme zéro ;
- un registre corrompu retourne `invalid_provision_ledger` sans modifier la nourriture ni les champs du registre.

## Tests ajoutés
- Valeurs `Infinity`, `NaN`, négatives sur chacun des deux compteurs : refus et aucune mutation.
- Compatibilité des missions anciennes sans compteurs : coût normal de 0,5 pour un mois d'écureuil.

## Commits
- Moteur : `1bdd5112b811a1758d1d5e88e9d8881e38f91808`
- Tests : `041975839e290ca5b29bda7fbbdca02305873be6`

## CI V486 — EN ATTENTE
À la première interrogation de l'API Actions après le commit de test, aucun workflow push n'était encore retourné. Aucun test V486 n'est déclaré exécuté ou réussi. Vérifier les workflows sur le SHA exact `041975839e290ca5b29bda7fbbdca02305873be6`, lire les logs et corriger/relancer si nécessaire.

## Progression
Delta +0. Bloc 1 uniquement ; Bloc 2 non commencé. Aucune dépense ni modification de facturation.
