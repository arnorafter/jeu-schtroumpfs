# La Forêt Schtroumpfante — Prototype V3.54 (V133)

Livraison limitée au Bloc 1 — Personnages et économie.

- Les conseils de réaffectation alimentaire affichent le poste effectif `rest` pour les affectations legacy inconnues, sans réécrire la sauvegarde.
- Les recommandations Jardin/Cueillette et leurs critères restent inchangés.
- Aucun poste valide, règle économique, coefficient ou plafond n'a été modifié.
- Cache PWA : `foret-schtroumpfante-v76`.
- Tests : 99 fichiers PASS / 0 FAIL / 0 TIMEOUT. Voir `TEST_LOG_V133.txt` et `V133_FULL_SUITE_RESULTS.txt`.

Lancer les tests depuis ce dossier avec Node.js : `for f in *.test.js; do node "$f" || exit 1; done`.
