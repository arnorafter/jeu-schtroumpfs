# Livraison Bloc 1 — V396/V398 : cycle de vie de la narration d’introduction

Date : 28 décembre 2026  
Branche : `develop/bloc1-v136`

## Changements livrés
- Le lecteur vocal retombe sur `document` lorsque le déclencheur ne trouve aucun panneau avec `closest()`, ou ne possède pas cette méthode.
- La fermeture de la planche d’accueil appelle systématiquement `stopCharacterVoice()`.
- L’arrêt vocal annule la synthèse si la méthode du navigateur est disponible, puis efface `window.currentNarrator` pour empêcher la réutilisation accidentelle d’une ancienne réplique.
- La routine d’arrêt est protégée lorsqu’aucun objet `window` n’existe.

## Tests
- `narration_scope_fallback.test.js` couvre le retour nul de `closest()`, l’absence de méthode `closest`, ainsi que l’absence de région de statut accessible.
- `welcome_bubble.test.js` vérifie la fermeture de l’introduction pendant une narration et l’annulation effective de la synthèse avec effacement du contexte du personnage.
- Les erreurs intermédiaires de CI ont été corrigées : dépendance d’arrêt manquante dans les anciens harnais de fermeture, puis fragment de test dupliqué et mal formé. Aucun échec n’est masqué.

## Validation finale
- **Commit applicatif exact testé :** `232c3fd3fbc3db587d976201cd68ac939eaaae04` (SHA du checkout confirmé dans les logs).
- **Suite complète** [workflow #52275866278](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52275866278) : SUCCESS, **483/483**, 0 échec, 0 annulation, 0 ignoré.
- **Régressions affectations/repos** [#52275866220](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52275866220) : SUCCESS.
- **Provisions expéditions** [#52275866214](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52275866214) : SUCCESS.
- **Validation recherche active** [#52275866233](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52275866233) : SUCCESS.

## Périmètre
Bloc 1 uniquement. Bloc 2 non commencé. Aucune règle économique, sauvegarde ou valeur de progression officielle modifiée. Aucune dépense ni modification de facturation.
