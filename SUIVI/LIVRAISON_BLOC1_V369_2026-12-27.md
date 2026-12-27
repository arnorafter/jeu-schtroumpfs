# V369 — appliquer le retard météo aux expéditions IA

Date : 27 décembre 2026  
Périmètre : Bloc 1 — Personnages et économie uniquement.

## État réel avant intervention

- Dépôt public : `arnorafter/jeu-schtroumpfs`.
- Branche : `develop/bloc1-v136`.
- Tête vérifiée avant intervention : `1ee5b0e4056e9ca76775e405bf2a1708b4d80c0c`.
- Suivi V368 et référentiel Bloc 1 relus.
- La suite complète de la livraison précédente était verte.

## Écart corrigé

Le jeu joueur appliquait déjà un mois de retard lorsque la météo ralentissait suffisamment un itinéraire. Les expéditions IA ne faisaient pas cette estimation : elles prenaient la météo en compte pour le risque d'incident, mais pas pour la durée réelle du trajet. Les deux côtés ne suivaient donc pas la même règle.

## Modification

Dans `engine.js`, `advanceAIMissions` applique maintenant le même seuil de retard météo que le jeu joueur (15 jours) :
- calcule la durée révisée avec `routeEstimate` ;
- ajoute un mois au compteur une seule fois ;
- sécurise d'abord la ration animale supplémentaire ;
- si les provisions manquent, ne prolonge pas l'échéance et ne débite rien ;
- `weatherDelayApplied` empêche de répéter le même retard météo.

Aucun coefficient de vitesse, coût alimentaire ou tarif d'espèce n'a été changé.

## Tests ajoutés

Deux tests couvrent les expéditions IA :
1. Le mauvais temps prolonge le trajet si la ration du compagnon est disponible, avec débit exact.
2. Sans ration supplémentaire, le trajet n'est pas prolongé et les provisions existantes restent intactes.

## Validation finale — commit exact

Commit testé : `c806e279a4b61694e60f9be6ae3fb661ad29764b`. Les journaux GitHub confirment le checkout de ce SHA pour chaque validation.

- Suite complète [#52135601761](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52135601761) : SUCCESS, **449/449**, 0 échec, 0 ignoré.
- Provisions expéditions [#52135601595](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52135601595) : SUCCESS, **44/44**, 0 échec, 0 ignoré.
- Régressions affectations/repos [#52135601590](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52135601590) : SUCCESS, **265/265**, 0 échec, 0 ignoré.
- Identité mensuelle [#52135601679](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52135601679) : SUCCESS, **77/77**, 0 échec, 0 ignoré.

## Fichiers modifiés

- `engine.js`
- `animal_mission_lifecycle.test.js`
- `SUIVI/LIVRAISON_BLOC1_V369_2026-12-27.md`
- `SUIVI/AVANCEMENT_HORAIRE.md`

## Avancement et garde-fous

- Pourcentage officiel du Bloc 1 inchangé : cette correction de cohérence n'est pas comptée comme une tâche métier clôturée.
- Bloc 2 non commencé.
- Paramètres et coûts gelés conservés.
- Aucune dépense ni modification de facturation.

## Suite

Auditer la cohérence du retour des expéditions et de la libération des compagnons après plusieurs incidents successifs, pour les trois factions et les anciennes sauvegardes.
