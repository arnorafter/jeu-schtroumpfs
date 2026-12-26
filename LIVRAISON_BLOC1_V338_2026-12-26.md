# Livraison Bloc 1 — V338 — résistance des sauvetages IA aux pénuries et aux blessures

Date : 26 décembre 2026  
Branche : `develop/bloc1-v136`  
Commit de code testé : `6485df1c8c3f20c50aa6ad7d48ab86dcba7b244f`

## Travail réalisé

Ajout de `ai_rescue_economy_stress.test.js`. Cette livraison renforce la couverture des missions de sauvetage autonomes sans modifier le moteur, les règles de production ou les coefficients de réussite.

Les cinq scénarios couvrent :

1. Refus de lancer un sauvetage quand la nourriture disponible est inférieure aux provisions requises ; aucune ressource ni réservation n'est modifiée.
2. Refus lorsque le village est à sa capacité maximale de logement ; les éclaireurs restent disponibles et les provisions sont conservées.
3. Refus lorsque les seuls éclaireurs sont blessés ou épuisés.
4. Retour d'une équipe déjà partie alors que la nourriture est épuisée, que les éclaireurs sont blessés/épuisés et que le logement est complet : l'équipe est libérée, le captif reste détenu, puis il est accueilli lorsqu'une place se libère.
5. Répétition des refus sur 24 graines déterministes, avec contrôle de l'absence de mutation du village et de la détention.

## Validation

GitHub Actions : [run #51999343796](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51999343796)

- Node.js 22.
- **399 tests réussis, 0 échec, 0 ignoré.**
- Les cinq nouveaux scénarios sont inclus dans la suite complète.
- Journal conservé dans l'artefact `bloc1-full-test-log`.

## Conclusion et limites

Aucun défaut moteur n'a été révélé par ces scénarios. Il n'y a donc pas eu de modification du code de production, des coefficients provisoires de sauvetage ou des règles économiques validées.

Aucun pourcentage global ni statut du classeur n'est modifié : cette livraison ajoute une couverture de tests, mais ne clôture pas à elle seule une tâche métier. Bloc 1 reste le seul périmètre de travail ; Bloc 2 reste fermé. Aucune dépense ni activation de facturation.

## Suite

Poursuivre les tests des missions longues en examinant les effets économiques et sanitaires pendant l'absence des éclaireurs, puis les sauvegardes/reprises dans les états « en route », « retour » et « attente de logement ».
