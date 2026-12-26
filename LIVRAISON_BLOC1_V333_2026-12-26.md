# Livraison V333 — décisions de patrouille sur les missions de sauvetage

Date : 26 décembre 2026  
Périmètre : Bloc 1 — Personnages et économie.

## Écart constaté

Le classeur Maj70 marque la tâche 438 « Développer les incidents de patrouille et les décisions pendant une expédition de sauvetage » comme terminée. Pourtant, sur la branche publiée `develop/bloc1-v136`, l'équipe arrivait chez le peuple détenteur puis restait bloquée sur « résolution en attente » : les trois décisions n'étaient pas raccordées dans le jeu.

Aucun statut du classeur n'a été changé. Le présent livrable corrige une partie de l'écart de code, sans prétendre terminer toute la résolution.

## Décisions tactiques raccordées

À l'arrivée de l'expédition, le statut devient `awaiting_patrol_decision`. Dans l'écran Relations, le joueur peut cliquer sur :

- **Se cacher** — enregistre le choix de camouflage.
- **Profiter d'une ouverture** — enregistre le choix d'approche opportuniste.
- **Battre en retraite** — abandonne la tentative et lance le retour au village.

Les deux premiers choix sont enregistrés avec leur identifiant, leur libellé et le mois de décision. La mission passe alors à `awaiting_resolution`. L'écran Relations et la carte affichent le choix effectué.

La retraite reprend la durée de trajet déjà prévue pour l'approche initiale (`mission.total`) et n'ajoute pas de nouveau coefficient. Au retour, les réservations des éclaireurs sont libérées. Le prisonnier reste détenu.

## Ce qui reste volontairement en attente

Les règles familiales indiquent que les chances doivent dépendre des compétences, de la préparation, des animaux, de la fatigue, du risque et de la sécurité réelle adverse. Les recherches dans les versions Maj70 et Maj72 retrouvées n'ont pas fourni de formule numérique complète ni de coefficients validés pour le calcul final.

En conséquence, « Se cacher » et « Profiter d'une ouverture » ne libèrent pas le captif automatiquement et ne déclenchent pas de résultat aléatoire inventé. Le résolveur final doit encore déterminer réussite, réussite partielle, retard ou échec gradué, puis gérer le retour du prisonnier et l'historisation. Il faudra également raccorder le même résolveur aux décisions autonomes des IA.

## Tests et validation

Les tests couvrent :
1. l'apparition des trois choix après l'arrivée ;
2. l'enregistrement du camouflage et de l'ouverture ;
3. le rejet des choix invalides ou répétés ;
4. la retraite et la libération des éclaireurs au retour ;
5. l'affichage du statut sur la carte ;
6. la conservation du choix après sauvegarde et rechargement.

Suite complète GitHub Actions : [run #51988476403](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51988476403).

Commit testé : `024268a236578876db8d5612864f7c7e598cc55a`.

Résultat : **366 tests exécutés, 366 réussis, 0 échec, 0 ignoré**.

## Fichiers modifiés

- `engine.js` — validation et enregistrement des choix tactiques de patrouille.
- `index.html` — commandes Diplomatie, états de mission et libellés sur la carte, retraite et libération des éclaireurs.
- `prisoner_rescue_patrol_decisions.test.js` — tests des transitions et de la persistance.
- `prisoner_rescue_ui_contract.test.js` — tests des boutons, de la carte, du cycle mensuel et de la retraite.
- `SUIVI/AVANCEMENT_HORAIRE.md` — suivi append-only.

## Suivi et gouvernance

- La tâche 438 est signalée comme incohérente entre le classeur et le code ; elle n'est pas re-déclarée terminée.
- Aucun pourcentage officiel n'est modifié et aucun fichier XLSX n'est écrasé.
- Bloc 1 uniquement ; Bloc 2 fermé.
- Aucun coût économique validé modifié.
- Aucune dépense ni activation de facturation.
- Aucun déploiement Render LIVE ni test physique iPhone/Safari revendiqué.

## Prochaine étape

Retrouver la formule probabiliste validée du sauvetage dans les archives du projet ou formaliser explicitement les coefficients avant de coder le résultat final. Réutiliser ensuite exactement le même résolveur pour les civilisations IA.
