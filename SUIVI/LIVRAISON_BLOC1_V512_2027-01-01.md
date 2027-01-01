# V512 — validation des durées de prolongation d'expédition

Date : 1er janvier 2027  
Branche : `develop/bloc1-v136`

## Défaut corrigé

`chargeExpeditionAnimalExtension()` acceptait une durée négative en la ramenant silencieusement à zéro, puis renvoyait un succès sans débit. Une durée négative est une entrée invalide, pas une prolongation de durée nulle.

Le moteur rejette maintenant toute durée non finie ou négative avec `{ok:false, reason:'invalid_duration'}`. Les durées nulles restent un no-op valide ; les durées positives conservent leur arrondi au mois supérieur. Aucun coefficient de ration ni règle de provisions n'a été changé.

## Test ajouté

Dans `animal_mission_lifecycle.test.js`, le test « animal extension rejects negative durations without changing food or mission ledgers » couvre les valeurs `-1` et `"-0.5"`. Pour chacune, il vérifie le motif de rejet et l'absence de toute mutation du solde alimentaire ou du registre de mission.

## Fichiers et commits

- `engine.js` — commit moteur `722d5aa33be018db193ff1e788c3218998d3c2d9`.
- `animal_mission_lifecycle.test.js` — commit test `3bd72326a0e2621a31db976361728f7c4296ae69`.

## CI

Les workflows push déclenchés sur le SHA exact du test `3bd72326a0e2621a31db976361728f7c4296ae69` :
- suite complète #53138549818 ;
- provisions animales #53138549820 ;
- identité mensuelle #53138549823 ;
- régressions Bloc 1 #53138549836.

Au moment de la rédaction, ces quatre runs sont en état `queued`. Aucun résultat de test final n'est revendiqué. La suite ciblée provisions sur le commit moteur `722d5aa33be018db193ff1e788c3218998d3c2d9` (run #53138545742) est terminée en SUCCESS ; les autres workflows de ce SHA restent en cours ou en attente.

## Avancement

Delta de tâche métier : **+0**. Cette correction de robustesse ne clôture pas à elle seule une tâche métier du référentiel. Score conservé à **82,02 %** (72 terminées, 2 en cours, 15 à faire sur 89). Bloc 1 uniquement ; Bloc 2 non commencé.

## Suite

Attendre les quatre workflows du SHA exact, consulter leurs conclusions et journaux, corriger toute régression éventuelle, puis reprendre la réconciliation comptable des provisions initiales, prolongations, cycle mensuel et retour.

Aucune dépense, activation de facturation ou modification des paramètres de paiement.
