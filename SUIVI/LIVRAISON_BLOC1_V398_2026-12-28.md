# V398 — réintégration et validation du repli vocal · 28 décembre 2026

## État réel
La branche publiée `develop/bloc1-v136` contenait le correctif de repli dans `index.html`, mais pas le test `narration_scope_fallback.test.js` annoncé en V396. Le suivi V397 a correctement signalé cet écart avant sa résolution.

## Travail livré
- Réintégration du test `narration_scope_fallback.test.js` sur la branche publiée.
- Cas 1 : le déclencheur possède `closest()`, mais aucun panneau correspondant n'est trouvé (`null`). La fonction doit interroger le document et poursuivre la narration.
- Cas 2 : le déclencheur ne possède pas de méthode `closest()`. La fonction doit également utiliser le document.
- Les tests vérifient la réplique transmise, l'état de démarrage, l'état de lecture, la fin de lecture et la restauration du libellé du bouton.
- Commit du test : `6604c0916f9942790a89aab6cb8dd122ce21d7bb`.

## Validation GitHub Actions
- Workflow : Bloc 1 — full repository test suite.
- Run : [#52274588548](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52274588548).
- SHA exact testé : `6604c0916f9942790a89aab6cb8dd122ce21d7bb`.
- Résultat : **SUCCESS — 480 tests réussis, 0 échec, 0 annulé, 0 ignoré**.
- Journal : le résumé TAP final indique `# tests 480`, `# pass 480`, `# fail 0`. L'étape de conservation du journal et le téléversement de l'artefact ont également réussi.

## Fichiers
- Ajout : `narration_scope_fallback.test.js`.
- Suivi horaire : `SUIVI/AVANCEMENT_HORAIRE.md`, complété dans l'entrée V398.

## Périmètre et limites
Bloc 1 uniquement. Bloc 2 non commencé. Aucune règle économique, donnée de sauvegarde ou valeur officielle de progression modifiée. Aucune dépense, activation de facturation ou modification des paramètres de paiement. La suite automatisée confirme le contrat testé ; elle ne remplace pas un essai manuel sur iPhone/Safari.
