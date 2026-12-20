# Livraison Bloc 1 — exécution reproductible des régressions ciblées (V140)

Date : 20 décembre 2026
Branche : `develop/bloc1-v136`
Périmètre : Bloc 1 — Personnages et économie exclusivement.

## Ajout

Ajout de `.github/workflows/bloc1-regressions.yml` pour exécuter sous Node.js 22 les tests ciblés :
- `effective_job_legacy_contract.test.js`
- `invalid_legacy_job_rest_behavior.test.js`
- `weather_forced_rest_fatigue.test.js`
- `legacy_job_rest_health_recovery.test.js`

Le workflow se déclenche sur les modifications des fichiers concernés dans la branche Bloc 1 et peut aussi être lancé manuellement.

## État de validation au relevé

- Fichier de workflow présent sur la branche.
- Aucune exécution GitHub Actions n'était encore visible dans l'API des exécutions au moment du contrôle (0 exécution retournée).
- Les tests ne sont donc pas déclarés exécutés ni PASS.
- Le déploiement Render du commit de workflow est LIVE ; il publie le site statique et ne constitue pas une preuve d'exécution des tests.
- Aucun statut de tâche du classeur n'est modifié et aucun point d'avancement n'est acquis par le seul ajout du workflow.
- Aucun test navigateur ou iPhone n'est revendiqué.

## Suite

Obtenir une exécution réelle du workflow puis examiner les résultats. Si aucune exécution n'apparaît, vérifier l'autorisation GitHub Actions du dépôt. Continuer ensuite l'audit des lecteurs d'affectation brute dans les soins, missions, sauvegardes et interface. Bloc 2 non commencé.
