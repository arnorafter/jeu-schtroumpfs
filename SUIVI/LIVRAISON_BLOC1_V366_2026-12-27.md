# V366 — empêcher les charges négatives d'entretien de créditer des ressources

Date : 27 décembre 2026  
Périmètre : Bloc 1 — Personnages et économie uniquement.

## État du dépôt au démarrage

- Dépôt public : `arnorafter/jeu-schtroumpfs`.
- Branche vérifiée : `develop/bloc1-v136`.
- Tête avant intervention : `210d84af8982ce7155e55ac470149edbc2767f17`.
- Suivi horaire V365 et référentiel `SUIVI/REFERENTIEL_PERIMETRE_BLOC1.md` relus.
- La suite complète précédente #52131022780 était SUCCESS sur le commit `18343377328db55192246e6f617d624992bb9f0e`, 438/438.

## Défaut corrigé

La fonction `maintenance` utilisait directement les quantités de maisons et de bâtiments sauvegardées. Une valeur négative entraînait un coût d'entretien négatif, ce qui créditait du bois ou des fibres au village au lieu de facturer une charge.

## Modification

Dans `engine.js`, la fonction `maintenance` convertit désormais chaque quantité en nombre fini non négatif avant application des coefficients existants. Les valeurs négatives, NaN et infinies sont ramenées à zéro. Les quantités valides conservent exactement les coefficients gelés et les résultats antérieurs.

## Tests ajoutés

Dans `monthly_building_economy_contract.test.js`, trois cas supplémentaires :
1. Les quantités négatives de maisons et bâtiments ne produisent aucun entretien négatif.
2. Les valeurs non finies ne créent pas de crédit de ressources.
3. Le cycle mensuel ne crédite pas de bois ou de fibres depuis des valeurs de bâtiments négatives.

Les trois tests existants de maintenance, imputation mensuelle et effets des services sont conservés.

## Validation GitHub Actions

- Commit moteur : `0c5cb0d46303086d44f0b651e487090b4bc18ab0`.
- Commit final testé : `9483e0223c7a14204540c71e136a3aaebea07fab`.
- Suite complète [#52132980120](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52132980120) : SUCCESS, checkout du SHA final exact confirmé dans le journal ; **441 tests réussis, 0 échec, 0 ignoré**.
- Régressions affectations/repos [#52132980068](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52132980068) : SUCCESS sur le même SHA exact ; **257/257**, 0 échec, 0 ignoré.
- Workflows ciblés sur le commit moteur `0c5cb0d` :
  - identité animale #52132975846 : SUCCESS, 18/18 ;
  - provisions des animaux en expédition #52132975869 : SUCCESS, 36/36 ;
  - recherche active #52132975939 : SUCCESS, 25/25 ;
  - identité mensuelle #52132975901 : SUCCESS, 70/70.
- Les journaux des workflows terminés ont été vérifiés.

## Fichiers modifiés

- `engine.js` — normalisation défensive des quantités utilisées pour l'entretien.
- `monthly_building_economy_contract.test.js` — trois tests supplémentaires.
- `SUIVI/LIVRAISON_BLOC1_V366_2026-12-27.md` — présent rapport.
- `SUIVI/AVANCEMENT_HORAIRE.md` — entrée V366 ajoutée en tête, historique antérieur conservé.

## Avancement et suite

- Pourcentage officiel du Bloc 1 inchangé : ce correctif de robustesse ne clôture pas à lui seul une tâche métier du classeur.
- Aucun coefficient économique validé n'a été changé.
- Bloc 2 reste fermé.
- Aucune dépense, facturation ou configuration de paiement touchée.
- Prochaine priorité : poursuivre l'audit du coût alimentaire des compagnons en expédition sur la durée réelle des trajets, puis vérifier l'imputation mensuelle dans les trois factions et le retour de mission.
