# Livraison Bloc 1 — V302 — 26 décembre 2026

## Pénurie réelle et absence longue avec checkpoints annuels

Ajout d'un contrat dans `ten_year_diplomacy_world_simulation.test.js`.

### 1. Stocks à zéro
Les stocks de bois et de fibres des deux participants sont fixés à zéro. Le projet reste à son étape initiale, les réserves ne deviennent jamais négatives et aucun matériau n'est prélevé. Après une sauvegarde/relecture et la restauration des stocks au-dessus des réserves protégées, le projet avance d'une seule étape et les quatre débits sont vérifiés.

### 2. Partenaire absent pendant plus d'un an
Le partenaire manque pendant 13 mois, avec deux checkpoints de sauvegarde/rechargement. Le projet reste suspendu, sans progression ni prélèvement. À son retour, le projet avance d'une seule étape au mois courant : aucun rattrapage rétroactif. Un deuxième appel au même mois est idempotent.

### 3. Ajustement de l'attente du test
Le premier CI a montré que le tableau `paused` ne signale que le passage vers l'état suspendu, et non chaque mois où le projet demeure suspendu. Le test a été corrigé pour contrôler la transition une fois puis l'état persistant. Le moteur n'a pas eu besoin d'être modifié. Le commit initial en échec reste consultable.

## Validation
- Commit code final : [4cf68177](https://github.com/arnorafter/jeu-schtroumpfs/commit/4cf681770a24312ece7820905cc4e2257980be60).
- Commit initial de détection : [64e51402](https://github.com/arnorafter/jeu-schtroumpfs/commit/64e514025adc65c9540330c6f696d83a315d0f78).
- Suite complète : [GitHub Actions #51925809243](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51925809243) — **295 tests PASS, 0 échec**. Nouveau sous-test : 277.
- Régressions Bloc 1 : [GitHub Actions #51925809313](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51925809313) — **SUCCESS**.
- Jeu : https://jeu-schtroumpfs.onrender.com/

## Avancement officiel et périmètre
Classeur `Suivi_avancement_Projet_Schtroumpfs_maj69_2.xlsx` : 438 tâches, 340 terminées, 18 en cours, 80 à faire ; avancement pondéré `79,68036529680366 %`. Aucun statut métier clôturé : delta officiel `+0,00 point`.

Bloc 1 uniquement ; Bloc 2 fermé. Aucune règle économique ni aucun coefficient validé modifié. Aucun coût ni activation de facturation. Aucun test manuel sur iPhone/Safari revendiqué.
