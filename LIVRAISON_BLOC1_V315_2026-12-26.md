# Livraison V315 — interaction constructions et réserves des projets communs

Date : 26 décembre 2026  
Périmètre : Bloc 1 — Personnages et économie.

## Audit

Le moteur expose deux mécanismes distincts :
- `startAIConstruction` débite le coût déclaré du bâtiment, sans consulter le monde partagé ;
- `advanceSharedProjects` n'effectue une contribution que si chaque participant conserve au moins 12 bois et 8 fibres après le prélèvement.

Le scénario intégré démontre donc qu'une construction peut réduire les stocks sous ces seuils, mais que le projet commun ne prélève rien et reste en attente avec `pauseReason: reserve`. Une fois les stocks reconstitués à 13 bois et 9 fibres pour chaque participant, la contribution reprend et laisse exactement 12 bois et 8 fibres. Le test ne modifie ni n'étend les règles validées.

## Test et validation

- Fichier : `shared_project_construction_reserve_interaction.test.js`.
- Commit : [0b24e6e7f6417a54083ae2027fb6ceda825a2053](https://github.com/arnorafter/jeu-schtroumpfs/commit/0b24e6e7f6417a54083ae2027fb6ceda825a2053).
- GitHub Actions : [workflow #51938700170](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51938700170), **311/311 PASS, 0 échec**, Node.js 22. Le journal de job confirme les 311 tests réussis.
- Render : déploiement `dep-dcnputlrj0kc739tlddg` confirmé LIVE sur le commit du test.

## Avancement métier

Dernier relevé connu du registre `maj69_2` : 438 tâches, 340 terminées, 18 en cours, 80 à faire ; 79,68036529680366 %. Ce test technique ne clôture aucune tâche métier : delta +0,00 point.

Aucun changement moteur, aucune règle ni coefficient validé modifié. Bloc 1 uniquement ; Bloc 2 fermé ; aucune dépense ; aucun test manuel iPhone/Safari revendiqué.
