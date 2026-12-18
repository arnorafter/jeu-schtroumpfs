# V134 — modifications de source à intégrer

Le prototype complet et exécutable est fourni dans l'archive V3.55. Cette note décrit les changements de code portés par cette livraison.

## engine.js

1. L'API publique expose la fonction interne de normalisation déjà utilisée par le moteur :
   - Avant : `const api={previewMonthly,...}`
   - Après : `const api={effectiveJob:assignedJob,previewMonthly,...}`

2. Le paramètre par défaut de `canWork` est normalisé :
   - Avant : `function canWork(person,job=person?.job||'rest')`
   - Après : `function canWork(person,job=assignedJob(person))`

## index.html et controller.check.js

Remplacer la whitelist locale :

```js
function effectiveJob(p){
  const valid=['gardener','gatherer','builder','healer','scout','rest','cook','artisan','steward','guard'];
  return valid.includes(p?.job)?p.job:'rest'
}
```

par l'adaptateur partagé :

```js
function effectiveJob(p){
  return window.SmurfEngine?.effectiveJob(p)??'rest'
}
```

Le moteur est chargé avant le script principal dans index.html.

## sw.js et tests

- Cache : `foret-schtroumpfante-v76` → `foret-schtroumpfante-v77`.
- Assertions de cache correspondantes mises à jour dans les tests de prévision, production expédition et sauvegardes.
- `legacy_job_ui_consistency.test.js` renforcé.
- Ajout de `legacy_job_single_source_contract.test.js`.

Aucune règle économique, aucun coefficient validé, aucun poste valide et aucune sauvegarde n'est modifié par migration automatique.
