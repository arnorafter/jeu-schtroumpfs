# Livraison V310 — progression réelle de la recherche · 26 décembre 2026

Périmètre : Bloc 1 — Personnages et économie. Bloc 2 reste fermé.

## Test ajouté

Dans ten_year_diplomacy_world_simulation.test.js, un scénario vérifie le cycle de recherche avec des habitants affectés :
- deux habitants assignés à la recherche, compétence 2, santé 100 et fatigue nulle ;
- progression effective du seul projet dont l'identifiant correspond à activeProjectId ;
- vérification que la progression ajoutée correspond exactement au travail effectif retourné par monthly() ;
- retrait de activeProjectId puis second cycle : aucun chercheur ne doit être compté comme actif et aucun progrès ne doit être ajouté au projet.

Aucun changement du moteur, des règles de recherche, des coefficients ou de l'équilibrage n'a été effectué.

## Commit et validations

Commit de test : [1b8ec466f0b1536e729d252eea67e52ce8e95d98](https://github.com/arnorafter/jeu-schtroumpfs/commit/1b8ec466f0b1536e729d252eea67e52ce8e95d98).

- Régressions ciblées : **244/244 PASS, 0 échec** ([run 51934437281](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51934437281)).
- Suite complète : **303/303 PASS, 0 échec** ([run 51934437342](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51934437342)). Le nouveau scénario est le test 285 de la suite complète et le test 241 de la régression ciblée.

## Résultats précédents validés

V309 : suite complète 302/302 PASS et régressions ciblées 243/243 PASS. Voir [rapport V309](LIVRAISON_BLOC1_V309_2026-12-26.md).

## Suivi métier et limites

Dernier relevé connu du registre maj69_2 : 438 tâches, 340 terminées, 18 en cours, 80 à faire ; avancement 79,68036529680366 %. Aucun statut métier clôturé par ce travail de test ; delta +0,00 point.

Le tableau de bord sur main reste historiquement ancien (V152) et les fichiers SUIVI/CONTINUITE_INTER_DISCUSSIONS.md et SUIVI/TABLEAU_MAITRE_COURSE_54_67.md ne sont pas présents aux chemins demandés sur main. Les relevés de cette session restent ajoutés sur develop/bloc1-v136 sans écraser main ni inventer de continuité.

Aucune dépense ni activation de facturation. Aucun test manuel iPhone/Safari revendiqué.
