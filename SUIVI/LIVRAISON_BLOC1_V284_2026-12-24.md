# V284 — refus de libération animale sur identité ambiguë

Date : 24 décembre 2026

## Défaut corrigé
La réservation d'un animal refusait déjà les identifiants dupliqués, et le soin mensuel plaçait ces fiches en quarantaine. En revanche, `releaseAnimalFromMission()` utilisait encore `find()` : avec deux fiches portant le même identifiant, elle pouvait libérer arbitrairement la première, effacer la réservation de mission et modifier sa fatigue/disponibilité alors que l'identité était ambiguë.

## Correctif moteur
- Recherche de toutes les fiches correspondant à l'identifiant.
- Refus sans mutation si zéro ou plusieurs correspondances, ou si la fiche unique est déjà marquée `identityConflict`.
- Conservation du comportement historique pour un animal unique : désaffectation, +12 fatigue plafonnée, recalcul de disponibilité et suppression du lien animal dans la mission correspondante.

## Tests et CI
- Nouveau contrat `animal_mission_release_duplicate_identity_contract.test.js` : doublons refusés sans mutation ; libération unique vérifie le lien mission et la fatigue.
- Ajout du contrat au workflow `.github/workflows/bloc1-regressions.yml`.
- Correction d'un séparateur littéral `\\n` accidentel dans la liste des chemins du workflow, qui empêchait de déclarer correctement deux chemins distincts.

## Commits
- Moteur : `46808a36b3710f4802d2ff42b82aae5128c078ca`
- Test : `abf6f8d26ef2367c909764524e3ec1547b1d5811`
- Workflow : `96f71e66559965bce29ac2bf693498ac7a8d2ee4`
- Réparation du séparateur CI : `904487efe4adf51a449406a599fea4baf1cee979`

## Validation et périmètre
Les fichiers ont été relus après écriture et le correctif est présent sur `develop/bloc1-v136`. L'exécution du test n'est pas déclarée PASS tant qu'un runner n'a pas réellement exécuté le job. Aucun coefficient ni règle économique gelée n'a été modifié. Progression officielle : **+0 point**, aucune tâche du classeur clôturée. Bloc 2 fermé.
