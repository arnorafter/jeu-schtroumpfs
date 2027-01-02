# Étape suivante — crises simultanées dans la boucle mensuelle

Date : 2 janvier 2027  
Branche : `develop/bloc1-v136`  
Référence backlog : classeur `Suivi_avancement_Projet_Schtroumpfs_maj69_2.xlsx`, ligne 302 — « Tester les événements de crise simultanés (tempête, blessure, arrivée, mission) ».

## Travail engagé
Ajout de `bloc1_simultaneous_crisis_integration.test.js`. Le contrat combine, dans un même scénario, la boucle économique mensuelle, un habitant en mission, une blessure, une tempête, une arrivée conditionnée par le logement et quatre événements mis en file. Il contrôle l'absence de double affectation, les bornes de fatigue, la préservation du membre en mission et l'ordre de résolution des événements.

## Validation
Commit : `cc8ce318d7b1f75926e989f991905997ec4fd032`.  
Suite complète GitHub Actions #53287473363 déclenchée ; résultat à confirmer avant clôture. Aucune règle ni aucun coefficient n'a été modifié.

## Rappel de périmètre
Les audits des dossiers 12 à 15 créés précédemment ne remplacent pas les tâches encore ouvertes du classeur. La clôture officielle dépend du traitement du backlog réel et de validations sur les commits exacts.
