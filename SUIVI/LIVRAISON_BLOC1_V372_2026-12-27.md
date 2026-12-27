# V372 — refuser la libération d'un compagnon sans mission propriétaire active

Date : 27 décembre 2026  
Périmètre : Bloc 1 — Personnages et économie.

## État réel avant intervention
- Branche : `develop/bloc1-v136`.
- Tête vérifiée : `11aeacf3c9b7ab875e7112f4feafd3e19eac0466`.
- Suivi horaire, référentiel Bloc 1 et rapport V371 relus.

## Correction
Le moteur vérifiait que l'animal portait le bon identifiant de mission, mais pas que la mission active correspondante le référençait encore. Une réservation orpheline pouvait donc être libérée et subir la fatigue de retour alors qu'aucune mission active ne possédait réellement ce compagnon.

`releaseAnimalFromMission` vérifie maintenant les deux côtés de la relation pour les retours qui fournissent un identifiant de mission : réservation animale et référence du compagnon dans la mission. Les identifiants canoniques et legacy sont acceptés. Les appels historiques sans identifiant attendu restent compatibles.

## Test ajouté
`animal_mission_lifecycle.test.js` vérifie qu'une réservation orpheline est refusée sans aucune mutation, notamment sans libération ni fatigue.

## Validation GitHub Actions
Commit final testé : `4bb207e31b1a0ac4b11c1a687f41878315949f0c`.
- Suite complète [#52144364960](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52144364960) : SUCCESS, **451/451**, 0 échec, 0 ignoré.
- Affectations/repos [#52144364883](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52144364883) : SUCCESS.
- Identité mensuelle [#52144364920](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52144364920) : SUCCESS.
- Provisions expéditions [#52144364921](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52144364921) : SUCCESS.
- Les quatre workflows ont terminé avec succès sur le SHA final.

## Garde-fous
- Pourcentage officiel inchangé : correctif de robustesse, sans clôture d'une tâche métier.
- Bloc 2 non commencé.
- Aucun tarif, coefficient, provision ou paramètre de faction modifié.
- Aucune dépense ni action de facturation.

## Suite
Tester les relations de réservation lors des restaurations de sauvegardes et retours d'expéditions dans les trois factions, y compris les identifiants legacy et les migrations partielles.
