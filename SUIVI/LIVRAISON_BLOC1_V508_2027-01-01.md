# Livraison Bloc 1 — V508 — validation stricte du registre de provisions animales

Date : 1er janvier 2027  
Branche : `develop/bloc1-v136`  
Commit moteur : `d87517b747eff672ff92ffc1cead7753e48e531d`  
Commit test : `60584cdd8b3f9273191c0a7f5dce8a1da7236801`

## Travail réalisé

Dans `chargeExpeditionAnimalExtension()`, le registre de provisions rejetait déjà plusieurs agrégats invalides, mais pouvait accepter un total explicite égal aux seules provisions animales alors que les provisions d'équipe étaient également enregistrées. Cela permettait à un état sauvegardé incohérent de passer la validation avant un débit.

La validation exige désormais que le total couvre toujours la somme des provisions d'équipe et animales ; lorsqu'un total explicite est présent, il doit correspondre à cette somme à 0,01 près. Le rejet intervient avant toute modification du stock alimentaire ou du registre.

## Test ajouté

Dans `animal_mission_lifecycle.test.js`, un test construit une mission avec provisions d'équipe = 4, provisions animales = 1 et total déclaré = 1. Il vérifie le motif `invalid_provision_ledger` et l'absence de tout débit ou mutation.

## Fichiers modifiés

- `engine.js`
- `animal_mission_lifecycle.test.js`

Le workflow `.github/workflows/full-suite.yml` a été déclenché automatiquement par le push du commit de test. Run #53113402302, SHA exact `60584cdd8b3f9273191c0a7f5dce8a1da7236801` : **queued** lors de la rédaction. Aucun succès de test n'est revendiqué à ce stade. Pas de test local revendiqué.

## Avancement

Delta du pourcentage métier : **+0**. Il s'agit d'un durcissement de validation des données, pas de la clôture d'une tâche métier du classeur. Les pourcentages précédents ne sont pas modifiés. Bloc 1 uniquement ; Bloc 2 non commencé.

## Suite

Attendre et vérifier le résultat final du workflow complet sur le SHA exact, puis examiner les journaux. Poursuivre ensuite l'audit des écritures de provisions au lancement, à la prolongation et au retour d'expédition.

Aucune règle de rationnement ni aucun coefficient économique n'a été changé. Aucune dépense, activation de facturation ou modification des paramètres de paiement.
