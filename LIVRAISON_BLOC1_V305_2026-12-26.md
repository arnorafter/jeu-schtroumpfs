# Livraison Bloc 1 — V305 — 26 décembre 2026

## Trois projets bilatéraux simultanés et réserves cumulées

Ajout d'un scénario d'intégration qui achève dans le même mois les trois projets :
- bleue–noire ;
- bleue–filles ;
- noire–filles.

Chaque faction participe à deux projets. Avec 14 bois et 10 fibres au départ, le moteur prélève deux unités de chaque ressource par village au total. Les stocks finaux sont exactement 12 bois et 8 fibres pour les trois factions : les réserves protégées sont respectées sans double débit.

Chaque projet ajoute une infrastructure unique. Chaque faction reçoit deux bonus de relation (+5 chacun) et deux bonus de moral (+2 chacun), un pour chaque projet auquel elle participe.

Les trois projets achevés et les trois infrastructures sont sérialisés et relus ensemble. Au mois suivant, aucun projet ne progresse, aucun stock ne diminue et aucun bonus ni infrastructure ne se répète.

## Validation
- Commit : [93428c30](https://github.com/arnorafter/jeu-schtroumpfs/commit/93428c30a300a9ce076302ac8822c768f785de90).
- Suite complète : [GitHub Actions #51926543136](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51926543136) — **298/298 PASS, 0 échec**.
- Régressions ciblées : [GitHub Actions #51926543121](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51926543121) — **SUCCESS**.
- Render : déploiement `dep-dcno9veu5ums73fcrmng`, **LIVE** sur le SHA testé.
- Aucun test manuel iPhone/Safari revendiqué.

## Avancement et périmètre
Dernière base enregistrée : 438 tâches, 340 terminées, 18 en cours, 80 à faire ; 79,6803652968 %. Delta métier : +0,00 point. Le classeur source `maj69_2` n'a pas été récupéré pour recalcul et aucune tâche n'est clôturée par ce contrat de test.

Bloc 1 uniquement ; Bloc 2 fermé. Aucune règle économique ni aucun coefficient validé modifié. Aucune dépense ni activation de facturation.

## Prochaine étape
Faire varier les niveaux de stocks, les graines et l'ordre des projets pour mesurer un éventuel biais de priorité entre partenariats. Toute modification de priorité de jeu attendra une règle métier validée.
