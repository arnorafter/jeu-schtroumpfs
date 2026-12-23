# Livraison technique — effets du potager et apprentissage commun — V240

Date : 23 décembre 2026
Périmètre : Bloc 1 exclusivement.
Branche : `develop/bloc1-v136`.
Base de départ : moteur `engine.js` blob `b176851a81f5f128351aad2bc21f222acae44f05`.

## Modifications intégrées

### 1. Potager : effet de production réel

La production alimentaire mensuelle est désormais multipliée par :

`1 + 0,10 × niveau du potager`

- Niveau 0 : aucun bonus.
- Niveau 1 : +10 %.
- Niveau 2 : +20 %.
- Le bonus s'applique à la production alimentaire calculée à partir des jardiniers et cueilleurs.
- Le bonus saisonnier existant du village des filles est conservé et bénéficie lui aussi du multiplicateur.
- Le résultat mensuel expose désormais `gardenBonus` pour permettre l'affichage et les contrôles.

Le taux de 10 % par niveau est une hypothèse d'équilibrage explicitement introduite en V240 ; il n'est pas présenté comme un ancien paramètre validé.

### 2. Connaissances : accès commun aux trois factions

La progression de `knowledge` n'est plus réservée à la faction bleue. Chaque faction reçoit désormais le même gain de base issu des bâtisseurs actifs :

`gain mensuel = builders effectifs × 0,25`

Les spécialisations saisonnières et économiques existantes restent inchangées. Cette modification donne aux trois factions un accès à l'apprentissage pratique ; elle ne prétend pas encore constituer un arbre technologique ou un bâtiment de recherche dédié.

### 3. Interface

La fiche du potager annonce le bonus réel de 10 % par niveau et affiche le pourcentage correspondant au niveau construit.

### 4. Tests ajoutés

Nouveau fichier : `bloc1_garden_research_effects.test.js`.

Deux tests automatisés couvrent :
- les niveaux 0, 1 et 2 du potager pour les trois factions, y compris le bonus saisonnier existant des filles ;
- l'égalité du gain de connaissances entre les trois factions pour deux bâtisseurs effectifs.

## Commits

- Moteur : `5601ab71df32fc099fa2feeff8e3ae857c1d8765`.
- Interface : `003c82e8ee35a095f9f861313b4e76ce45050cdf`.
- Tests : `a1ad8d2c85f9d207382fd6274b7bf1c2e37aa118`.

## Vérifications et limites

Les trois fichiers ont été relus sur la branche après écriture ; les ancres de code attendues et les assertions de test sont présentes. Aucun résultat d'exécution Node n'est disponible dans cette session : la suite est donc ajoutée mais pas déclarée PASS. La consultation GitHub Actions pour le commit de tests n'a retourné aucun workflow, et le statut combiné est vide. Aucun déploiement Render ni test navigateur n'est revendiqué.

## Suite Bloc 1

1. Obtenir une exécution réelle des tests et corriger toute régression.
2. Étendre la campagne de simulation longue aux trois factions avec le nouveau rendement du potager et le gain de connaissances commun.
3. Définir ensuite un vrai système de recherche (projets, coûts, durée, effets débloqués) avant d'en coder les coefficients.
4. Concevoir la dégradation/réparation des bâtiments comme un sous-système distinct, sans confondre usure et entretien des stocks.

Bloc 2 : non commencé.
Aucune tâche du classeur n'est déclarée terminée par cette livraison ; le pourcentage global reste inchangé.
