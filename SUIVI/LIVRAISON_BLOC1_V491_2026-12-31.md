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

## CI — validation finale

- Premier run complet #52924879440 sur SHA `507dc7623bf29970dd33991da72944de0fe95c0d` : FAILURE, 641/642 PASS. Les tests moteur V491 étaient réussis ; l'unique échec venait d'un échappement incorrect dans le test statique du handler joueur.
- Correction du test dans le commit `fa33a106317e19aeca31986a7985b701b1b880d6`.
- Suite complète finale #52924953908 : **SUCCESS**, job #163853724409, SHA exact `fa33a106317e19aeca31986a7985b701b1b880d6`, branche `develop/bloc1-v136`. Log consulté : **642 tests, 642 passés, 0 échec, 0 annulé, 0 ignoré**. Checkout exact et Node.js 22 confirmés.
- Régressions sur SHA moteur `d233b2a7811c39831dfcbb85fa996bfcde5df8e5` : #52924860037 provisions animaux 53/53 PASS ; #52924860109 identité mensuelle 85/85 PASS ; #52924859994 recherche active 26/26 PASS ; #52924860004 affectations/repos 411/411 PASS ; #52924860055 identité animale 26/26 PASS. Tous SUCCESS, SHA exact confirmé.
- Régressions sur SHA interface `678f9f5e3c9506e3599d3f75f5de373e540c14b5` : #52924868266 affectations/repos 411/411 PASS ; #52924868295 suite complète 639/639 PASS ; #52924868250 provisions animaux 53/53 PASS ; #52924868232 recherche active 26/26 PASS. Tous SUCCESS, SHA exact confirmé.

La correction V491 est validée. Les registres animaux absents ou malformés ne font plus planter les helpers ni la validation de retour des expéditions joueur/IA. Une mission incohérente est annulée sans récompense ; la donnée persistée invalide n'est pas réécrite silencieusement.

## Périmètre et progression
Delta officiel : +0. Aucun pourcentage augmenté. Bloc 1 uniquement ; Bloc 2 non commencé. Aucune règle économique, aucun tarif et aucun coefficient n'ont été modifiés. Aucune dépense, facturation ou modification des paramètres de paiement.

## Prochaine action
Contrôler la suite complète et les régressions ciblées sur leurs SHA exacts, lire les logs, corriger tout échec puis relancer.
