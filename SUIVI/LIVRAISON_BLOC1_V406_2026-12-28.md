# Livraison Bloc 1 — V406 : sécuriser l'entretien animalier face aux sauvegardes invalides

Date : 28 décembre 2026  
Branche : `develop/bloc1-v136`

## Travail réalisé
- `engine.js` — `careAnimals(actor)` normalise maintenant le solde de nourriture avant tout prélèvement : valeur négative ou non finie ramenée à zéro.
- Les animaux sans provisions subissent le comportement de manque déjà défini ; aucune nourriture n'est créée et aucun coût fictif n'est comptabilisé.
- Les soldes valides et les coûts d'espèce restent inchangés.

## Tests ajoutés
- `animal_care_invalid_food_balance.test.js` : soldes négatif, NaN et +Infinity ; pénalités normales en cas de manque.
- Cas de contrôle avec solde valide fractionnaire et coût existant du hibou (0,5).

## Fichiers modifiés
- `engine.js`
- `animal_care_invalid_food_balance.test.js` (nouveau)
- `SUIVI/AVANCEMENT_HORAIRE.md`
- `SUIVI/LIVRAISON_BLOC1_V406_2026-12-28.md`

## Validation
- V405 préalable confirmée : workflow #52311458451, SHA `827f857018fc6887e1c1a4f2bccacdd76c1e7b70`, SUCCESS, 492/492 ; journal TAP consulté.
- Code V406 : commit `32ec9db68edcfe8a136f668e78ee86b55400b08d`.
- Test V406 : commit `f5dc325ca40359a38e6f8bb0bd809a9cd676593a`.
- Validation complète V406 sur le commit final : en attente du workflow GitHub Actions ; aucun succès n'est revendiqué avant consultation du statut et du journal.

## Périmètre
Bloc 1 — Personnages et économie uniquement. Bloc 2 non commencé. Coefficients d'espèces et règles économiques validées inchangés. Pourcentage officiel inchangé. Aucune dépense, facturation ou configuration de paiement modifiée.

## Suite
Vérifier le workflow complet sur le SHA final, corriger toute régression, puis reprendre l'audit du cycle mensuel animaux/bâtiments.
