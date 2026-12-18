# La Forêt Schtroumpfante — Prototype V3.53 (V132)

Livraison limitée au Bloc 1 — Personnages et économie.

- L'interface applique la même interprétation des affectations inconnues que le moteur V131 : repos effectif, sans réécriture de la sauvegarde.
- Les postes inconnus ne sont plus affichés comme actifs, ne reçoivent plus d'estimation de rendement fictive et sont comptés dans les habitants au repos.
- Le sélecteur indique explicitement un ancien poste inconnu jusqu'à une réaffectation volontaire.
- Aucun poste valide, règle économique, coefficient ou plafond n'a été modifié.
- Cache PWA : `foret-schtroumpfante-v75`.
- Tests : 98 fichiers PASS / 0 FAIL / 0 TIMEOUT. Voir `TEST_LOG_V132.txt` et `V132_FULL_SUITE_RESULTS.txt`.

Lancer les tests depuis ce dossier avec Node.js : `for f in *.test.js; do node "$f" || exit 1; done`.
