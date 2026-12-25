# Livraison Bloc 1 — V289 — 25 décembre 2026

## Correctif moteur
Le filtre de réservation exige désormais que chaque fiche candidate possède un identifiant non nul et non vide avant comparaison. Une chaîne d'entrée égale à "undefined" ne peut plus sélectionner une fiche dont l'identité est absente.

## Couverture ajoutée
Le contrat animal_mission_duplicate_identity_contract.test.js vérifie qu'une tentative avec l'identifiant littéral "undefined" ne réserve pas une fiche anonyme et ne modifie ni l'animal ni la mission.

## Commits
- Moteur : https://github.com/arnorafter/jeu-schtroumpfs/commit/cfe0e957eed021d94deefe74e180594478a9bd37
- Test : https://github.com/arnorafter/jeu-schtroumpfs/commit/8a32b966859eed02bd37197b04b21cbd41ae56cc

## Validation
Les workflows déclenchés sur le commit de test sont terminés en échec. Les jobs retournent steps:null et aucun journal exploitable ; aucun test n'est déclaré PASS et aucune assertion fautive n'est attribuée. Aucune activation de facturation ni dépense n'a été effectuée.

## Référence de progression
Le classeur Suivi_avancement_Projet_Schtroumpfs_maj69_2.xlsx indique 438 tâches : 340 terminées, 18 en cours, 80 à faire, 0 à valider et 0 bloquée ; avancement global pondéré affiché : 79,68036529680366 %. Aucun statut de tâche n'a été modifié dans ce cycle ; delta officiel +0 point.

## Périmètre
Bloc 1 exclusivement. Bloc 2 reste fermé. Aucun coefficient ni règle économique validée n'a été modifié.
