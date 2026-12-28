# Livraison Bloc 1 — V405 : sécuriser les provisions d'un animal en expédition

Date : 28 décembre 2026  
Branche : `develop/bloc1-v136`

## Travail livré

`engine.js` — `chargeExpeditionAnimalExtension()` :
- remplace la sélection du premier résultat par une recherche de toutes les correspondances canoniques et historiques ;
- refuse les identités ambiguës (`duplicate_identity`) ;
- refuse un compagnon déjà marqué en conflit d'identité ;
- ne prélève aucune nourriture avant validation de l'identité ;
- conserve la facturation normale lorsque l'identifiant historique est unique.

Nouveau test `animal_mission_provision_identity_guard.test.js` :
- collision entre identifiant canonique et alias historique : refus sans mutation ;
- animal mis en quarantaine : refus sans mutation ;
- animal unique identifié par ancien alias : coût appliqué selon le coefficient d'espèce existant.

## Historique des tests

- CI ciblées sur le commit moteur `29f13b664bc654233bf173219c2920f41ea48352` : full-suite #52311313626 SUCCESS ; affectations/repos #52311313437 SUCCESS ; identité animale #52311313436 SUCCESS ; recherche active #52311313397 SUCCESS ; provisions expédition #52311313714 SUCCESS ; identité mensuelle #52311313388 SUCCESS.
- Première full-suite du test ajouté : #52311334400, SHA `3cc16f9b27ad9e10e83d81eb9d8e68f598a39199`, FAILURE 491/492. Le journal a isolé une attente de test erronée : coût du hibou attendu à 0,8 au lieu du coût réel existant de 0,5. Les 491 autres tests ont réussi.
- Attente corrigée dans le test ; commit `827f857018fc6887e1c1a4f2bccacdd76c1e7b70`.
- Relance full-suite #52311458451 sur le SHA exact `827f857018fc6887e1c1a4f2bccacdd76c1e7b70` : **SUCCESS — 492/492**, 121 fichiers de tests, 0 échec, 0 annulation, 0 ignoré. Le journal confirme le checkout du SHA exact, Node.js 22, l'exécution complète et le résumé TAP. Les étapes du job sont toutes terminées avec succès.

## Fichiers modifiés

- `engine.js`
- `animal_mission_provision_identity_guard.test.js` (nouveau)
- `SUIVI/AVANCEMENT_HORAIRE.md`
- `SUIVI/LIVRAISON_BLOC1_V405_2026-12-28.md`

## Périmètre et progression

Bloc 1 — Personnages et économie exclusivement. Bloc 2 non commencé. Les coefficients économiques existants sont conservés. Le pourcentage officiel reste inchangé tant que la tâche et la suite complète ne sont pas validées. Aucune dépense, facturation ou configuration de paiement modifiée.

## Prochaine action

Consulter la conclusion et le journal TAP du workflow complet #52311458451 sur le SHA exact `827f857018fc6887e1c1a4f2bccacdd76c1e7b70`. Corriger et relancer si nécessaire, puis poursuivre les vérifications du cycle économique mensuel et des coûts des animaux.
