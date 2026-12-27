# V373 — rendre le démarrage du prototype clairement orienté jeu · 27 décembre 2026

## Objectif
Répondre à la priorité produit : permettre au joueur de comprendre immédiatement qu'il peut lancer une partie et quelles actions constituent la boucle de jeu, plutôt que présenter l'écran comme une simple démonstration de conception.

## Modification
- `index.html` : remplacement de la mention décourageante « Démo de conception » sous les boutons de démarrage par une explication concrète et fidèle des actions déjà présentes : organiser le village, affecter le travail des habitants, construire, explorer, terminer les mois et sauvegarder localement.
- Aucun changement de règle, de ressource, de coefficient, de durée ou d'équilibrage.
- Aucun pourcentage d'avancement modifié.

## Vérification
- Lecture du code réel : démarrage par choix de faction, affectations, constructions, exploration, progression mensuelle et sauvegarde locale sont bien câblés dans l'interface.
- Commit de l'interface : `430e2812f8ac27cb77d907d8961b7d8627a57128`.
- Le workflow Bloc 1 existant surveille `index.html` sur cette branche. Au moment de la rédaction, aucune exécution associée au commit n'est encore remontée par l'API ; validation automatisée en attente, ne pas annoncer de réussite.
- Tests navigateur réel et iPhone non exécutés.

## Périmètre
Bloc 1 uniquement. Bloc 2 fermé. Aucun changement de paramètres de paiement, aucune dépense.

## Prochaine livraison produit
Faire un parcours de première partie guidé et réellement testable de bout en bout : choix de faction, première affectation, première récolte, premier chantier, passage de mois, événement, sauvegarde puis rechargement. Priorité à une boucle de jeu complète plutôt qu'à des micro-corrections de robustesse.
