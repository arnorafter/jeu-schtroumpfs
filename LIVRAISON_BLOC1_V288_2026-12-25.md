# Livraison Bloc 1 — V288 — 25 décembre 2026, 07 h 37 (Europe/Paris)

## Correctif livré
- Les transitions de mission d'un animal refusent désormais une identité absente ou vide.
- Une réservation sans identifiant stable renvoie `invalid_identity` sans modifier l'animal ni la mission.
- Une libération sans identifiant stable est refusée sans mutation.
- Les identifiants historiques numériques et les identifiants `animalId` restent pris en charge.

## Preuves et validation
- Commit moteur : `19760ae21981dbc9e89cfbbef5d532af874fb139`.
- Commit du contrat de test : `9d914b22341783e292ac659a89be81bd08864015`.
- Test ajouté : identité absente/vide, réservation et libération sans effet de bord.
- GitHub Actions : workflows `51740998201` et `51740998180` terminés en échec avant toute étape exploitable ; aucun test PASS revendiqué.
- Render : déploiement du nouveau commit à vérifier après publication du tableau de bord. Aucun statut LIVE revendiqué à ce stade.

## Progression
- Delta officiel : **+0 point**.
- Aucune tâche du classeur clôturée : la correction et le test ajouté ne constituent pas une validation complète.
- Référence du classeur conservée ; aucune donnée historique ni aucun coefficient modifié.
- Bloc 1 uniquement ; Bloc 2 fermé.

## Suite
Poursuivre la vérification des réservations et retours de mission à travers les sauvegardes joueur/IA, puis obtenir une exécution réelle des contrats de régression.
