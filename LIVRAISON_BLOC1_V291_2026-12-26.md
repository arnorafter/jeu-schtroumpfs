# Validation complète Bloc 1 — V291 — 26 décembre 2026

## Visibilité GitHub
Le dépôt `arnorafter/jeu-schtroumpfs` a été contrôlé par l'API GitHub : `visibility=public`. Il était déjà public ; aucun changement de visibilité n'a été nécessaire.

## Corrections consolidées
- Réservation/libération des animaux : identifiant stable obligatoire ; prise en charge des identifiants historiques `animalId` et des alias `id` / `animalId`.
- Départ d'expédition joueur et IA : transmission de l'identifiant historique si `id` est absent.
- Identités des habitants : conservation d'un enregistrement canonique quand les doublons sont cohérents ; mise en quarantaine de toutes les copies lorsque les données d'identité/mission sont ambiguës ; les parcours manuels refusent les collisions de types (ex. nombre/chaîne).
- Ajustements des tests : bornes de population cohérentes avec le plafond de travail de 60 %, tolérance aux arrondis flottants, prise en compte du rendement de soins et des coûts de maintenance déjà définis. Aucun coefficient économique validé n'a été changé.

## Résultats CI vérifiés
Tous les jobs ci-dessous sont terminés avec conclusion `success` :
- Suite générale Bloc 1 : run [51919090507](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51919090507) — **231 tests, 231 PASS, 0 échec**.
- Identités animales : run [51919090457](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51919090457) — PASS.
- Cycle mission animale et lancement joueur : run [51919090539](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51919090539) — PASS.
- Recherche active et simulation longue : run [51919090442](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51919090442) — PASS.
- Régression identité mensuelle, dernière révision de test : run [51919196754](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51919196754) — **70 tests, 70 PASS, 0 échec**.

La suite générale a été exécutée sur le moteur du commit `c4bf9c0afb765e94c3d0db169ccd09d93783f7b9`. Le commit de tête actuel `96198e69584ddebdd12e659451538903e30c9800` ne contient ensuite qu'une correction de fixture/assertion de test, validée par la suite mensuelle 70/70.

## Publication
- Branche : `develop/bloc1-v136`
- HEAD vérifié : `96198e69584ddebdd12e659451538903e30c9800`
- Render : déploiement correspondant à ce HEAD signalé `LIVE` par l'API Render (`dep-dcnn9kh42hec73cd4pcg`).
- L'URL du jeu reste https://jeu-schtroumpfs.onrender.com/. L'ouverture visuelle directe n'a pas pu être confirmée par le navigateur de contrôle ; le statut LIVE est confirmé par Render.

## Progression officielle et périmètre
Classeur maj69_2 : 438 tâches, 340 terminées, 18 en cours, 80 à faire ; avancement pondéré 79,68036529680366 %. Aucun statut du classeur n'a été clôturé dans cette validation ; delta officiel **+0 point**.

Bloc 1 uniquement. Bloc 2 reste fermé. Aucun changement de visibilité n'a été appliqué puisque le dépôt était déjà public. Aucun frais ni activation de facturation.
