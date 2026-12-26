# Livraison Bloc 1 — V301 — 26 décembre 2026

## Reprise sûre des projets communs suspendus

Ajout d'un contrat dans `ten_year_diplomacy_world_simulation.test.js` qui couvre trois chemins de suspension/reprise de `advanceSharedProjects`.

### 1. Réserves de ressources
Deux partenaires sont volontairement placés au niveau des réserves protégées. Le projet est signalé comme bloqué par les réserves sans prélèvement. Après sauvegarde/rechargement et reconstitution des stocks, il progresse d'une étape au mois suivant. Les quatre stocks des partenaires sont contrôlés après débit.

### 2. Partenaire absent
Le projet est suspendu avec `participant_missing`. Cet état traverse la sérialisation et le rechargement. Lorsque le village partenaire revient, le projet reprend à l'étape suivante.

### 3. Identité ambiguë
Deux villages de faction noire sont volontairement présents. Le moteur suspend le projet avec `participant_ambiguous` au lieu de choisir un village arbitraire. Après retrait du doublon, le projet reprend.

## Validation
- Commit code : [da817ea0](https://github.com/arnorafter/jeu-schtroumpfs/commit/da817ea080c3df65a0d4f6e5ee261d804a289d7f).
- Suite complète : [GitHub Actions #51925543557](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51925543557) — **294 tests PASS, 0 échec**. Nouveau sous-test : 276.
- Régressions Bloc 1 : [GitHub Actions #51925543578](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51925543578) — **SUCCESS**.
- Render : déploiement `dep-dcno5mom7kps738guteg`, **LIVE** sur le commit code V301.
- Jeu : https://jeu-schtroumpfs.onrender.com/

## Avancement officiel et périmètre
Classeur `Suivi_avancement_Projet_Schtroumpfs_maj69_2.xlsx` : 438 tâches, 340 terminées, 18 en cours, 80 à faire ; avancement pondéré `79,68036529680366 %`. Aucun statut métier clôturé : delta officiel `+0,00 point`.

Bloc 1 uniquement ; Bloc 2 fermé. Aucune règle économique ni aucun coefficient validé modifié. Aucun coût ni activation de facturation. Aucun test manuel sur iPhone/Safari revendiqué.
