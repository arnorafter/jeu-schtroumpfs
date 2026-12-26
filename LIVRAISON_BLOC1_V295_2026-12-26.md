# Livraison Bloc 1 — V295 — 26 décembre 2026

## Validation de la sauvegarde et du retour de mission des trois factions
Sur le HEAD `8a45c9336cac351095dfcd24e6dadb6a34bc60cb`, la suite complète GitHub Actions est verte : **288 tests réussis, 0 échec**.

Exécution : [GitHub Actions #51922124012](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51922124012) — conclusion `success`.

Le test transversal couvre, pour les factions bleue, noire et filles :
- intégrité des réservations de l'habitant et de l'animal avant sauvegarde ;
- sérialisation et rechargement d'une expédition en cours ;
- conservation de l'état de mission après rechargement ;
- retour de mission, libération de l'habitant et de l'animal, remise à disposition de l'animal ;
- soins de l'animal et reprise de la production du résident après son retour ;
- contrôle final de l'intégrité de la main-d'œuvre.

Un second contrat couvre la sauvegarde/relecture du monde partagé complet : relations entre les trois factions, projets communs, infrastructures, événements différés et second point de sauvegarde.

## Diagnostic et corrections des régressions
- Le premier test de sauvegarde du monde partagé utilisait un projet commun incomplet (participants, coût requis et statut absents). Le fixture a été remis au schéma d'intégrité déjà imposé par le moteur ; aucune validation du moteur n'a été affaiblie.
- Le test de reprise du travail après expédition mélangeait un résident blessé avec une attente de reprise immédiate du travail physique. Le scénario a été recentré sur le cycle réel de réservation/retour et la reprise de production d'un résident apte.
- Les contrôles précédents du plafond d'expédition, des identités et des affectations restent dans la suite complète ; aucun test n'a été retiré pour obtenir le résultat vert.

## Publication
- Dépôt public : `arnorafter/jeu-schtroumpfs`.
- Branche : `develop/bloc1-v136`.
- HEAD validé : `8a45c9336cac351095dfcd24e6dadb6a34bc60cb`.
- Render : déploiement `dep-dcnnmhdckfvc73948qj0`, état `LIVE`, commit identique au HEAD.
- Site : https://jeu-schtroumpfs.onrender.com/ ; tableau de bord : https://jeu-schtroumpfs.onrender.com/SUIVI/.

## Progression officielle
Le classeur de référence `Suivi_avancement_Projet_Schtroumpfs_maj69_2.xlsx` conserve le dernier relevé vérifié : 438 tâches, 340 terminées, 18 en cours, 80 à faire, 0 à valider, 0 bloquée ; avancement pondéré `79,68036529680366 %`. Aucun statut de tâche métier n'a été clôturé dans cette livraison : delta officiel `+0,00 point`.

Bloc 1 exclusivement. Bloc 2 reste fermé. Aucun coefficient économique validé modifié. Aucun frais engagé.

Limite : les tests automatisés sont verts ; aucun test manuel sur iPhone/Safari n'est revendiqué.