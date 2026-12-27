# V381 — adaptation à la zone réellement visible de Safari iOS · 27 décembre 2026

## Retour utilisateur après V380
La nouvelle capture confirme que les boutons restent entièrement masqués. Le cadre affiché sur l'iPhone est plus court que la hauteur CSS utilisée pour la fenêtre : `100svh` ne reflète pas correctement la zone effectivement visible dans la configuration Safari observée.

## Correction V381
### `index.html`
- Le dialogue ne s'appuie plus sur une estimation statique `100svh` / `100vh`.
- À l'ouverture, il lit `window.visualViewport.height` et `window.visualViewport.offsetTop`, puis transmet ces mesures à la modale via les variables CSS `--welcome-vv-height` et `--welcome-vv-top`.
- Les événements `visualViewport.resize`, `visualViewport.scroll` et `window.resize` actualisent le cadre lorsque les barres Safari apparaissent, disparaissent ou changent de position.
- Le texte reste dans `.welcome-content`, défilant indépendamment ; le pied `.welcome-actions` demeure hors de cette zone.
- Les écouteurs sont retirés à la fermeture de la modale pour éviter les doublons et fuites.
- Le mécanisme est auto-contenu dans `showWelcome()` et `closeWelcome()`, afin de rester compatible avec les tests qui évaluent ces fonctions séparément.

## Validation
- Suite complète GitHub Actions #52171048948 sur le SHA exact `1e3487c171ba86897f760bf462ea07cc214aa2ac` : **460 réussis / 0 échec**.
- Les tests ciblés « régressions affectations et repos », validation de recherche active et provisions des animaux ont également réussi sur les commits de correction précédents ; la suite complète finale confirme les tests sur le SHA publié.
- Des exécutions intermédiaires ont échoué sur des assertions de test devenues obsolètes et sur un premier découpage des helpers. Ces problèmes ont été corrigés avant le SHA final ; le run final #52171048948 est vert.

## Déploiement
- Render confirme **LIVE** pour `1e3487c171ba86897f760bf462ea07cc214aa2ac` sur `develop/bloc1-v136`.

## Contrôle utilisateur restant
- La correction utilise la mesure de viewport visuel exposée par le navigateur, mais aucune interaction physique sur l'iPhone n'a été possible depuis l'exécution distante.
- Après fermeture puis réouverture de l'onglet, le dialogue doit tenir dans la zone entre les barres Safari ; les boutons restent fixes sous le texte.
- Si l'affichage reste inchangé malgré ce calcul, il faudra instrumenter les valeurs de `visualViewport.height` / `offsetTop` directement sur l'appareil au lieu de multiplier les hypothèses CSS.

## Périmètre
- Bloc 1 uniquement ; Bloc 2 non commencé.
- Pourcentage officiel inchangé.
- Aucun changement des règles, de l'économie, des sauvegardes ou du moteur de simulation.
- Aucun coût, paiement, abonnement ou paramètre de facturation touché.
