# V517 — contrat de disponibilité au retour d'une mission animale legacy

Date : 2 janvier 2027 — 00h28 (Europe/Paris)  
Branche : `develop/bloc1-v136`  
Périmètre : Bloc 1 — Personnages et économie uniquement.

## État initial

- HEAD initial : `82bd28243520f16ace82c751fad2fc211758f861`.
- Référentiel Bloc 1, rapport V516, journal horaire, moteur et tests animaux relus.
- `SUIVI/CONTINUITE.md` absent du dépôt.

## Travail effectué

Ajout dans `animal_mission_lifecycle.test.js` d'un test de non-régression sur `releaseMissionAnimal()` pour une ancienne sauvegarde où le pointeur `mission.animalId` est absent mais où le compagnon référence encore la mission.

Le test contrôle :
- libération de la réservation legacy ;
- fatigue de retour (+12) ;
- recalcul de disponibilité à partir de santé, confiance et fatigue ;
- absence d'incohérence de réservation après libération.

Le moteur implémente déjà ce comportement ; aucun changement moteur n'a été nécessaire. Le travail V517 ajoute une couverture explicite du chemin de récupération legacy.

## Commit et fichier

- Commit : `0bd14c7f8d1982135232c2912cd0fbdd1b8ded68`.
- Fichier modifié : `animal_mission_lifecycle.test.js`.

## Validation GitHub Actions

Quatre workflows ont été déclenchés sur le SHA exact V517 :
- provisions animales #53216410339 ;
- suite complète #53216410309 ;
- régressions affectations/repos #53216410354 ;
- identité mensuelle #53216410367.

Au moment de la publication initiale, les quatre exécutions étaient encore en cours. Leur conclusion finale et leurs journaux restent à vérifier. Aucun PASS n'est revendiqué à ce stade.

## Avancement

Delta métier : +0. Score inchangé à **82,02 %** (72 terminées, 2 en cours, 15 à faire sur 89). Le test de non-régression ne clôture pas une tâche métier.

Bloc 1 uniquement ; Bloc 2 non commencé.

## Suite

Poursuivre la réconciliation économique des provisions d'expédition au départ, à la prolongation, au cycle mensuel et au retour. Identifier les deux tâches métier ouvertes dans le classeur source avant tout changement de statut.

Aucune dépense, activation de facturation ou modification des paramètres de paiement.


## Vérification CI complémentaire — 2 janvier 2027, 00h30

Sur le SHA exact `0bd14c7f8d1982135232c2912cd0fbdd1b8ded68` :
- Provisions animales #53216410339 : **SUCCESS**, 63 tests, 63 réussis, 0 échec. Le journal du job a été lu ; le test V517 est inclus dans la suite et les étapes checkout/Node/test sont réussies.
- Identité mensuelle #53216410367 : **SUCCESS**.
- Suite complète #53216410309 : encore `in_progress`.
- Régressions affectations/repos #53216410354 : encore `in_progress`.

Aucun succès final n'est revendiqué pour les deux derniers workflows tant qu'ils ne sont pas terminés. Le commit documentaire ne modifie pas le SHA applicatif testé.


## Validation CI finale — 2 janvier 2027, 01h21

Sur le SHA exact V517 `0bd14c7f8d1982135232c2912cd0fbdd1b8ded68`, les quatre workflows sont maintenant terminés **SUCCESS** :
- Suite complète #53216410309 : SUCCESS ; checkout exact et exécution de tous les fichiers de test terminés. Journal de job consulté ; artefact du journal complet #18431734107 archivé.
- Régressions affectations/repos #53216410354 : SUCCESS, **425 tests réussis, 0 échec, 0 ignoré** ; journal consulté.
- Provisions animales #53216410339 : SUCCESS, 63 tests réussis, 0 échec (journal lu dans le relevé précédent).
- Identité mensuelle #53216410367 : SUCCESS.

Les quatre métadonnées de runs confirment le même `head_sha` V517. Le HEAD de branche a ensuite avancé au commit documentaire `82897e2222193bcc8447d5bf0b96a58c878d2f0c`, parent direct de V517 ; aucun changement applicatif n'a été introduit par ce commit documentaire.

Avancement métier inchangé : 82,02 % (72 terminées, 2 en cours, 15 à faire sur 89), delta +0. Aucun statut métier n'est clôturé par cette validation de test.
