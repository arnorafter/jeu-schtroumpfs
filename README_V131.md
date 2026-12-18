# La Forêt Schtroumpfante — Prototype V3.52 (V131)

Cette livraison poursuit exclusivement le Bloc 1 — Personnages et économie.

- Les affectations legacy inconnues ne deviennent plus des tâches actives sans production : elles sont traitées comme du repos par le moteur, sans réécrire la valeur persistée.
- Le poste inconnu n'occupe plus une place du plafond collectif de travail de 60 %, ne génère plus de fatigue de travail et bénéficie du traitement de repos lors des contrôles santé/météo ; il est également traité comme au repos dans la sélection des missions IA.
- Les postes valides, la production, les règles de fatigue et les coefficients validés restent inchangés.
- Cache PWA : `foret-schtroumpfante-v74`.
- Tests : 97 fichiers PASS / 0 FAIL / 0 TIMEOUT. Voir `TEST_LOG_V131.txt` et `V131_FULL_SUITE_RESULTS.txt`.
- Détail : `LIVRAISON_v131.md`.

Lancer tous les tests depuis ce dossier avec Node.js : `for f in *.test.js; do node "$f" || exit 1; done`.
