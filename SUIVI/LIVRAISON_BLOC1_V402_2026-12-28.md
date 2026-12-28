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
