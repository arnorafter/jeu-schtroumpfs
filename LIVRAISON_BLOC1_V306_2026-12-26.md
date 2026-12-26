# Livraison Bloc 1 — V306 — 26 décembre 2026

## Arbitrage des projets simultanés sous contrainte de réserves

### Protocole
Les trois partenariats (bleue–noire, bleue–filles, noire–filles) sont soumis aux six permutations possibles de leur ordre dans le registre. Chaque village commence avec 13 bois et 9 fibres. Les réserves protégées restent à 12 bois et 8 fibres.

### Résultats
- Chaque village peut financer au maximum une contribution supplémentaire sans entamer ses réserves.
- Le premier projet éligible du registre prélève une contribution à chacun de ses deux participants.
- Les deux autres projets restent actifs avec `pauseReason='reserve'`, donc reprenables lorsque les ressources le permettront.
- Aucun village ne passe sous 12 bois ou 8 fibres.
- Aucune infrastructure n'est créée pour un projet incomplet.
- Sur les six permutations, chacun des trois projets est premier dans deux ordres sur six et reçoit alors la priorité.

Le comportement actuel est donc déterministe et reproductible, mais l'ordre du registre départage les projets lorsque les réserves limitent les contributions.

### Décision
Aucune modification de moteur ou de règle économique n'est faite dans V306. Une rotation de priorité changerait la règle d'arbitrage ; elle doit être comparée en simulation puis validée explicitement avant activation. Le test garantit dès maintenant que les réserves ne sont jamais entamées et que les projets non financés restent reprenables.

## Validation
- Commit : [9c096f94](https://github.com/arnorafter/jeu-schtroumpfs/commit/9c096f949a3fe7270396ee27cbd2e9cad865948a).
- Suite complète : [GitHub Actions #51929220417](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51929220417) — **299/299 PASS, 0 échec**.
- Régressions ciblées : [GitHub Actions #51929220403](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51929220403) — **240/240 PASS, 0 échec**.
- Render : déploiement `dep-dcnolj3bc2fs73fgjcr0`, **LIVE** sur le SHA testé.
- Aucun test manuel iPhone/Safari revendiqué.

## Avancement et périmètre
Dernière base enregistrée : 438 tâches, 340 terminées, 18 en cours, 80 à faire ; 79,6803652968 %. Delta métier : +0,00 point. Le classeur source `maj69_2` n'a pas été récupéré pour recalcul ; aucune tâche métier n'est clôturée par ce test technique.

Bloc 1 uniquement ; Bloc 2 fermé. Aucun coefficient, coût ou seuil de réserve validé modifié. Aucune dépense ni activation de facturation.

## Prochaine étape
Poursuivre les tests de sauvegarde et reprise sur plusieurs années, puis comparer en simulation la priorité actuelle avec une rotation équitable des projets. La rotation ne sera pas activée sans validation explicite.
