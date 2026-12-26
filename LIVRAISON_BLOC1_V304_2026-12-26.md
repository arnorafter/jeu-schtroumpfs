# Livraison Bloc 1 — V304 — 26 décembre 2026

## Portée factionnelle des infrastructures partagées

Ajout d'un test d'intégration de `applySharedInfrastructure`.

Une infrastructure de type `trail`, partagée par les factions bleue et noire, agit sur l'arête prairie–forêt profonde dans les deux sens :
- bleue : distance 4,00 → 3,52 ;
- noire : distance 4,00 → 3,52 ;
- filles : distance inchangée à 4,00 ;
- faction non partenaire : distance inchangée à 4,00.

Le test confirme également que l'application du bonus ne modifie pas `ROUTE_GRAPH`, le graphe commun de référence. Le calcul produit un graphe adapté à la faction sans effet de bord.

## Validation
- Commit : [6e20c6da](https://github.com/arnorafter/jeu-schtroumpfs/commit/6e20c6da89094c0d31a4b7892fd7f84436a62e64).
- Suite complète : [GitHub Actions #51926355778](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51926355778) — **297/297 PASS, 0 échec**.
- Régressions ciblées : [GitHub Actions #51926355781](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51926355781) — **SUCCESS**.
- Render : déploiement `dep-dcno96bep20s73fivtlg`, **LIVE** sur le SHA testé.
- Aucun test manuel iPhone/Safari revendiqué.

## Avancement et périmètre
Dernière base enregistrée : 438 tâches, 340 terminées, 18 en cours, 80 à faire ; 79,6803652968 %. Delta métier : +0,00 point. Le classeur `maj69_2` n'a pas été récupéré pour recalcul et aucune tâche n'est clôturée par ce seul contrat de test.

Bloc 1 uniquement ; Bloc 2 fermé. Aucune règle économique ni aucun coefficient validé modifié. Aucune dépense ni activation de facturation.

## Prochaine étape
Vérifier plusieurs projets simultanés qui sollicitent un même village, les contributions cumulées et les réserves protégées, puis la persistance du registre d'infrastructures sur plusieurs sauvegardes annuelles.
