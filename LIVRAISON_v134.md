# Livraison V134 — Prototype V3.55

Date : 18 décembre 2026
Périmètre : Bloc 1 — Personnages et économie exclusivement. Bloc 2 non commencé.
Base : V133 / Prototype V3.54.

## Objectif de consolidation

Les versions précédentes ont corrigé plusieurs manifestations du même problème de compatibilité : les affectations legacy absentes ou inconnues. Le risque restant était la duplication de la règle « poste inconnu = repos » entre le moteur, l'interface et le contrôleur de vérification. Ces copies pouvaient diverger à nouveau lors d'une évolution des postes.

## Consolidation du contrat d'affectation

- Le moteur expose maintenant `SmurfEngine.effectiveJob(person)` comme source unique de résolution des postes.
- Le moteur continue d'utiliser la même fonction en interne pour le cycle mensuel, les missions, la météo, la récupération et les conseils de réaffectation.
- `canWork(person)` utilise désormais le poste effectif en valeur par défaut ; un ancien poste inconnu suit donc le comportement de `rest` même lorsqu'un appelant ne fournit pas explicitement un métier.
- `index.html` et `controller.check.js` délèguent à l'API du moteur et ne maintiennent plus leur propre liste blanche de postes.
- La valeur brute sauvegardée n'est jamais réécrite automatiquement. Une réaffectation reste une décision explicite du joueur.

Aucun poste valide, rendement, coefficient, plafond collectif de 60 %, bonus noirs (+8 % bois / +6 % fibres), ni règle économique validée n'a été modifié.

## Tests et contrôles

- 100 fichiers `*.test.js` exécutés individuellement : 100 PASS, 0 FAIL, 0 TIMEOUT.
- 81 sous-tests TAP déclarés par les suites `node:test` : 81 PASS, 0 FAIL, 0 skipped. Les autres fichiers utilisent des assertions directes et terminent également avec le code de sortie 0.
- Campagne économique complémentaire `economic_robustness_v76.test.js` : 45 scénarios × 600 mois = 27 000 mois simulés ; aucun mois de pénurie alimentaire, rupture de stock bois/fibres ou manque alimentaire animal. Le stock minimum de bois observé descend à 0,396 unité : marge à surveiller, sans modifier les règles ni les coefficients.
- Nouveau test `legacy_job_single_source_contract.test.js` : poste valide/legacy, API moteur, délégation UI/contrôleur, `canWork` par défaut, conseil alimentaire non-mutant.
- Test `legacy_job_ui_consistency.test.js` mis à jour pour empêcher le retour de listes blanches dupliquées.
- Contrôles syntaxiques : `engine.js`, `controller.check.js`, `sw.js` et script intégré de `index.html` : PASS.
- Cache PWA : `foret-schtroumpfante-v77` ; titre prototype V3.55.

Limite : le smoke test Playwright navigateur a été tenté mais la navigation locale est bloquée par l'environnement (`ERR_BLOCKED_BY_ADMINISTRATOR`). Aucun test interactif Safari iOS/PC n'est revendiqué.

## Suivi officiel

Le registre détaillé reste strictement inchangé : 428 tâches, 333 terminées, 18 en cours et 77 à faire. Aucune tâche fonctionnelle complète n'est clôturée par cette consolidation ; progression pondérée nouvellement acquise : 0,00 point. Avancement officiel : 79,9065 %.

Bloc 1 reste le seul bloc travaillé et prioritaire. Bloc 2 non commencé.
