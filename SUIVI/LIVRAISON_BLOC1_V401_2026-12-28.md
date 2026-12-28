# V401 — réparer le harnais de tutoriels contextuels · 28 décembre 2026

## État initial vérifié
- Branche publiée : `develop/bloc1-v136`.
- Tête vérifiée au début : `52e0a5764edeb05ddb13eecd0e10d9855401fe1e`.
- README, `SUIVI/AVANCEMENT_HORAIRE.md`, rapport V400, `index.html`, `welcome_bubble.test.js` et `contextual_tutorials.test.js` relus.
- La CI V400 #52286330864 a échoué sur SHA `114773628f2708291ccc8677a980786e2d080cc6` : 475/476 tests. Le journal identifie `contextual_tutorials.test.js` avec `SyntaxError: Unexpected token ','`, dû à un fragment de harnais orphelin (lignes 220–223 de la version testée).

## Correction effectuée
- Suppression du fragment de test orphelin qui était resté après un déplacement de bloc.
- Réécriture du préambule et du suffixe transmis à `new Function` avec des chaînes JS contenant les échappements de nouvelle ligne corrects (`\n`), afin de construire un programme syntaxiquement valide.
- Aucun changement dans les règles du tutoriel ni dans le code de jeu `index.html` : cette livraison corrige le harnais de test qui empêchait de vérifier le comportement déjà livré.

## Commits
- Réparation du harnais : `f7132f69a1c41a539754c78a6a7fa941fd921ec2`.
- Correction finale des échappements : `4226a642c0a8507ee769c8d99181fbe084ca10cb`.

## Tests et validation
- Échec précédent documenté : run #52286330864, 475 réussis / 1 échec ; log : `SyntaxError: Unexpected token ','` dans `contextual_tutorials.test.js`.
- Un run automatique #52290108553 a démarré sur le commit intermédiaire `f7132f69a1c41a539754c78a6a7fa941fd921ec2`, pas sur le commit final `4226a642c0a8507ee769c8d99181fbe084ca10cb). Il n'est donc pas une validation du commit final.
- À la vérification, aucun run push n'était associé au SHA final `4226a642c0a8507ee769c8d99181fbe084ca10cb`. Le résultat de validation complète sur ce SHA reste à établir. Ne pas annoncer V401 comme validée avant le run et ses journaux.

## Fichiers
- `contextual_tutorials.test.js` modifié.
- Rapport V401 ajouté.
- Suivi horaire complété par append-only.

## Périmètre
Bloc 1 uniquement. Bloc 2 non commencé. Aucune modification des règles économiques, sauvegardes de jeu ou pourcentages officiels. Aucune dépense, activation de facturation ou modification des paramètres de paiement.

## Prochaine action
Obtenir une exécution full-suite sur le commit final contenant le harnais corrigé et le présent suivi ; vérifier SHA, statut final et résumé TAP. Corriger toute nouvelle erreur avant de poursuivre les scénarios du parcours de première partie.
