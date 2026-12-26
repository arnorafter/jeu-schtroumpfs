# Livraison Bloc 1 — V300 — 26 décembre 2026

## Projets communs persistants sur douze mondes déterministes

Ajout d'un scénario multi-graines dans `ten_year_diplomacy_world_simulation.test.js`. Douze mondes partagés déterministes sont construits, chacun avec les trois factions et trois projets bilatéraux simultanément en cours :
- bleu ↔ noir : pont ;
- bleu ↔ filles : passerelle ;
- noir ↔ filles : sentier.

Chaque monde est sauvegardé puis rechargé avant l'étape suivante. Le test compare l'exécution rechargée à l'exécution continue.

## Résultats vérifiés

Pour les 12 graines :
- les trois projets progressent exactement d'une étape après le rechargement ;
- les réserves de bois et de fibres des six participations restent cohérentes ;
- les historiques de relation et le registre d'infrastructures sont identiques ;
- aucune infrastructure n'est déclarée terminée avant la dernière étape ;
- un second appel sur le même mois est idempotent et ne provoque aucun second débit.

## Validation

- Commit : [dd72e4a9](https://github.com/arnorafter/jeu-schtroumpfs/commit/dd72e4a9a0c65993050e0ab47f26a7cb55e2ebaf).
- Suite complète du dépôt : [GitHub Actions #51925138076](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51925138076) — **293 tests PASS, 0 échec**.
- Régressions ciblées Bloc 1 : [GitHub Actions #51925138052](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51925138052) — **SUCCESS**.
- Render : déploiement `dep-dcno42om7kps738gtbt0`, statut **LIVE**, commit exact `dd72e4a9`.
- Jeu : https://jeu-schtroumpfs.onrender.com/
- Tableau de bord : https://jeu-schtroumpfs.onrender.com/SUIVI/

## Avancement officiel et périmètre

Classeur `Suivi_avancement_Projet_Schtroumpfs_maj69_2.xlsx` : 438 tâches, 340 terminées, 18 en cours, 80 à faire ; avancement pondéré `79,68036529680366 %`. Aucun statut métier clôturé : delta officiel `+0,00 point`.

Bloc 1 uniquement ; Bloc 2 fermé. Aucune règle économique ni aucun coefficient validé modifié. Aucun coût ni activation de facturation. Aucun test manuel sur iPhone/Safari revendiqué.
