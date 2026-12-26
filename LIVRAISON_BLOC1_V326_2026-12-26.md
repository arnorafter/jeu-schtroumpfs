# Livraison V326 — construction de l'infirmerie limitée aux résidents présents

Date : 26 décembre 2026  
Périmètre : Bloc 1 — Personnages et économie.

## Correction

La décision de construire une infirmerie tenait compte de tous les habitants enregistrés, y compris ceux déjà partis en expédition et ceux mis en quarantaine pour identité dupliquée. Cela pouvait déclencher une dépense de 7 bois et 3 fibres pour une personne qui ne pouvait pas bénéficier du service du village.

`startAIConstruction` normalise désormais les identités avant le diagnostic médical et ne considère que les habitants présents, non conflictuels, pour déclencher une construction d'infirmerie. Le niveau de santé global du village continue, lui, de déclencher la réponse médicale comme auparavant.

## Tests ajoutés

`ai_construction_medical_presence.test.js` :
- un résident malade en expédition ne déclenche pas la construction et ne consomme aucune ressource ;
- un résident malade présent dans le village déclenche toujours la construction prévue, au coût validé de 7 bois et 3 fibres.

## Validation

Commit moteur : [e86f78c0a8cd8b428441ffbfb8d5a3228badff94](https://github.com/arnorafter/jeu-schtroumpfs/commit/e86f78c0a8cd8b428441ffbfb8d5a3228badff94).

GitHub Actions n'a pas encore retourné de workflow associé à ce SHA lors du contrôle. **Validation CI en attente : les tests ne sont pas déclarés réussis et la tâche n'est pas clôturée.**

## Fichiers

- `engine.js` — filtre des résidents présents et identités valides.
- `ai_construction_medical_presence.test.js` — deux tests de comportement.
- `LIVRAISON_BLOC1_V326_2026-12-26.md` — ce rapport.
- `SUIVI/AVANCEMENT_HORAIRE.md` — entrée de suivi.

## Avancement métier

Aucun pourcentage modifié. Dernière base cohérente connue : 438 tâches, 340 terminées, 18 en cours, 80 à faire ; 79,6803652968 %. Aucun changement des règles économiques validées, aucun début du Bloc 2.

## Suite

Obtenir la validation GitHub Actions du SHA moteur exact, corriger toute régression, puis poursuivre la simulation des décisions de construction et des réserves des trois factions.


## Validation GitHub Actions — confirmée

La suite complète a été exécutée sur le commit moteur exact `e86f78c0a8cd8b428441ffbfb8d5a3228badff94` : [workflow #51983947061](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51983947061), job `full-node-test-suite` SUCCESS. Le journal confirme le checkout de ce SHA et les deux nouveaux tests (tests 13 et 14) réussis. Résultat : **326 tests, 326 réussis, 0 échec, 0 ignoré**.

La suite ciblée des régressions d'affectation/repos [#51983947070](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51983947070) est également SUCCESS.
