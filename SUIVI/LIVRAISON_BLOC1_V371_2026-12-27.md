# V371 — sécuriser le retour du compagnon d'une expédition joueur

Date : 27 décembre 2026  
Périmètre : Bloc 1 — Personnages et économie.

## État réel avant intervention
- Dépôt public : `arnorafter/jeu-schtroumpfs`.
- Branche : `develop/bloc1-v136`.
- Tête vérifiée avant modification : `9b7430a6bd9605c0dc96634a86c901486eba9bde`.
- Suivi horaire, référentiel Bloc 1 et rapport V370 relus.

## Défaut corrigé
Le retour d'une expédition du joueur appelait `releaseAnimalFromMission` avec le seul identifiant du compagnon. Depuis V370, le moteur sait vérifier l'identifiant de la mission attendue, mais le chemin joueur n'utilisait pas cette protection. Une ancienne mission incohérente pouvait donc encore libérer un animal désormais réservé par une autre mission.

## Modifications
- `index.html` : le retour joueur transmet maintenant aussi `m.id` au moteur. Une réservation appartenant à une autre mission reste intacte.
- `player_expedition_production_wiring.test.js` : le contrat du retour joueur vérifie explicitement la transmission de l'identifiant de mission, en plus de la libération de l'équipe et du nettoyage de la mission.

Aucun coût, tarif, coefficient économique, règle de provision ou paramètre de faction n'a été changé.

## Validation GitHub Actions
Commit final testé : `3d14a4e12a692f8be4fa2ba29cee8aab163c6e15`.
- Suite complète [#52136964895](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52136964895) : SUCCESS, **450/450**, 0 échec, 0 ignoré.
- Régressions affectations/repos [#52136964783](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52136964783) : SUCCESS, **266/266**, 0 échec, 0 ignoré.
- Les deux workflows ont terminé sur le SHA final ci-dessus. Les exécutions déclenchées par le commit intermédiaire `e662a34228e1d5db0107c0dee957be260f9d605a` ont également réussi ; la validation retenue est celle du commit final.

## Avancement et garde-fous
- Pourcentage officiel inchangé : correctif de robustesse et contrat de non-régression, sans clôture d'une tâche métier du référentiel.
- Bloc 2 non commencé.
- Historique du suivi conservé.
- Aucune dépense ni modification de facturation.

## Prochaine priorité
Auditer les chemins d'annulation et de retour après incidents successifs, y compris les réservations de l'équipe joueur, puis étendre les tests de restauration aux trois factions sans modifier les règles gelées.
