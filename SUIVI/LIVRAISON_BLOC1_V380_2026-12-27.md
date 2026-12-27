# V380 — actions d'accueil toujours visibles sur iPhone · 27 décembre 2026

## Retour utilisateur après V379
La capture iPhone suivante confirme que V379 n'avait pas résolu le blocage : la barre de défilement était visible, mais les actions restaient masquées par la barre Safari. Le problème n'était donc pas seulement l'absence de scroll ; l'espace disponible avait été mal calculé et les boutons faisaient partie du contenu défilant.

## Correction de structure
### `index.html`
- Le fond de la modale est maintenant borné à la petite hauteur de viewport `100svh` (avec repli `100vh`) et ne défile plus lui-même.
- La carte d'accueil est une colonne de hauteur fixe limitée au viewport utilisable.
- Le texte d'introduction, les nouvelles et les explications sont regroupés dans `.welcome-content`, seule zone qui défile.
- Les trois actions sont sorties de cette zone dans un pied de fenêtre indépendant `.welcome-actions`, toujours visible et avec des cibles tactiles d'au moins 44 px.
- Sur petit écran, les actions sont présentées en pleine largeur, l'une sous l'autre. Le bouton « Entrer dans le village » ne dépend donc plus du défilement du long texte.
- Le contenu pédagogique et les trois actions sont conservés ; aucune règle de jeu, donnée de sauvegarde, économie ou mécanique moteur n'a été modifiée.

## Tests
- Le premier passage de la nouvelle suite a révélé une assertion de test mal écrite (expression régulière sur la structure HTML), pas un défaut dans le rendu.
- Assertion corrigée pour vérifier explicitement l'ordre des deux zones.
- Suite complète GitHub Actions #52170328125 sur le SHA exact `3a4e9a91d6683a07c55bcbd0a4b068b80e64441c` : **460 réussis / 0 échec / 0 ignoré**.
- Le test « welcome introduction scrolls independently while its actions remain pinned above mobile browser controls » est passé.

## Déploiement
- Render confirme **LIVE** pour le commit `3a4e9a91d6683a07c55bcbd0a4b068b80e64441c` sur la branche publiée `develop/bloc1-v136`.

## Vérification utilisateur encore nécessaire
- Le test CI valide la structure et les règles CSS, pas la géométrie réelle du Safari sur l'iPhone de l'utilisateur. La validation finale est de recharger le site et de vérifier que les trois boutons restent visibles en bas tandis que le texte défile au-dessus.
- Si le navigateur conserve une ancienne version, fermer l'onglet puis rouvrir l'URL est préférable à une simple actualisation.

## Périmètre
- Bloc 1 uniquement ; Bloc 2 non commencé.
- Pourcentage officiel inchangé : aucune tâche fonctionnelle pondérée n'est déclarée terminée sur cette seule correction ergonomique.
- Aucun coût, paiement, abonnement ou paramètre de facturation touché.
