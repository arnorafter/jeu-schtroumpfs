# V382 — première scène en planche BD et narration vocale observable · 27 décembre 2026

## Demande utilisateur
L'interface précédente ne correspondait pas à l'objectif : elle ressemblait à une grille de bâtiments/cartes avec pictogrammes, et le bouton « Écouter » ne produisait aucun retour visible ni audible.

## Changement visuel livré dans `index.html`
- Remplacement de la grille de bâtiments par une scène panoramique dessinée en SVG : clairière, reliefs, sentier, arbres, bâtiments, deux personnages et bulle de bienvenue.
- Contours épais façon encrage, trame de points, cadre de planche et cartouches de lieux.
- Les huit lieux restent des zones tactiles indépendantes, positionnées dans la scène et reliées aux mêmes interactions métier : maisons, cantine, potagers, réserves, atelier, laboratoire, infirmerie et tour de guet.
- Les lieux ne sont plus rendus comme huit carrés ou huit cartes de champignons.
- Le rendu est responsive et les résidents existants restent visibles au premier plan.

**Limite artistique explicite :** il s'agit d'une première scène vectorielle de bande dessinée, pas encore d'une véritable succession de planches illustrées avec des personnages détaillés et des décors narratifs riches. La direction visuelle est engagée, mais l'illustration doit encore être fortement approfondie avant de prétendre atteindre l'ambition finale.

## Correction de la narration dans `index.html`
- Le clic sur « Écouter » déclenche maintenant l'annulation d'une lecture précédente, la reprise de la synthèse vocale suspendue, puis la lecture de la réplique courante.
- Recherche d'une voix française disponible, avec conservation du réglage `fr-FR` si aucune voix française n'est encore chargée.
- État visible et accessible : « Démarrage de la voix… », « Lecture en cours… », « Lecture terminée. »
- Si le navigateur ne prend pas en charge la synthèse vocale, ou si la lecture échoue, un message explique le problème au lieu de ne rien faire.
- Le bouton de lecture est identifié et le statut est annoncé avec `aria-live`.

## Tests ajoutés / corrigés dans `contextual_tutorials.test.js`
- Vérifie la présence de la scène SVG, des huit hotspots interactifs et du cadre de planche.
- Vérifie que le rendu n'est plus une grille de cartes.
- Teste la synthèse vocale avec une API navigateur simulée : appel de `speak`, reprise, langue française, événements de démarrage/fin et affichage d'erreur.
- Suite complète GitHub Actions #52173267357 sur le SHA publié `161812930e89dc449690e25f88d62766f7aa9c69` : **461 réussis / 0 échec**.
- Régressions affectations/repos #52173267351 : SUCCESS.
- Provisions des animaux en expédition #52173267353 : SUCCESS.
- Validation recherche active #52173267385 : SUCCESS.

## Déploiement et limites de validation
- Le commit application `161812930e89dc449690e25f88d62766f7aa9c69` a été publié sur `develop/bloc1-v136` et Render l'a confirmé LIVE.
- Les tests simulent la synthèse vocale du navigateur ; ils ne peuvent pas garantir que l'iPhone autorise réellement le son dans son navigateur intégré. Le statut visuel et les erreurs sont désormais explicites pour diagnostiquer le prochain essai.
- Aucun test visuel physique iPhone n'a été exécuté à distance.

## Périmètre
- Bloc 1 uniquement ; Bloc 2 non commencé.
- Aucun changement des règles, de l'économie, des sauvegardes ou du moteur.
- Aucun coût, paiement, abonnement ou paramètre de facturation touché.
