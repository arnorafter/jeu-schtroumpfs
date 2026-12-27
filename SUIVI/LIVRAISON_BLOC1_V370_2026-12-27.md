# V370 — empêcher une ancienne expédition de libérer le compagnon d'une autre mission

Date : 27 décembre 2026  
Périmètre : Bloc 1 — Personnages et économie.

## État réel avant intervention

- Dépôt public : `arnorafter/jeu-schtroumpfs`.
- Branche vérifiée : `develop/bloc1-v136`.
- Tête vérifiée au début : `195b3682a7a4269935085fa75756585bd451643e`.
- Suivi V369 et référentiel du Bloc 1 relus.
- V369 avait déjà aligné le retard météo des expéditions IA sur celui du joueur, avec ration complémentaire contrôlée.

## Défaut corrigé

Lors du retour d'une expédition, le moteur libérait le compagnon uniquement à partir de l'identifiant animal conservé dans la mission. Sur une sauvegarde incohérente ou ancienne, une mission terminée pouvait encore pointer vers un animal désormais réservé à une autre mission. La libération sans contrôle pouvait alors annuler la réservation active et appliquer de la fatigue au mauvais moment.

## Modification

Dans `engine.js` :
- `releaseAnimalFromMission` accepte désormais l'identifiant attendu de la mission ;
- lorsque l'appel vient du retour d'expédition, le moteur vérifie que l'animal est toujours réservé par cette mission précise ;
- si l'identifiant de mission ne correspond pas, aucune libération ni fatigue de retour n'est appliquée ;
- les autres règles de libération et les identifiants legacy restent inchangés.

## Test ajouté

Dans `animal_mission_lifecycle.test.js`, un test crée une ancienne mission terminée qui référence un compagnon désormais réservé à une seconde mission. Il vérifie que le retour de la première mission ne libère pas l'animal, ne modifie pas sa fatigue et ne supprime pas la seconde mission.

## Validation GitHub Actions — commit exact

Commit moteur : `3d933fda9a94f14b6f5be90ba12a49db196ddcda`.  
Commit final testé : `28ebfd08577ba1c57e6bd8560bf7d5f1abf5a14b`.

Les journaux confirment le checkout du SHA final exact pour chaque validation :

- Suite complète [#52135973560](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52135973560) : SUCCESS, **450/450**, 0 échec, 0 ignoré.
- Provisions expéditions [#52135973568](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52135973568) : SUCCESS, **45/45**, 0 échec, 0 ignoré.
- Identité mensuelle [#52135973581](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52135973581) : SUCCESS, **78/78**, 0 échec, 0 ignoré.
- Affectations et repos [#52135973542](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52135973542) : SUCCESS, **266/266**, 0 échec, 0 ignoré.
- Identité animale ciblée #52135968761 : SUCCESS sur le commit moteur.

## Avancement et garde-fous

- Pourcentage officiel du Bloc 1 inchangé : correctif de robustesse des sauvegardes, sans clôture d'une tâche métier du référentiel.
- Bloc 2 non commencé.
- Aucun coefficient économique ni tarif d'espèce modifié.
- Aucune dépense ni modification de facturation.

## Suite

Poursuivre les contrôles d'intégrité des missions et compagnons dans les sauvegardes des trois factions, puis étendre l'audit aux retours d'expéditions joueur et aux scénarios d'incidents successifs.
