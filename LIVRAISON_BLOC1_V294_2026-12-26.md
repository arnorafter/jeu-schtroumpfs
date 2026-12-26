# Livraison Bloc 1 — V294 — 26 décembre 2026

## Résultat de la campagne de tests
La suite complète Node.js a été exécutée sur GitHub Actions, sur le commit `97b558aade323ddc95c8504bee8da5697cfe4f63` : **286 tests réussis, 0 échec**, répartis dans 76 fichiers `.test.js`.

Exécution principale : [GitHub Actions #51920783137](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51920783137) — conclusion `success`.

Contrôles ciblés sur le même commit :
- Régressions Bloc 1 affectations/repos : [#51920783140](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51920783140) — 231/231 PASS.
- Cycle missions animales et lancement joueur : [#51920783150](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51920783150) — 36/36 PASS.
- Recherche active et simulation longue : [#51920783170](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51920783170) — 25/25 PASS.

## Corrections appliquées
- Ajout d'une workflow complète qui exécute automatiquement les 76 fichiers de tests du dépôt avec Node 22 et conserve le journal complet en artefact GitHub Actions.
- Ajout au moteur de `suggestFoodReassignments`, conseil non mutatif pour les habitants au repos effectif, y compris les anciens métiers inconnus sans réécriture de la sauvegarde.
- Ajout de `reserveMissionTeam` : vérification atomique de l'équipe, des identités, des disponibilités et du plafond commun de 60 % avant toute réservation.
- Branchement de la limite de mission sur le lancement d'expédition joueur ; message explicite quand aucun éclaireur ne peut être mobilisé.
- Messages de sauvegarde/rechargement spécifiques aux incohérences de réservations, sans écraser une sauvegarde antérieure.
- Invalidation du cache du service worker (version v64) pour forcer le chargement du moteur et de l'interface corrigés.
- Adaptateurs UI pour interpréter les anciens métiers via le moteur commun et indication lisible « Ancien poste inconnu — repos effectif ».
- Correction des tests d'intégration pour qu'ils suivent les limites réelles des fonctions de l'interface et la version de cache publiée.

## Publication et visibilité
- Dépôt `arnorafter/jeu-schtroumpfs` : visibilité GitHub contrôlée `public`, déjà effective.
- Branche : `develop/bloc1-v136`.
- Commit testé et publié : `97b558aade323ddc95c8504bee8da5697cfe4f63`.
- Render : déploiement `dep-dcnngjq9lscs73c03q5g`, état `LIVE`, commit identique au HEAD testé.
- Site : https://jeu-schtroumpfs.onrender.com/ — tableau de bord : https://jeu-schtroumpfs.onrender.com/SUIVI/.

## Progression officielle
Classeur de référence `Suivi_avancement_Projet_Schtroumpfs_maj69_2.xlsx` : 438 tâches, 340 terminées, 18 en cours, 80 à faire, 0 à valider, 0 bloquée ; avancement pondéré **79,68036529680366 %**. Aucune tâche du classeur n'a été clôturée pendant cette campagne ; delta officiel **+0,00 point**.

Aucun coefficient ou paramètre économique validé modifié. Bloc 1 exclusivement ; Bloc 2 reste fermé. Aucun frais ni activation de facturation.

## Limite de validation
La suite automatisée complète est verte. Elle ne constitue pas un test manuel sur iPhone/Safari ni une preuve de parcours graphique réel dans un navigateur utilisateur ; ces contrôles ne sont pas revendiqués.