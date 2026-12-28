# Livraison Bloc 1 — V402 : restauration du harnais de tutoriels

Date : 28 décembre 2026  
Branche : `develop/bloc1-v136`

## Problème rencontré
Les modifications successives du harnais de `contextual_tutorials.test.js` avaient laissé des blocs de tests orphelins et répétés. Les journaux CI ont identifié des erreurs de syntaxe précises ; les runs correspondants sont restés en échec et n'ont pas été présentés comme des validations.

## Correction
- Restauration du fichier depuis le dernier jalon propre validé V399 (`6cf0543d0c3963063b5f510daaac1071e87f9803`).
- Réapplication ciblée de la dépendance `stopCharacterVoice` dans le test de `tutorialOnce/continueTutorial`.
- Ajout d'une assertion vérifiant que la poursuite du tutoriel interrompt la narration exactement une fois.
- Contrôle du fichier final : 11 tests uniques, sans duplication de blocs.

## Validation
- Commit testé : `b2fb240b2e31516e4cf73ad8dae7f292119840aa`.
- Workflow [#52290709438](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52290709438) : **SUCCESS — 486/486**, 0 échec, 0 annulation, 0 ignoré.
- Le journal de workflow confirme le checkout du SHA exact.

## Périmètre
Bloc 1 uniquement. Bloc 2 non commencé. Aucune règle économique, donnée de sauvegarde ou valeur de progression officielle modifiée. Aucune dépense ni modification de facturation.

## Vérification complémentaire de la suite complète

- Run #52290868029 : **SUCCESS — 486/486** sur le SHA exact `2b5488e988117019a2457415bdce79aa1a200a2a` ; le journal TAP confirme 0 échec, 0 annulation et 0 test ignoré.
- La branche a ensuite avancé jusqu'au SHA `6fc3c572913ab8fc7292b260ea66948389a11224`, avec des changements additionnels dans `index.html` et `contextual_tutorials.test.js`. Pour ce SHA actuel, les workflows ciblés #52291010361 (provisions animaux) et #52291010440 (recherche active) sont SUCCESS ; la suite complète #52291010308 est encore IN_PROGRESS au dernier contrôle. Ne pas confondre la réussite sur le SHA précédent avec la validation finale de la tête actuelle.

## Validation finale sur la tête corrigée

- Run full-suite [#52291244406](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52291244406), SHA exact testé `eddd9eccbe6eb0aa13491f57e6629ed9bd220801` : **SUCCESS — 487/487**, 0 échec, 0 annulation, 0 ignoré. Le journal du job Node.js 22 confirme le résumé TAP.
- Cette exécution inclut les corrections des trois tests de narration personnage signalés par le run #52291010308 (483/486) : assertion statique du sélecteur alignée sur le helper partagé `stopCharacterVoice()`, et injection explicite du helper dans les deux tests d'intégration de sélection.
- SHA de tête relevé au moment du compte rendu : `4e4b922e114bcdd0186e481d7e5abd252453d98a`. Le dernier changement postérieur au SHA testé est le présent suivi documentaire ; aucun changement de code applicatif n'a été ajouté après le commit testé.

## Confirmation sur le code et les tests les plus récents

- Après la correction du sélecteur de personnage, un changement additionnel d'une ligne dans `index.html` et quatre lignes de tests dans `welcome_bubble.test.js` a été inclus dans le SHA `4e4b922e114bcdd0186e481d7e5abd252453d98a`.
- La suite complète #52291378972 sur ce SHA exact est **SUCCESS — 487/487**, 0 échec, 0 annulation, 0 ignoré ; journal TAP vérifié.
- La tête de branche actuelle est `21714bc040eb25701d72587b5ff73d90c1dd538e`. La comparaison GitHub confirme que les deux commits postérieurs à `4e4b922e114bcdd0186e481d7e5abd252453d98a` ne modifient que le rapport V402 et le suivi horaire ; aucun code ni test n'a changé après le SHA testé.
