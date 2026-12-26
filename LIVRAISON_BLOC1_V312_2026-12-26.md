# Livraison V312 — cycle de construction multi-factions · 26 décembre 2026

Périmètre strict : Bloc 1 — Personnages et économie. Bloc 2 reste fermé.

## Travail livré

Nouveau test `three_faction_building_monthly_lifecycle.test.js` : simulation sur six mois pour les trois factions (bleue, noire, filles), avec cycle atelier puis maison, disponibilité des bâtisseurs interrompue volontairement au deuxième mois, sauvegarde/rechargement à chaque fin de mois et contrôles économiques.

Pour chaque faction, le scénario vérifie :
- lancement de l'atelier et conservation de son chantier durant l'indisponibilité des bâtisseurs ;
- reprise du chantier après interruption ;
- achèvement unique de l'atelier, puis lancement et achèvement d'une maison ;
- conservation de l'état de construction, du registre des bâtiments et du nombre de maisons après chaque sauvegarde/rechargement ;
- intégrité des réservations de main-d'œuvre et stocks finis/non négatifs ;
- absence de réapplication d'un chantier terminé.

Le test utilise les fonctions existantes du moteur. Aucun comportement moteur, règle, coefficient ou paramètre validé n'a été modifié.

## Validation

- Suite complète GitHub Actions : **307/307 PASS, 0 échec**, Node.js 22 — [run 51935366304](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51935366304).
- Nouveau scénario : test 301, PASS.
- Commit du test : [8528d4a](https://github.com/arnorafter/jeu-schtroumpfs/commit/8528d4aa43faca1ef5b55b5dbf88aaab8ed0d71e).
- Render : déploiement `dep-dcnpg9mq1p3s73c7fvo0` confirmé **LIVE** sur le même commit.

## Suivi métier et contraintes

Dernier relevé connu du registre maj69_2 : 438 tâches, 340 terminées, 18 en cours, 80 à faire ; 79,68036529680366 %. Aucun statut métier clôturé par ce test ; delta officiel +0,00 point.

Aucune dépense ni activation de facturation. Aucun test manuel iPhone/Safari revendiqué.
