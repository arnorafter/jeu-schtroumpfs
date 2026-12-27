# V379 — fenêtre d’accueil défilante sur iPhone · 27 décembre 2026

## Problème observé
- Capture fournie par l'utilisateur : la fenêtre « Bienvenue dans la forêt ! » dépassait la hauteur utile de l'écran iPhone ; les boutons de fin de dialogue étaient repoussés sous l'interface Safari.
- Cause confirmée dans `index.html` : la fenêtre d'accueil utilisait la disposition générique centrée `.modalback`, sans limite de hauteur ni conteneur de défilement propre.

## Travail livré
### `index.html`
- Ajout d'une variante dédiée `.welcome-backdrop` en flex, alignée en haut, avec défilement vertical et comportement tactile natif.
- Prise en compte des zones de sécurité via `env(safe-area-inset-top)` et `env(safe-area-inset-bottom)`.
- La carte `.welcome-bubble` est maintenant limitée à `100dvh - 48px`, défile indépendamment et conserve l'accès aux actions « Être accompagné » et « Entrer dans le village ».
- Le texte d'introduction, les explications du monde et les actions n'ont pas été supprimés. Aucun changement de règles, d'économie, de sauvegarde ou de moteur.

### `contextual_tutorials.test.js`
- Ajout d'un test de non-régression qui vérifie la variante mobile, le défilement tactile, la hauteur bornée et la présence des deux actions de sortie.
- Une première exécution a révélé une erreur dans les assertions regex du test (pas dans le CSS livré) ; les assertions ont été simplifiées en vérifications de chaînes littérales, puis la suite a été relancée.

## Commits
- Correction de l'affichage d'accueil : `95f71e356061b620c52166fbdeaf7cc5e2fbed86`.
- Test de non-régression : `751207ced48d664060cdcf3b90f6f67106894114`.
- Correction des assertions du test : `67e816c630357ff645901360d6052d1bf11bee5e`, puis `0e1d32ba0abe0c752853ebf8b1785296fc5faaf0`.

## Validation finale
- Suite complète GitHub Actions #52168986730 sur le SHA exact `0e1d32ba0abe0c752853ebf8b1785296fc5faaf0` : **460 tests réussis, 0 échec, 0 ignoré**.
- Le test ajouté « welcome modal remains scrollable and its actions stay reachable on mobile viewports » est passé.
- Déploiement Render du commit exact `0e1d32ba0abe0c752853ebf8b1785296fc5faaf0` confirmé **LIVE** sur le service lié à `develop/bloc1-v136`.

## Limites et prochaine étape
- La correction est vérifiée par CI et par l'état LIVE de Render, mais pas par une manipulation physique sur l'iPhone de l'utilisateur ; lui demander de recharger le site et de vérifier le défilement de la fenêtre.
- Bloc 1 uniquement ; Bloc 2 non commencé. Pourcentage officiel inchangé : aucune tâche pondérée ni aucun dénominateur recalculé.
- Aucun coût, paiement, abonnement ou paramètre de facturation touché.
