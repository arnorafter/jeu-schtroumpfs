# V391 — normaliser le mois de production aux frontières de l'année — 28 décembre 2026

## État initial vérifié
- Dépôt public : `arnorafter/jeu-schtroumpfs`, branche `develop/bloc1-v136`.
- Tête vérifiée avant intervention : `04cae71ad5c97c7dac47a56292ff516e81eb1f2e` (dernier commit documentaire V390).
- Continuité : README, `SUIVI/AVANCEMENT_HORAIRE.md`, rapports V389/V390, `engine.js`, tests économiques, workflow `.github/workflows/full-suite.yml` relus.
- CI V390 confirmée : workflow #52238814269 SUCCESS sur le commit applicatif `6927be3ee421eb74eb643bcbdc1d879070bbd5fc`. Logs Node : **473 réussis, 0 échec, 0 ignoré**.

## Travail effectué
- Défaut : `monthly()` calculait directement la saison avec `Math.floor(month/3)`. Un index de mois hors de la plage 0–11 (par exemple une valeur persistée ou transmise après une transition d'année) produisait une saison inexistante et un rendement de jardin indéfini.
- Correction dans `engine.js` : conversion du mois en index entier cyclique 0–11 avant le calcul saisonnier. Les mois 12 et -1 correspondent maintenant respectivement au premier mois du printemps et au dernier mois de l'hiver.
- Les coefficients de production et les spécialités des factions ne changent pas.
- Trois tests runtime ajoutés dans `monthly_building_economy_contract.test.js` : mois 12, mois -1, et conservation des spécialités Amazones (`girls`) et peuple noir lors du mois de printemps normalisé.

## Commits publiés
- Moteur : `37d7c04162ae8138423737b584bcede66a7df88b`.
- Tests calendrier : `37e10db1968a9dbad0be426a8806fcb8b37745ab`.
- Test complémentaire des spécialités : `758f334a2f774881d59104b36d53705f37203e01` (SHA applicatif final soumis aux workflows).

## Validation
- Tests locaux : le runtime Node.js 22.16.0 est présent, mais le dépôt n'est pas monté dans l'environnement local ; le test du fichier n'a donc pas été exécuté localement.
- GitHub Actions déclenché automatiquement par les commits sur les fichiers surveillés :
  - Suite complète #52243184334 : `in_progress` au moment de la rédaction, SHA attendu `758f334a2f774881d59104b36d53705f37203e01`.
  - Régressions affectations/repos #52243184572 : `in_progress`, même SHA attendu.
- Aucun résultat final n'est revendiqué avant lecture des journaux et vérification du SHA exact.

## Fichiers modifiés
- `engine.js`
- `monthly_building_economy_contract.test.js`
- `SUIVI/LIVRAISON_BLOC1_V391_2026-12-28.md`
- `SUIVI/AVANCEMENT_HORAIRE.md`

## Prochaine priorité
- Une fois les workflows verts, couvrir en exécution réelle le lien affectations → production → chantier → sauvegarde/reprise, en commençant par une partie joueur utilisant les personnages réels plutôt que des comptes de travailleurs synthétiques.

## Périmètre
Bloc 1 uniquement. Bloc 2 non commencé. Pourcentage officiel inchangé. Aucun coût, rendement, coefficient ou paramètre économique validé modifié. Aucune dépense ni modification de facturation.
