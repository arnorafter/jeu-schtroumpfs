# V515 — garantir l'atomicité d'une prolongation animale non finançable

Date : 2 janvier 2027 — 08h41 (Europe/Paris)  
Branche : `develop/bloc1-v136`  
Périmètre : Bloc 1 — Personnages et économie uniquement.

## État initial vérifié

- HEAD avant modification : `782cfd21024719aa7064b3ab1ec07bc19ec69feb`.
- V514 : `5200fedd31eabad8bc072d9898d4ff2b61f80c6b`.
- Les quatre workflows V514 ont terminé en SUCCESS sur ce SHA exact : provisions animales #53266199064, identité mensuelle #53266198859, régressions Bloc 1 #53266198837, suite complète #53266198885. Les jobs et étapes ont été contrôlés ; le journal provisions confirme 64/64 tests réussis.

## Travail effectué

Ajout dans `animal_mission_lifecycle.test.js` d'un test ciblé : `animal extension rejects insufficient food without partially debiting or mutating provision ledgers`.

Scénario : le coût de prolongation animale est de 0,50 nourriture et le village dispose de 0,49. Le contrat vérifie :
- rejet avec `insufficient_provisions` ;
- coût calculé 0,50 et disponibilité 0,49 ;
- aucune déduction partielle du stock ;
- aucune mutation du registre total, du registre animal, de la mission ou de la réservation.

Cette vérification couvre le caractère atomique du débit économique, distinct des cas de soldes invalides et de durée extrême déjà testés en V514/V513.

## Commit et fichier

- Commit applicatif : `981dda9cb8a7eb3fbe3e1dd7527a0ce901b8e75d`.
- Fichier modifié : `animal_mission_lifecycle.test.js` uniquement.
- Aucun changement des règles, coûts ou coefficients.

## Validation GitHub Actions

Les quatre workflows ont été déclenchés automatiquement sur le SHA exact `981dda9cb8a7eb3fbe3e1dd7527a0ce901b8e75d` :
- Provisions animales #53267528734 : **SUCCESS**, 65 tests réussis, 0 échec. Le nouveau test apparaît comme test 54.
- Identité mensuelle #53267528782 : **SUCCESS**, 97 tests réussis, 0 échec.
- Régressions Bloc 1 #53267528750 : **SUCCESS**, 427 tests réussis, 0 échec. Le nouveau test apparaît comme test 123.
- Suite complète #53267528731 : **SUCCESS**, 684 tests réussis, 0 échec ; 147 fichiers de test découverts. Le log confirme le checkout du SHA exact `981dda9cb8a7eb3fbe3e1dd7527a0ce901b8e75d` et le nouveau test au rang 173.

Les quatre workflows ont terminé en SUCCESS sur le SHA exact V515. Jobs, étapes et journaux ont été lus. Aucun test local n'est revendiqué.

## Avancement et suite

Delta métier : +0. Test de robustesse transactionnelle uniquement. Pourcentage inchangé à 82,02 % (72 terminées, 2 en cours, 15 à faire sur 89). Bloc 1 uniquement ; Bloc 2 non commencé.

Prochaine priorité : terminer la vérification CI de V515, puis identifier précisément les deux tâches métier ouvertes dans le classeur de suivi avant de traiter la réconciliation complète des provisions au départ, à la prolongation, au cycle mensuel et au retour.

Aucune dépense, activation de facturation ou modification des paramètres de paiement.
