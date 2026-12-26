# Livraison Bloc 1 — V337 — Sauvetages autonomes IA et sécurisation du retour

Date : 26 décembre 2026

## Travail effectué

- Ajout de trois tests d'intégration pour les sauvetages autonomes des peuples contrôlés par l'ordinateur : lancement lorsqu'un habitant leur appartenant est détenu ailleurs, utilisation du résolveur commun et retour effectif du captif avec conservation de sa santé et de sa fatigue.
- Ajout d'un scénario de retour avec logement temporairement saturé. Il vérifie que les éclaireurs sont libérés dès leur retour au village, même si l'accueil du captif doit attendre une place disponible.
- Correction du moteur : les éclaireurs IA sont libérés avant la tentative d'accueil du captif au retour. Le manque de logement ne les immobilise donc plus inutilement.
- Ajout d'un délai d'un mois avant qu'une nouvelle expédition soit relancée après un sauvetage terminé ou abandonné.
- Correction d'une faille de cohérence : un sauvetage ne peut plus être résolu contre une autre faction simplement parce qu'elle détient un prisonnier portant le même identifiant.

## Tests

La suite complète a été exécutée sur le commit exact testé avec Node.js 22.

- GitHub Actions : [run #51997013466](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51997013466)
- Résultat : **393 tests réussis, 0 échec, 0 ignoré**.
- Le run précédent #51996895451 a révélé le défaut de contrôle de faction ; le correctif a été ajouté avant la validation réussie.

## Limites et décisions conservées

- Les coefficients de réussite du sauvetage restent ceux du prototype et demeurent explicitement non validés. Aucun coefficient ni pourcentage n'a été modifié.
- Le fonctionnement IA est vérifié avec le même résolveur que celui du joueur.
- Le suivi métier et le pourcentage global ne sont pas modifiés.
- Bloc 1 uniquement ; Bloc 2 reste fermé. Aucun coût, paiement ou abonnement n'a été activé.
## Complément V337 — campagne multi-graines des trois factions

- Ajout du fichier `ai_rescue_multi_seed.test.js` : 12 graines déterministes, trois factions IA et un cycle de détention croisée.
- Vérifications : restitution de chaque captif dans son village, conservation santé/fatigue, absence de doublon d'identité, suppression de la détention et libération des éclaireurs.
- Première exécution : 393/394 ; l'unique échec venait d'un scénario de test qui n'avait pas retiré les captifs des populations avant leur mise en détention. Le jeu de données a été corrigé.
- Validation finale : [GitHub Actions #51997284469](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51997284469), commit exact `7ab748f15096f03a0b3add6326ac236b86aa437e` — **394 réussis, 0 échec, 0 ignoré**.
- Les coefficients de réussite restent provisoires et non validés. Aucun pourcentage global modifié. Bloc 1 uniquement, Bloc 2 fermé.
