# V378 — habitants visibles et animés dans la clairière · 27 décembre 2026

## Objectif
Donner une présence concrète aux Schtroumpfs dans le village : ne plus afficher uniquement des pictogrammes anonymes, mais les habitants réellement présents dans la sauvegarde, avec leur nom et leur activité.

## État initial vérifié
- Dépôt : `arnorafter/jeu-schtroumpfs`.
- Branche publiée : `develop/bloc1-v136`.
- Tête au démarrage : `70cc0fe6de4aa50a06fc58579f720a606b7fab52`.
- Fichiers de continuité relus : `README.md`, `SUIVI/AVANCEMENT_HORAIRE.md`, `SUIVI/LIVRAISON_BLOC1_V377_2026-12-27.md`, `index.html`, `engine.js`.
- Priorité issue de V377 : rendre les habitants plus vivants et visibles dans la clairière, sans démarrer le Bloc 2.

## Travail livré
### `index.html`
- Remplacement de la rangée de pictogrammes par des pastilles d'habitants construites à partir de `state.people`, donc à partir des vrais habitants de la partie.
- Affichage du nom et du métier effectif de chaque personne ; les habitants en mission sont explicitement marqués « En expédition ».
- Jusqu'à douze habitants sont visibles ; au-delà, un compteur indique combien d'autres habitants vivent dans le village.
- Petite animation de déplacement/balancement différenciée entre habitants, avec désactivation de l'animation lorsque l'appareil demande une réduction des mouvements.
- Les noms et métiers sont échappés avant insertion dans le HTML.
- Aucun changement des règles de production, de l'économie, des métiers, des coûts, des sauvegardes ou du moteur de simulation.

### `contextual_tutorials.test.js`
- Tests dédiés au rendu des habitants réels, aux métiers, aux missions, à l'échappement HTML, à la population vide et au compteur au-delà de douze habitants.
- Une première exécution a détecté un défaut réel dans le nouveau compteur : le nombre d'habitants masqués était calculé à partir de la longueur du HTML au lieu du nombre d'habitants rendus. Le calcul a été corrigé pour utiliser la longueur du tableau visible, puis la suite a été relancée.

## Commits
- Rendu des habitants dans la clairière : `d769eef6fb63fc408048233b209f31505d810016`.
- Tests dédiés : `405c8a668c51b217ab578c84fcb84c9fea7b91c8`.
- Correction du compteur et commit applicatif validé : `a74f89ad226359ac583a96aafe5fcd2be097d921`.

## Validation sur le SHA exact
- Suite complète GitHub Actions #52167836967 sur `a74f89ad226359ac583a96aafe5fcd2be097d921` : **459 tests réussis, 0 échec, 0 ignoré**.
- Régressions affectations/repos #52167836875 : SUCCESS sur le même SHA.
- Provisions des animaux en expédition #52167836950 : SUCCESS sur le même SHA.
- Recherche active #52167836919 : SUCCESS sur le même SHA.
- Tous les quatre workflows sont terminés avec conclusion SUCCESS.
- Déploiement Render : commit `a74f89ad226359ac583a96aafe5fcd2be097d921` confirmé LIVE sur le service statique lié à `develop/bloc1-v136`.

## Limites
- Les habitants ont une petite animation visuelle, mais ne se déplacent pas encore librement entre les bâtiments et ne déclenchent pas encore des animations de travail spécifiques (cuisine, jardinage, artisanat).
- Pas de test manuel sur un iPhone ou un PC physique dans cette exécution.
- Les voix restent la synthèse vocale du navigateur, pas des doublages officiels.

## Périmètre et prochaine priorité
- Bloc 1 uniquement ; Bloc 2 non commencé.
- Pourcentage officiel inchangé : aucune tâche pondérée ni aucun dénominateur n'a été recalculé.
- Aucun coût, paiement, abonnement ou paramètre de facturation touché.
- Prochaine priorité : relier visuellement les habitants à leur lieu de travail (cantine, potagers, atelier, infirmerie) et faire apparaître des activités lisibles dans ces bâtiments, sans modifier les règles économiques validées.
