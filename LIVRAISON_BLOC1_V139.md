# Livraison Bloc 1 — cohérence du repos effectif et de la récupération santé (V139)

Date : 20 décembre 2026
Branche : `develop/bloc1-v136`
Périmètre : Bloc 1 — Personnages et économie exclusivement.

## Constat comparé au moteur réellement publié

Après V138, le moteur utilisait bien `effectiveJob(person)` pour exclure du travail les affectations historiques inconnues, éviter le marquage `forcedRest` et empêcher la fatigue météo des habitants au repos effectif.

Un quatrième point d'appel conservait cependant une lecture de l'affectation brute dans la récupération santé mensuelle :
`(p.job || 'rest') === 'rest'`.

Conséquence : un habitant dont l'affectation historique inconnue est normalisée en repos pour l'économie et la fatigue ne bénéficiait pas de la récupération santé accordée au repos explicite, alors qu'il n'était pas en mission et que le village disposait de nourriture.

## Correction ciblée

- La récupération santé mensuelle utilise désormais `effectiveJob(p) === 'rest'`.
- La valeur historique `p.job` n'est pas réécrite.
- Aucun rendement, coefficient, seuil de fatigue, règle de production ou format de sauvegarde n'a été changé.
- Ajout du test de régression `legacy_job_rest_health_recovery.test.js`, comparant un repos explicite à une ancienne affectation inconnue dans des conditions mensuelles identiques.

## Validation et limites

- Contrôle statique : l'ancien test de condition brute a été remplacé par le contrat partagé de repos effectif.
- Le test de régression est ajouté, mais n'a pas été exécuté : aucun résultat PASS n'est revendiqué.
- La branche ne fournit pas de `package.json` ni de script de test racine dans l'arborescence consultée ; l'exécution reproductible Node reste à faire sur un checkout exact disposant de Node.js.
- Aucun test navigateur ou iPhone n'est revendiqué.
- Cette correction n'autorise la clôture d'aucune tâche du classeur à elle seule. Aucun statut ni pourcentage du classeur n'est modifié.

## Réconciliation des audits précédents

Les audits V2 ont signalé que certains contrats de tests provenaient d'une génération différente et que l'API `effectiveJob` semblait absente de la source alors examinée. L'inspection directe du moteur actuel de la branche montre que `effectiveJob` est désormais exportée. La présente livraison documente le contrôle du code actuel et ne réécrit pas les audits historiques.

## Suite

Exécuter le test V139 avec les tests V137/V138 sur un checkout exact, puis poursuivre la revue des autres lecteurs d'affectation brute dans santé, missions, sauvegardes et interface. Le Bloc 2 reste non commencé.
