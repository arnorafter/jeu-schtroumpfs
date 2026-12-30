# Livraison Bloc 1 — V475 — 30 décembre 2026

## Objet
Contrat de non-régression pour l'annulation d'un sauvetage IA après sauvegarde et rechargement.

## Modification
Fichier modifié : `ai_prisoner_rescue.test.js`.

Le nouveau scénario :
1. lance un sauvetage IA ;
2. sérialise puis recharge l'état ;
3. simule une réservation d'équipier reprise par une mission étrangère ;
4. crée une réservation orpheline hors équipe, encore liée à la mission de sauvetage ;
5. fait traiter l'annulation par le moteur.

Les assertions vérifient que seule la réservation de la mission annulée est supprimée : réservation étrangère préservée, équipier encore réservé libéré, réservation orpheline libérée, mission retirée, prisonnier toujours détenu, provisions inchangées et aucune relance de mission dans le même tick.

## Validation
- Commit testé exact : `1b3151026149be232df98222852318a6125162bb`.
- GitHub Actions : [run #52802247207](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52802247207).
- Workflow : Bloc 1 — régressions affectations et repos.
- Job `legacy-rest-regressions` : SUCCESS.
- Résultat TAP : **395 tests, 395 passés, 0 échec, 0 annulé, 0 ignoré**.
- Checkout exact du commit confirmé ; Node.js configuré et étape de tests terminée avec succès.
- Journaux consultés ; le nouveau test fait partie du lot de 395 tests.

## Portée
Aucun code moteur, coût, provision, récompense, coefficient ou paramètre économique modifié. Bloc 1 uniquement ; Bloc 2 non commencé. Pourcentage officiel inchangé : un test de robustesse ne clôt pas une tâche métier du classeur.

## Suite
Vérifier les autres transitions de sauvetage après rechargement (retour, attente de logement et reprise au tick suivant), en conservant les réservations étrangères et les règles économiques validées.

Aucune dépense, activation de facturation ou modification des paramètres de paiement.
