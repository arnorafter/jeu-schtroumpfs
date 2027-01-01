# Livraison Bloc 1 — V506 — validation du solde alimentaire des expéditions IA

Date : 1er janvier 2027  
Branche : `develop/bloc1-v136`

## Travail fonctionnel

Dans `engine.js`, `planAIMission()` rejette maintenant, avant toute mutation, un solde alimentaire explicite non fini ou négatif. Le résultat est `{launched:false,reason:'invalid_food_balance'}`. Les valeurs absentes/nulles gardent leur comportement précédent ; les nombres et chaînes numériques valides restent acceptés.

Le défaut concernait les sauvegardes corrompues : `Infinity` pouvait franchir les réserves alimentaires et produire un solde qui ne représente pas une quantité de nourriture valide.

## Test

Ajout dans `animal_mission_lifecycle.test.js` d'un scénario couvrant `Infinity`, `NaN` et `-1`. Le test vérifie le motif de refus et l'absence de mutation de l'équipe, des missions et du solde.

## Commits

- Test : `e269067957f3631a30539d3d16c48ab035fd87bd`.
- Correction moteur : `2b0183ba771052a3610e7937befff303f0a2fa26`.
- Journal : `f8fd06770242000ea77d0edfa99360ad15033729`.

## Validation CI

Sur le SHA moteur exact `2b0183ba771052a3610e7937befff303f0a2fa26` :

- Provisions animaux #53107738282 : SUCCESS.
- Identité animale #53107738322 : SUCCESS.
- Validation recherche active #53107738301 : SUCCESS.
- Suite complète #53107738330 : en cours à la rédaction.
- Régressions Bloc 1 #53107738310 : en cours à la rédaction.
- Identité mensuelle #53107738367 : en cours à la rédaction.

Le checkout du SHA moteur exact a été confirmé dans les jobs. Aucun résultat final n'est revendiqué pour les trois campagnes encore actives. Les journaux finaux devront être vérifiés avant de considérer V506 validée.

## Progression

- Delta officiel du noyau métier : +0.
- Score source : 80,90 %, inchangé.
- Raison : correction de robustesse utile, mais elle ne clôt pas une des 89 tâches métier ni la tâche transverse complète de la ligne 96.
- Bloc 1 uniquement ; Bloc 2 non commencé.
- Aucune dépense, activation de facturation ou modification des paramètres de paiement.

## Prochain travail

Poursuivre la vérification comptable du cycle des expéditions : provisions au lancement, prolongations, retour, et rapprochement avec le cycle mensuel. Ne pas inventer de règle de remboursement ou de rationnement.
