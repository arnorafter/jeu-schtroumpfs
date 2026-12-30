# Livraison Bloc 1 — V480 — initialisation sûre de l'état des bâtiments

Date : 30 décembre 2026

## État initial et périmètre
- Dépôt réel : `arnorafter/jeu-schtroumpfs`, branche publiée `develop/bloc1-v136` (branche par défaut du dépôt : `main`).
- HEAD de départ : `91262edb2dc68f062e5cf434db6f043f9ce3fa13`.
- Journal horaire et référentiel `SUIVI/REFERENTIEL_PERIMETRE_BLOC1.md` relus. `SUIVI/CONTINUITE.md` et `SUIVI/REFERENTIEL_BLOC1.md` absents à ces chemins (404) ; aucune continuité fictive créée.
- Priorité issue de V479 : audit des effets mensuels des bâtiments sans toucher aux coefficients économiques gelés.

## Défaut reproduit
L'initialisation mensuelle de `buildingCondition` créait une condition à 100 dès que `Number(count) > 0`. La valeur `Infinity` satisfaisait cette comparaison et ajoutait une entrée de bâtiment construit malgré un décompte invalide. Les décomptes négatifs et NaN ne doivent pas créer d'état de bâtiment.

## Test rouge puis correction
- Test ajouté à `monthly_building_economy_contract.test.js` : un village avec `garden: Infinity`, `kitchen: NaN`, `warehouse: -1`, `workshop: 1` et une condition préexistante `warehouse: 43` doit finir avec exactement `{warehouse: 43, workshop: 100}`.
- Commit du test seul : `7e758670e9d5bb12aa6cc31a5c3cf34d5896f2c4`.
- GitHub Actions #539 (suite complète) : **623/624**, 1 échec attendu sur le nouveau scénario ; le journal montre l'entrée indue `garden: 100`. GitHub Actions #692 (régressions) : **397/398**, même échec. Le checkout du SHA de test est confirmé dans les runs.
- Correction dans `engine.js` : conversion unique du décompte puis initialisation uniquement si `Number.isFinite(count) && count > 0`. Les enregistrements déjà présents sont toujours préservés. Aucun coût, rendement, coefficient, capacité, règle de production ou état d'un bâtiment valide n'est modifié.
- Commit final : `e82ca56c0e638a1f5ca8252b1455c44d6b4d9ffc`.

## Validation finale sur le SHA exact
Les journaux Actions confirment le checkout du commit final `e82ca56c0e638a1f5ca8252b1455c44d6b4d9ffc`.
- Suite complète #540 : **624/624 PASS**, 0 échec, 0 ignoré ; étape ciblée sauvetage **11/11**.
- Régressions affectations/repos #693 : **398/398 PASS**, 0 échec, 0 ignoré.
- Identité animale #122 : **26/26 PASS**.
- Provisions des animaux en expédition #239 : **53/53 PASS**.
- Identité mensuelle #252 : **85/85 PASS**.
- Recherche active #240 : SUCCESS ; le workflow de validation de recherche et simulation longue a terminé sans erreur.
- Les six workflows finaux sont SUCCESS. Avertissement de dépréciation des actions Node 20 uniquement ; aucun échec de test.

## Fichiers et progression
- `engine.js` : garde de validation des décomptes avant initialisation des conditions.
- `monthly_building_economy_contract.test.js` : nouveau test de non-régression.
- `SUIVI/LIVRAISON_BLOC1_V480_2026-12-30.md` : présente livraison.
- `SUIVI/AVANCEMENT_HORAIRE.md` : ajout de l'entrée V480 et des résultats vérifiés.
- Avancement officiel : delta **+0** ; aucun pourcentage modifié, car cette correction de robustesse ne clôt pas une tâche métier du classeur.
- Bloc 1 uniquement ; Bloc 2 non commencé.
- Aucune dépense, activation de facturation ou modification des paramètres de paiement.

## Prochain travail
Poursuivre l'audit du cycle mensuel des bâtiments : vérifier séparément l'application effective des effets des services et des limites de stockage avec des données de sauvegarde dégradées, sans modifier les valeurs nominales ni les coefficients gelés.
