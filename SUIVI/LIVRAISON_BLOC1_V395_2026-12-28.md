# V395 — retour vocal indépendant des cases BD — 28 décembre 2026

## État initial et défaut constaté
- Branche : `develop/bloc1-v136`.
- V394 confirmé vert : workflow #52244285015, SHA `4db9ee52e3d701cfcae6e101f9fe11f1b015ee36`, 477/477.
- Les cases BD transmettaient bien le bouton déclencheur, mais la zone d'état accessible était placée dans le pied de fenêtre et donc hors du panneau activé. Le libellé du bouton perdait également le nom du personnage.

## Correction
- Une zone `role=status` et `aria-live=polite` propre à chaque case vocale a été ajoutée.
- La fonction de narration cible le statut du panneau sélectionné et restaure le libellé initial du bouton à la fin.
- Le retour d'état est visible sous chaque bouton.
- Les contrats d'introduction et de narration ont été adaptés à la signature réelle avec déclencheur.
- Un test runtime contrôle les états démarrage, lecture et fin sur le bouton de la Schtroumpfette.

## Fichiers et commits
- `index.html`
- `contextual_tutorials.test.js`
- `welcome_bubble.test.js`
- Commit final testé : `01d0c4a9754214a1fa23a79572fc1274a3144265`.

## Validation
- Run #52248049979 : 472 réussis / 5 échecs.
- Run #52261861621 : 477 réussis / 1 échec.
- Les journaux ont permis d'identifier et de corriger les contrats de test obsolètes.
- Run final #52262059861 SUCCESS sur le commit exact : **478/478**, 0 échec, 0 annulé, 0 ignoré.

## Périmètre
Bloc 1 uniquement. Bloc 2 non commencé. Aucune règle économique, donnée de sauvegarde ou valeur de progression officielle modifiée. Aucune dépense ni intervention sur la facturation.
