# V516 — garde-fou des provisions animales sur durée extrême

Date : 1er janvier 2027 — 18h27 (Europe/Paris)  
Branche : `develop/bloc1-v136`  
Périmètre : Bloc 1 — Personnages et économie uniquement.

## État initial vérifié

- Dépôt public confirmé et branche de travail publiée `develop/bloc1-v136`.
- HEAD initial observé : `449934a4e473c68a9b9acc842a96541bef0f2e90`.
- Rapports V514/V515, référentiel Bloc 1 et journal horaire relus.
- `SUIVI/CONTINUITE.md` absent du dépôt (404).
- Le noyau métier reste à 82,02 % (72 terminées, 2 en cours, 15 à faire sur 89). Aucun changement de statut métier.

## Travail effectué

Dans `engine.js`, ajout d'une garde après calcul du coût de prolongation animale : un coût non fini ou négatif est rejeté avec `invalid_duration` avant tout débit de nourriture ou mutation des registres. Le calcul actuel des espèces connues ne déborde pas avec une durée finie extrême, mais la garde protège le contrat contre une évolution des coûts d'espèce ou des données futures.

Dans `animal_mission_lifecycle.test.js`, ajout d'un test vérifiant qu'une durée finie extrême reste refusée pour provisions insuffisantes et ne modifie ni nourriture, ni animal, ni registre de mission.

## Commits

- Moteur : `c805388c9565ad61ca2bfc1159ff1afef1b06685`.
- Test initial trop strict : `a83c48dae3024ab8fe1411a15d8c55711419a954`. Le premier workflow provisions a échoué car le coût calculé pour les espèces actuelles restait fini ; l'hypothèse du test était incorrecte.
- Correction du test : `f78f64467510aab4a4701998f1926f940a97d488` (HEAD observé ensuite). Le test vérifie maintenant le comportement réel : `insufficient_provisions` et absence de mutation.

## Validation GitHub Actions

Sur le SHA moteur `c805388c9565ad61ca2bfc1159ff1afef1b06685` :
- provisions animales #53173225632 : SUCCESS ;
- identité animale #53173225555 : SUCCESS ;
- validation recherche active #53173225476 : SUCCESS ;
- suite complète #53173225536 et régressions affectations/repos #53173225465 : encore en cours au dernier relevé.

Sur le SHA final de test `f78f64467510aab4a4701998f1926f940a97d488`, quatre workflows ont été déclenchés :
- provisions animales #53173279614 ;
- suite complète #53173279555 ;
- régressions affectations/repos #53173279702 ;
- identité mensuelle #53173279589.

Ces quatre workflows étaient encore en cours au dernier relevé. Aucun PASS final n'est revendiqué pour le SHA final tant que les conclusions et journaux ne sont pas disponibles. Le premier run de provisions sur le commit intermédiaire `a83c48d` a échoué à cause du test trop strict, puis a été corrigé dans `f78f644`.

## Avancement et suite

Delta métier : +0. Score inchangé à 82,02 %. Ce garde-fou et son test renforcent la robustesse, mais ne clôturent pas une tâche métier du classeur. Bloc 1 uniquement ; Bloc 2 non commencé.

Prochaine action : relever les conclusions et journaux des quatre workflows sur `f78f64467510aab4a4701998f1926f940a97d488`, corriger toute régression, puis reprendre le rapprochement des provisions au lancement, prolongation, cycle mensuel et retour.

Aucune dépense, activation de facturation ou modification des paramètres de paiement.


## Vérification complémentaire — 1er janvier 2027, 19h28

Les quatre workflows déclenchés sur le commit final de test `f78f64467510aab4a4701998f1926f940a97d488` sont désormais terminés :

- Provisions animales #53173279614 : **SUCCESS**. Checkout, configuration Node et test du cycle animal terminés avec succès.
- Suite complète #53173279555 : **SUCCESS**. Checkout exact, Node.js 22, tests ciblés, suite de tous les fichiers et archivage du journal terminés avec succès.
- Régressions affectations/repos #53173279702 : **SUCCESS**. Tests ciblés Bloc 1 terminés avec succès.
- Identité mensuelle #53173279589 : **SUCCESS**. Tests de régression mensuelle terminés avec succès.

Le SHA vérifié est identique pour les quatre exécutions : `f78f64467510aab4a4701998f1926f940a97d488`. Les jobs et étapes ont été relus via l'API GitHub Actions. Aucun échec restant sur ce SHA.

Cette validation confirme le garde-fou et le test V516, mais ne clôture pas à elle seule une tâche métier du classeur. Avancement strict inchangé : **82,02 % — 72 terminées, 2 en cours, 15 à faire sur 89**. Prochaine priorité inchangée : réconciliation métier complète des provisions au départ, à la prolongation, au cycle mensuel et au retour.


## Complément de validation finale — 1er janvier 2027, 20h22 (Europe/Paris)

Les quatre workflows sont désormais terminés avec conclusion **SUCCESS** sur le SHA exact `f78f64467510aab4a4701998f1926f940a97d488`, branche `develop/bloc1-v136` :
- Suite complète #53173279555 : SUCCESS.
- Provisions animaux #53173279614 : SUCCESS.
- Régressions affectations/repos #53173279702 : SUCCESS.
- Identité mensuelle #53173279589 : SUCCESS.

La suite complète, encore en cours dans le complément précédent, est maintenant confirmée terminée avec succès. Les métadonnées des runs ont été relues. Aucun nombre de tests TAP supplémentaire n'est avancé dans ce complément sans lecture des journaux détaillés.

Aucun nouveau fichier de code/test n'a été modifié dans ce cycle de vérification. La validation CI ne clôture pas à elle seule une tâche métier : progression inchangée à 82,02 % (72 terminées, 2 en cours, 15 à faire sur 89). Bloc 1 uniquement ; Bloc 2 non commencé. Prochaine priorité : réconciliation complète des provisions au lancement, prolongation, cycle mensuel et retour, puis rapprochement des deux tâches métier en cours avec le classeur source. Aucune dépense ni modification de facturation.
