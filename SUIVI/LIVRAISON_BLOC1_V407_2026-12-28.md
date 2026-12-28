# Livraison Bloc 1 — V407 : réparer les statistiques animales invalides en sauvegarde

Date : 28 décembre 2026  
Branche : `develop/bloc1-v136`

## Travail réalisé
- `engine.js` — `careAnimals(actor)` remplace les valeurs non finies de santé, confiance et fatigue par les valeurs par défaut du modèle (100, 50, 0), puis borne les valeurs finies dans l'intervalle 0–100.
- Les coûts alimentaires, les coefficients d'espèce, les gains de soins et les pénalités de manque ne changent pas.

## Tests ajoutés
- `animal_care_invalid_condition_values.test.js` : restauration des valeurs non finies et bornage des valeurs hors plage.

## Fichiers modifiés
- `engine.js`
- `animal_care_invalid_condition_values.test.js` (nouveau)
- `SUIVI/AVANCEMENT_HORAIRE.md`
- `SUIVI/LIVRAISON_BLOC1_V407_2026-12-28.md`

## Commits
- Moteur : `8d05f563d13a0d73ab09d418566102a7d2817115`
- Test : `b133d288364f8dc7b0d16c1ccd11b40cda8f8c9d`

## Validation
- V406 préalable : workflow complet #52315374599, SHA `f5dc325ca40359a38e6f8bb0bd809a9cd676593a`, SUCCESS 494/494 ; journal TAP vérifié.
- V407 ciblé sur le SHA moteur : #52326200962 identité animale SUCCESS ; #52326200797 affectations/repos SUCCESS ; #52326200839 recherche active SUCCESS ; #52326200849 provisions expédition SUCCESS ; #52326200804 identité mensuelle SUCCESS.
- Suite complète V407 sur le commit final `b133d288364f8dc7b0d16c1ccd11b40cda8f8c9d` : workflow #52326220886 en cours lors de la rédaction. Résultat à confirmer dans l'historique horaire ; aucun PASS anticipé.

## Périmètre
Bloc 1 — Personnages et économie exclusivement. Bloc 2 non commencé. Pourcentage officiel inchangé. Aucune dépense, facturation ou configuration de paiement modifiée.

## Suite
Relever le résultat et le journal TAP du workflow complet V407 ; corriger toute régression éventuelle puis reprendre le cycle économique mensuel des animaux et bâtiments.


## Addendum de validation — 28 décembre 2026

- Première suite complète #52326220886 sur SHA `b133d288364f8dc7b0d16c1ccd11b40cda8f8c9d` : FAILURE 495/496. Le journal montre une seule attente de test erronée (santé restaurée à 100, puis soin plafonné à 100 ; test attendait 81). Le moteur n'a pas été changé après cet échec.
- Assertion corrigée dans `animal_care_invalid_condition_values.test.js`, commit `209793153757b5fd273a76d071f2b75398688f4d`.
- Nouvelle suite complète #52326408500 sur le SHA corrigé `209793153757b5fd273a76d071f2b75398688f4d` : queued au dernier relevé. La livraison reste en attente de cette validation finale.
- Avant l'ajout du nouveau test, la suite complète sur le commit moteur `8d05f563d13a0d73ab09d418566102a7d2817115` a réussi (494/494). Les workflows ciblés associés sont également en succès.
