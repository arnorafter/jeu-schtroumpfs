# Livraison Bloc 1 — V500 — validation stricte des entrées démographiques

Date : 31 décembre 2026.

## Référence V499
- Workflow #594 : SUCCESS ; tests ciblés IA 11/11 PASS ; suite complète 665/665 PASS.
- Commit testé : `139ee94546291a46982d46a8c7f552c7050fd34c`.

## Travail V500
- Correction dans `engine.js` : `processPopulationGrowth` accepte un nombre entier sûr ou une chaîne ne contenant que des chiffres (espaces extérieurs tolérés). Les booléens, tableaux, objets, null, chaînes décimales et chaînes avec signe ne sont plus acceptés par coercition implicite.
- Tests mis à jour dans `population_growth_month_validation.test.js` : vérification des valeurs rejetées et conservation du comportement de la chaîne numérique valide.
- Commit moteur : `8d68233827bbb1486070b7f89dc1df35f7fe7b60`.
- Commit tests : `60ec8ab1226244cfee6fd75533b2233114e1260b`.
- Workflow complet #596, run `52957935552`, lancé sur le commit test `60ec8ab1226244cfee6fd75533b2233114e1260b`. Statut initial : IN_PROGRESS. Deux exécutions (#596 et #597) ont ensuite révélé un défaut de regex : le motif contenait deux antislashs et rejetait une chaîne numérique valide. Le moteur a été corrigé dans le commit `95ec82ba04d499513244a565207853e97ab1636b`. La suite complète #598 est en cours sur ce commit.
- Workflow mis à jour pour afficher l'inventaire exact des fichiers de test exécutés (commit `4bec142b1ff01a4d7b24539aef28fcf7f5172ff7`).

## Périmètre
- Aucun changement des coûts, rendements, coefficients, délais ou seuils de jeu.
- Progression officielle inchangée ; Bloc 2 non commencé.
- Aucune dépense ou activation de facturation.

Prochaine action : vérifier les logs et la conclusion du workflow #596, puis corriger et relancer si nécessaire.

Workflow : https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52957935552


## Diagnostic et correction CI
- Runs #596 et #597 : 666 tests, 665 PASS, 1 FAIL. Le test concerné vérifiait la chaîne numérique `' 24 '`.
- Cause : expression régulière échappée deux fois dans le fichier source. Correction du motif publiée dans `engine.js` au commit `95ec82ba04d499513244a565207853e97ab1636b`.
- Workflow complet #598 : https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52958050854 — IN_PROGRESS au relevé.
- Le workflow CI affiche désormais le SHA testé et l'inventaire des tests (commit `00c2ad050a3c3318966c5a2b9cf970df9c1e3895`).


## Résultat de validation V500
- Workflow #598 / run `52958050854` : **SUCCESS**.
- Tests ciblés IA : **11/11 PASS**. Suite complète : **666/666 PASS, 0 FAIL** ; 146 fichiers de test découverts.
- Commit code/test validé : `95ec82ba04d499513244a565207853e97ab1636b`.
- Workflow #599 / run `52958079969` : validation supplémentaire du commit CI `00c2ad050a3c3318966c5a2b9cf970df9c1e3895`, en cours au moment de ce relevé.
- L'échec précédent était un défaut de regex, corrigé puis revalidé avec la suite complète.


## Revalidation CI finale
- Workflow #599 / run `52958079969`, job `163963908243` : **SUCCESS**.
- SHA de la branche testé : `00c2ad050a3c3318966c5a2b9cf970df9c1e3895`.
- Le log confirme explicitement le SHA testé, 146 fichiers de test, tests ciblés IA 11/11 PASS et suite complète 666/666 PASS, 0 FAIL.
