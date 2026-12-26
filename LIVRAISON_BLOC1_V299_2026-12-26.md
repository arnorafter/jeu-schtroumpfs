# Livraison Bloc 1 — V299 — 26 décembre 2026

## Continuité exacte du monde partagé après sauvegarde/rechargement

Ajout d'un contrat dans `ten_year_diplomacy_world_simulation.test.js`. Le test construit un monde déterministe avec les trois factions, ouvre les contacts bilatéraux, ajoute un historique diplomatique, des traités actifs, un projet commun en cours et une infrastructure.

Il compare ensuite :
1. le monde juste avant sauvegarde ;
2. le monde après `serializeSaveState()` puis `parseSaveState()` ;
3. le comportement du tour diplomatique suivant dans la simulation rechargée et dans une simulation continue de référence, avec la même graine aléatoire.

Les contrôles couvrent les découvertes, observations, contacts, historiques, traités, projets, infrastructures, les deux villages IA, les habitants du village joueur et l'identité des actions diplomatiques du tour suivant.

## Correction du contrat de test

Le premier passage CI a échoué sur une comparaison trop stricte : le parseur applique normalement deux migrations additives (initialisation de l'état des bâtiments existants et création du registre de recherche vide). Le contrat de référence a été normalisé avec ces migrations attendues. Le moteur, les règles de jeu et les paramètres économiques n'ont pas été modifiés. Le premier échec est conservé dans l'historique CI ; la validation finale porte sur le commit corrigé ci-dessous.

## Commit et validation

- Commit final : [e058803f](https://github.com/arnorafter/jeu-schtroumpfs/commit/e058803f5c02fed8527eb8be292f824cbf5e37d1).
- Suite complète du dépôt : [GitHub Actions #51924992400](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51924992400) — **292 tests PASS, 0 échec**.
- Régressions ciblées Bloc 1 : [GitHub Actions #51924992388](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51924992388) — **SUCCESS**.
- Render : déploiement `dep-dcno3c942hec73cdur4g`, statut **LIVE**, commit exact `e058803f`.
- Jeu : https://jeu-schtroumpfs.onrender.com/
- Tableau de bord : https://jeu-schtroumpfs.onrender.com/SUIVI/

## Avancement officiel et périmètre

Classeur `Suivi_avancement_Projet_Schtroumpfs_maj69_2.xlsx` : 438 tâches, 340 terminées, 18 en cours, 80 à faire ; avancement pondéré `79,68036529680366 %`. Aucun statut métier clôturé : delta officiel `+0,00 point`.

Bloc 1 uniquement ; Bloc 2 fermé. Aucune règle économique ni aucun coefficient validé modifié. Aucun coût ni activation de facturation. Aucun test manuel sur iPhone/Safari revendiqué.

## Continuité des branches

Le code source utilisé et publié est sur `develop/bloc1-v136`. La branche par défaut `main` reste en retard (tableau de bord V152 du 20/12/2026) et ne contient pas les deux fichiers de continuité demandés dans les relevés antérieurs. Aucun merge vers `main` n'est effectué sans décision explicite.
