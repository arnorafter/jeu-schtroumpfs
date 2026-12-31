# Livraison Bloc 1 — V491 — registre animal malformé dans les transitions d'expédition

Date : 31 décembre 2026

## État du dépôt
Branche : `develop/bloc1-v136`. Le journal horaire, le rapport V490 et le référentiel de périmètre Bloc 1 ont été relus. `SUIVI/CONTINUITE.md` reste absent à ce chemin. HEAD code/tests V491 : `507dc7623bf29970dd33991da72944de0fe95c0d`.

## Point de départ
V490 est validée : workflow complet #52920335224 SUCCESS, 639/639 tests passés, 0 échec, sur le SHA exact `c8a740c3e4c9b4c64d1e586ca1661395631b58ae`.

## Anomalie reproduite par inspection
La garde V490 dans `careAnimals()` n'était pas suffisante pour protéger le cycle complet : les transitions de mission joueur et IA utilisaient encore `.filter()` sur un registre défini par `animals||[]`. Une valeur persistée truthy mais non-array pouvait faire échouer le cycle lors de la validation d'un compagnon de mission. Des helpers de sélection, réservation et libération IA partageaient le même risque.

## Corrections
- `engine.js`, commit `d233b2a7811c39831dfcbb85fa996bfcde5df8e5` : garde `Array.isArray` sur les opérations de sélection, réservation, libération, calcul de réserve et validation de retour IA. Les valeurs persistées invalides ne sont pas réécrites.
- `index.html`, commit `678f9f5e3c9506e3599d3f75f5de373e540c14b5` : garde de type avant la validation du compagnon dans `advanceMissions()`. La mission corrompue est annulée sans récompense ; aucune réécriture silencieuse du registre.
- `animal_malformed_registry_mission_guard.test.js`, commit `507dc7623bf29970dd33991da72944de0fe95c0d` : tests objet/chaîne/nombre, helpers moteur, annulation sûre d'expédition IA sans récompense, et contrat statique du chemin joueur.

## CI — correction du test statique et relance

Le premier run complet #52924879440 sur le SHA `507dc7623bf29970dd33991da72944de0fe95c0d` a échoué avec 641/642 tests réussis. Les deux tests moteur V491 sont passés. L'unique échec venait d'un échappement de saut de ligne incorrect dans le test statique qui localise le handler joueur, pas du code applicatif. Le test a été corrigé dans le commit `fa33a106317e19aeca31986a7985b701b1b880d6`. Le nouveau run complet #52924953908 sur ce SHA exact est `in_progress` ; résultat final et logs à vérifier.

Régressions moteur/interface : workflows #52924860037, #52924860109, #52924859994, #52924860004, #52924860055, #52924868266, #52924868295, #52924868250 et #52924868232 ont des jobs SUCCESS. Le run complet #52924868295 est sur le SHA interface `678f9f5e3c9506e3599d3f75f5de373e540c14b5` et confirme 639/639 PASS, mais ne contient pas encore le nouveau test V491.

## CI — résultats finaux à confirmer
- Suite complète V491 : run #52924879440, commit exact `507dc7623bf29970dd33991da72944de0fe95c0d`, statut initial queued.
- Régressions sur le commit moteur : #52924860037 provisions animaux (in_progress), #52924860109 identité mensuelle (queued), #52924859994 recherche active (SUCCESS), #52924860004 affectations/repos (in_progress), #52924860055 identité animale (in_progress).
- Régressions sur le commit interface : #52924868266 affectations/repos (in_progress), #52924868295 suite complète (in_progress), #52924868250 provisions animaux (queued), #52924868232 recherche active (in_progress).
- Les runs qui ne sont pas SUCCESS ne sont pas considérés comme validés. Les journaux et SHA checkout exacts restent à vérifier avant de clôturer V491.

## Périmètre et progression
Delta officiel : +0. Aucun pourcentage augmenté. Bloc 1 uniquement ; Bloc 2 non commencé. Aucune règle économique, aucun tarif et aucun coefficient n'ont été modifiés. Aucune dépense, facturation ou modification des paramètres de paiement.

## Prochaine action
Contrôler la suite complète et les régressions ciblées sur leurs SHA exacts, lire les logs, corriger tout échec puis relancer.
