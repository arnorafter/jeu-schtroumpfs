# Livraison Bloc 1 — V474 — réservations orphelines des sauvetages IA

Date : 30 décembre 2026  
Branche : `develop/bloc1-v136`

## Objectif

Poursuivre l'audit du cycle de sauvetage et garantir qu'une annulation ne laisse pas un habitant réservé à une mission qui n'existe plus.

## Défaut reproduit

Lorsqu'une équipe de sauvetage IA perd une réservation (par exemple, un membre de l'équipe est désormais affecté à une autre mission), `advanceAIRescueMission` annule le sauvetage. L'ancien nettoyage ne parcourait que les index présents dans `mission.team`. Un habitant hors équipe conservant `missionId === mission.id` restait donc bloqué.

Le test `AI rescue cancellation also releases orphan reservations outside its declared team` ajoute précisément ce cas : un membre avec réservation étrangère, un équipier encore réservé, un habitant hors équipe avec réservation orpheline et un prisonnier qui doit rester détenu.

Le test rouge a reproduit le défaut sur le commit `f980d95363e897d56ba4818e0b7a4be0b7273510` :
- régressions Bloc 1 #52798509392 : 393/394, échec sur la réservation orpheline ;
- suite complète #52798509409 : 618/619, même échec.
Les journaux montrent que la valeur réelle de `missionId` restait `rescue-3-1` au lieu d'être supprimée.

## Correction

Dans `advanceAIRescueMission`, `freeTeam` parcourt désormais les habitants du village et ne supprime que les `missionId` correspondant exactement à l'identifiant de la mission annulée ou terminée. Les réservations étrangères sont conservées.

Le garde-fou complémentaire de `advanceAIMissions` évite également de relancer une nouvelle expédition ou un nouveau sauvetage pendant le même tick qu'une annulation. La planification normale reprend au tick suivant. Ce garde-fou a été ajouté après que la première campagne sur le commit intermédiaire `d6a69a7cf75530a046e9791a27405abcbc208a6f` a révélé cette interaction dans le scénario de régression.

## Fichiers et commits

- `ai_prisoner_rescue.test.js` — ajout du contrat de non-régression, commit `f980d95363e897d56ba4818e0b7a4be0b7273510`, blob final `36c56f1773db618be9353821d04c649bd19e4c4c`.
- `engine.js` — nettoyage sélectif des réservations de sauvetage, commit `69aba3ef2fa0642f209f12d29fd4e772dd5a35ae`, intégré dans la validation finale.
- `engine.js` — garde-fou de non-replanification dans le tick d'annulation, commit `30c0ec08323e0bc9aae0a6121c304efcf4d76a68`.
- Blob moteur vérifié sur la branche après intégration : `7c9a54c4af71f46ca1b0bb32ae973cf8aa96a7f9`.

## Validation finale — SHA exact

Six workflows GitHub Actions ont terminé SUCCESS sur le commit exact `30c0ec08323e0bc9aae0a6121c304efcf4d76a68`. Les métadonnées et les journaux de chaque job confirment ce SHA.

| Workflow | Run | Résultat |
|---|---:|---:|
| Suite complète du dépôt | #52798759553 | 620/620 |
| Régressions Bloc 1 | #52798759717 | 394/394 |
| Identité animale | #52798759609 | 26/26 |
| Identité mensuelle | #52798759539 | 85/85 |
| Provisions animaux en expédition | #52798759614 | 53/53 |
| Recherche active | #52798759611 | 26/26 |

Zéro échec sur les six jobs. Les deux journaux principaux confirment explicitement le checkout du SHA final et la présence du nouveau test.

## Périmètre et progression

- Aucun changement des coûts, provisions, récompenses, coefficients ou règles économiques.
- Les réservations d'une autre mission restent intactes.
- Le prisonnier n'est ni libéré ni transféré par une annulation d'équipe invalide.
- Pourcentage officiel inchangé : cette correction technique ne clôt pas une tâche métier du classeur.
- Bloc 1 reste ouvert. Bloc 2 non commencé.
- Aucune dépense, activation de facturation ou modification des paramètres de paiement.

## Suite

Poursuivre l'audit des cycles de sauvetage après sauvegarde/rechargement : annulation, retraite, retour, attente de logement et cohérence des réservations entre les trois factions.