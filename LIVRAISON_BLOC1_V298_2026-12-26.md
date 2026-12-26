# Livraison Bloc 1 — V298 — 26 décembre 2026

## Simulation décennale et persistance après rechargement

Ajout d'un second scénario au fichier `ten_year_diplomacy_world_simulation.test.js`. Le test reprend le scénario déterministe de diplomatie sur dix ans et ajoute un aller-retour sauvegarde/rechargement à la fin de chacune des dix années.

Le scénario vérifie sur 120 mois :
- économie mensuelle des trois villages ;
- résolution météo et progression des missions animales ;
- diplomatie autonome entre les trois factions ;
- sauvegarde et rechargement annuel du monde partagé ;
- présence des trois factions après chaque restauration ;
- intégrité de la main-d'œuvre, bornes de santé/fatigue et stocks non négatifs ;
- conservation des contacts bilatéraux et cohérence des traités/relations ;
- poursuite d'actions diplomatiques après les restaurations.

## Commit et publication

- Test : [54dfffb1](https://github.com/arnorafter/jeu-schtroumpfs/commit/54dfffb1a528a4b36801e972d22bf8e92e623aff).
- Render : déploiement `dep-dcnnrqa9lscs73c0ehf0`, statut **LIVE**, commit exact `54dfffb1`.
- Jeu : https://jeu-schtroumpfs.onrender.com/
- Tableau de bord : https://jeu-schtroumpfs.onrender.com/SUIVI/

## Validation

- Dernière suite complète certifiée avant V298 : **290 tests PASS, 0 échec**, run [#51922773127](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51922773127), sur le commit V297.
- Pour le commit V298, aucun run GitHub Actions ni statut de contrôle n'est encore retourné au moment de ce relevé. Le nouveau test est donc en attente de validation ; aucun PASS n'est revendiqué.

## Avancement officiel et périmètre

Classeur `Suivi_avancement_Projet_Schtroumpfs_maj69_2.xlsx` : 438 tâches, 340 terminées, 18 en cours, 80 à faire ; avancement pondéré `79,68036529680366 %`. Aucun statut métier clôturé : delta officiel `+0,00 point`.

Aucune règle économique ni aucun coefficient validé modifié. Bloc 1 uniquement ; Bloc 2 fermé. Aucun coût ni activation de facturation. Aucun test manuel sur iPhone/Safari revendiqué.
