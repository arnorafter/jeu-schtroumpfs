# Livraison V327 — récupération des chantiers IA invalides sans perturber les maisons du joueur

Date : 26 décembre 2026  
Périmètre : Bloc 1 — Personnages et économie.

## Défaut corrigé

Une sauvegarde contenant un identifiant de bâtiment IA inconnu pouvait laisser le chantier bloqué : il ne progressait plus et empêchait l'IA de lancer un autre chantier.

La correction intervient dans l'avancement des constructions IA :
- le chantier inconnu est déplacé dans `constructionIssues` avec le motif `invalid_building` ;
- le chantier bloquant est libéré pour permettre à l'IA de reprendre ses décisions ;
- aucun remboursement ni prélèvement supplémentaire n'est effectué ;
- les constructions valides conservent leurs coûts, durées et règles de main-d'œuvre ;
- les projets de maisons gérés par le système du joueur ne sont pas confondus avec les constructions IA et restent intacts.

Aucun coût, seuil, réserve ou coefficient économique validé n'a été modifié.

## Tests de non-régression

Nouveau fichier `ai_invalid_construction_recovery.test.js`, avec quatre scénarios :
1. chantier IA inconnu mis en quarantaine sans perdre son historique ni dépenser de ressources ;
2. libération des ouvriers et reprise de l'allocation IA après la quarantaine ;
3. possibilité de relancer une construction après récupération ;
4. protection des projets de maisons du joueur contre cette quarantaine.

## Validation

Suite complète GitHub Actions : [run #51984774583](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51984774583) — **331 tests réussis, 0 échec, 0 ignoré**. Les quatre nouveaux scénarios sont confirmés PASS dans le journal du job `full-node-test-suite`.

Une première exécution intermédiaire avait révélé que le traitement pouvait confondre les constructions de maisons du joueur avec les chantiers IA. Ce défaut de périmètre a été corrigé ; la suite finale inclut le test de protection correspondant et passe intégralement.

## Fichiers

- `engine.js` — quarantaine limitée à l'avancement des constructions IA inconnues.
- `ai_invalid_construction_recovery.test.js` — quatre tests de régression.
- `LIVRAISON_BLOC1_V327_2026-12-26.md` — présent rapport.
- `SUIVI/AVANCEMENT_HORAIRE.md` — suivi mis à jour.

## Avancement métier

Aucun pourcentage métier modifié : la base connue reste 438 tâches, 340 terminées, 18 en cours et 80 à faire, soit 79,6803652968 %. Cette livraison corrige un cas de robustesse et ne clôture pas à elle seule une tâche métier du classeur.

Bloc 1 uniquement. Bloc 2 non commencé. Aucune dépense ni activation de facturation.
