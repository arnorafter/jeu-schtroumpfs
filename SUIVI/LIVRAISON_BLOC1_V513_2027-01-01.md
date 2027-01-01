# V513 — compléter le contrat des durées d'extension animale

Date : 1er janvier 2027  
Branche : `develop/bloc1-v136`  
Périmètre : Bloc 1 — Personnages et économie uniquement.

## Travail effectué

Ajout dans `animal_mission_lifecycle.test.js` d'un test couvrant deux cas complémentaires de `chargeExpeditionAnimalExtension()` :
- durée exactement nulle : résultat sans débit et sans mutation du solde alimentaire ni du registre de provisions ;
- durée positive fractionnaire de 0,1 mois : arrondi à un mois, débit de 0,5 nourriture pour le compagnon écureuil et mise à jour cohérente des provisions animales et totales.

Le test ne modifie aucune règle du moteur, aucun coefficient et aucune donnée de jeu.

## Fichier et commit

- `animal_mission_lifecycle.test.js`
- Commit : `37a29260418455b7da7ff36df3dd6e2d6619e4a2`

## Validation

- Aucun test local n'est revendiqué ; validation effectuée sur GitHub Actions.
- Sur le SHA exact `37a29260418455b7da7ff36df3dd6e2d6619e4a2` : suite complète #53145226790 **SUCCESS**, régressions Bloc 1 #53145226757 **SUCCESS**, identité mensuelle #53145226716 **SUCCESS**, provisions animales #53145226767 **SUCCESS**.
- Les quatre runs ont checkouté le SHA exact ; Node.js 22 et les étapes de test sont terminés en succès. Le job complet confirme l'exécution de tous les fichiers de test.

## Contrôle précédent V512

Les quatre workflows déclenchés sur le SHA exact `3bd72326a0e2621a31db976361728f7c4296ae69` sont désormais terminés en SUCCESS :
- suite complète #53138549818 ;
- provisions animales #53138549820 ;
- identité mensuelle #53138549823 ;
- régressions Bloc 1 #53138549836.

## Avancement et suite

Delta de tâche métier : +0. Score inchangé à 82,02 % (72 terminées, 2 en cours, 15 à faire sur 89). Bloc 1 toujours en cours ; Bloc 2 non commencé.

Prochaine étape : confirmer les workflows sur le SHA V513, puis poursuivre la réconciliation des provisions d'expédition au lancement, à la prolongation, au cycle mensuel et au retour.

Aucune dépense, activation de facturation ou modification des paramètres de paiement.
