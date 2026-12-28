# V396 — sécuriser le ciblage vocal hors panneau — 28 décembre 2026

## État initial
- Dépôt public : `arnorafter/jeu-schtroumpfs`, branche publiée `develop/bloc1-v136`.
- Continuité V395 relue. La suite V395 #52262059861 est SUCCESS sur le commit applicatif `01d0c4a9754214a1fa23a79572fc1274a3144265`.
- Défaut : `trigger.closest(...)` pouvait renvoyer `null` pour un déclencheur détaché ou hors panneau ; le code appelait alors `scope.querySelector` sur `null`, interrompant la lecture vocale.

## Changement
- `index.html` : repli explicite vers `document` lorsque le déclencheur n'a pas de panneau correspondant.
- Ajout de `narration_scope_fallback.test.js` : couvre un `closest()` qui renvoie `null`, un déclencheur sans méthode `closest`, et le cycle démarrage → lecture → fin avec restauration du libellé.
- Aucun changement de règle, d'économie, de sauvegarde ou de progression officielle.

## Commits
- Correctif interface : `0acf5aae849a1cce6630449a85cf68ceaff29b6b`.
- Test : `e7ac245f2b3e09b9f5e6b873a9044925c53e8584`.

## Validation
- Tests locaux non lancés dans cette exécution ; la validation demandée est confiée aux workflows GitHub Actions existants déclenchés par les pushes.
- Le résultat final sur le SHA de tête doit être relevé avant toute revendication de réussite.

## Périmètre et suite
- Bloc 1 uniquement ; Bloc 2 non commencé.
- Pourcentage officiel inchangé.
- Aucune dépense, facturation ou paramètre de paiement touché.
- Prochaine priorité : vérifier le workflow complet sur le SHA final et contrôler les journaux ; puis compléter le test d'interaction vocale des trois cases BD.
