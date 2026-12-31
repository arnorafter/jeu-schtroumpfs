# Livraison Bloc 1 — V490 — registre animal malformé dans le cycle de soins

Date : 31 décembre 2026

## État du dépôt
Branche : `develop/bloc1-v136`. Référentiel de périmètre, journal, rapport V489, moteur, orchestration de `nextMonth()` et tests de cycle animal relus.

## Validation V489
SHA `ca2f6240fc840237ca79153feddc37b928103644` :
- Suite complète run `52915392789` : SUCCESS, 637/637 PASS, 0 échec.
- Régressions run `52915392875` : SUCCESS, 411/411 PASS, 0 échec.
- Logs : fetch et checkout du SHA exact confirmés.

## Audit d'orchestration
Dans `index.html::nextMonth()`, les soins du joueur sont exécutés une fois après l'économie mensuelle et avant l'avancement des missions. Chaque faction IA reçoit également une passe après son économie et avant l'avancement de ses missions. Les animaux réservés à une mission sont exclus des soins ; les animaux libérés après la passe reprennent les soins au cycle suivant. Le contrat `monthly_animal_care_wiring.test.js` vérifie déjà l'unicité et l'ordre des appels. Aucun changement d'orchestration n'a été fait.

## Défaut corrigé
`careAnimals()` utilisait `actor.animals||[]`, ce qui ne protège pas contre un objet, une chaîne ou un nombre persisté à la place du tableau attendu. Ces valeurs provoquaient une exception sur `.forEach()` et pouvaient interrompre le cycle mensuel.

## Modifications
- `engine.js` : commit `4b1dcb1909d879f404377f68dc17d0b56c8d0a61`. Le moteur utilise maintenant le registre uniquement s'il s'agit d'un tableau ; sinon il traite la liste comme vide sans réécrire la donnée persistée.
- `animal_care_invalid_food_balance.test.js` : commit `c8a740c3e4c9b4c64d1e586ca1661395631b58ae`. Quatre tests ajoutés : objet, chaîne, nombre et registre absent. Vérification du zéro débit, zéro coût et conservation de la donnée initiale.

## Validation V490 — VALIDÉE
Le workflow automatique `Bloc 1 — full repository test suite` sur le SHA exact `c8a740c3e4c9b4c64d1e586ca1661395631b58ae` : run `52920335224`, job `163838626607`, **SUCCESS**. Journaux consultés : **639 tests, 639 passés, 0 échec, 0 annulé, 0 ignoré**. Le checkout exact, Node.js 22, les tests ciblés de sauvetage IA et l'exécution de tous les tests sont réussis.

Régressions ciblées déclenchées par le commit moteur `4b1dcb1909d879f404377f68dc17d0b56c8d0a61` : workflows #52920330720 (affectations/repos), #52920330728 (identité mensuelle), #52920330784 (provisions animaux), #52920330863 (identité animale), #52920330715 (recherche active) : tous **SUCCESS**, jobs terminés avec succès.

La correction du registre animal absent/malformé est donc validée par la suite complète et les régressions ciblées. Le journal détaillé est appendu dans `SUIVI/AVANCEMENT_HORAIRE.md`.

## Progression et périmètre
Delta officiel : +0. Aucun pourcentage augmenté. Bloc 1 uniquement ; Bloc 2 non commencé. Aucune dépense, activation de facturation ou modification des paramètres de paiement.

## Prochaine action
Valider V490 sur GitHub Actions, puis poursuivre les tests d'intégration des soins du village et des provisions d'expédition, en préservant une seule passe de soins par cycle.
