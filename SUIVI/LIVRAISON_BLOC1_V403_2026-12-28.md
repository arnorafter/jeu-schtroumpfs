# Livraison Bloc 1 — V403 : cycle de vie des contrôles de narration

Date : 28 décembre 2026  
Branche : `develop/bloc1-v136`

## Correctif livré
- Le changement de personnage passe par `stopCharacterVoice()` pour annuler l'ancienne synthèse avant de démarrer la nouvelle.
- Les contrôles de l'ancienne narration sont restaurés : statut vide et libellé initial du bouton.
- La narration active est suivie par un contexte de contrôle unique. Les callbacks tardifs d'une voix remplacée sont ignorés.
- Les erreurs tardives d'une lecture annulée ne produisent plus de popup parasite.

## Tests ajoutés ou adaptés
- Arrêt vocal : annulation navigateur, effacement du narrateur, suppression de la référence active, nettoyage du statut et restauration du bouton.
- Changement de personnage : ordre arrêt → nouveau dialogue.
- Changement de panneau : nettoyage de l'ancien statut et bouton, maintien du nouveau statut, rejet des événements tardifs, absence de popup d'erreur parasite.
- Assertion structurelle mise à jour pour refléter l'utilisation de la routine partagée.

## Validation
- Commit applicatif exact testé : `4e4b922e114bcdd0186e481d7e5abd252453d98a`.
- Workflow [#52291378972](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52291378972) : **SUCCESS — 487/487**, 0 échec, 0 annulation, 0 ignoré.
- Le SHA du checkout a été confirmé dans les logs.
- Une tentative précédente (#52291077623) a échoué à cause d'une assertion obsolète du test ; elle a été corrigée, puis toute la suite a été relancée.

## Périmètre
Bloc 1 uniquement. Bloc 2 non commencé. Aucune règle économique, donnée de sauvegarde ou valeur de progression officielle modifiée. Aucune dépense ni modification de facturation.
