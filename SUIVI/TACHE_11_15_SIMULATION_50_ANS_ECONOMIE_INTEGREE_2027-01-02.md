# Tâche 11/15 — Simulation intégrée sur 50 ans : matériaux, chantiers, entretien et fatigue

Date : 2027-01-02  
Branche : `develop/bloc1-v136`  
Référence du suivi : classeur `Suivi_avancement_Projet_Schtroumpfs_maj69_2.xlsx`, onglet `Avancement détaillé`, ligne 214.

## Objectif

Étendre la preuve de stabilité de l'économie sur 600 mois aux flux de matériaux, à l'usure et aux réparations des bâtiments, à la charge de travail, aux soins, aux animaux et à la recherche. Il s'agit d'une validation d'intégration, pas d'une nouvelle règle d'équilibrage.

## Audit

Le dépôt contient déjà des simulations de longue durée portant sur les trois factions, la construction, les services, la croissance du logement et la recherche active. La couverture était répartie entre plusieurs scénarios ; il manquait un contrat unique sur 600 mois vérifiant simultanément les registres de ressources, les états de fatigue/santé, l'usure/réparation des bâtiments, les soins animaux, les soins médicaux et la progression de recherche.

## Travail préparé

Nouveau fichier : `bloc1_integrated_50_year_economy_contract.test.js`.

Le test exécute une campagne déterministe de 600 mois pour chacune des trois factions et vérifie à chaque mois :
- ressources finies et non négatives (nourriture, bois, fibres, pierre, médicaments et outils) ;
- fatigue et santé des habitants bornées ;
- plafond de 60 % de main-d'œuvre active et intégrité des réservations ;
- conditions des bâtiments comprises entre 0 et 100 ;
- continuité de la recherche, des soins médicaux et de l'entretien des animaux ;
- réparation effective des bâtiments usés avec débit des matériaux selon la recette existante.

En fin de campagne, le test vérifie la clôture du projet de recherche et la sauvegarde/reprise de l'état.

## Règles préservées

Aucun nouveau coefficient, coût, seuil de production, taux d'usure ou priorité d'affectation n'est introduit. Le test exerce les règles déjà présentes dans `engine.js`.

## Validation

Le test est intégré à la suite automatique via la découverte des fichiers `*.test.js`. La tâche reste **en préparation / validation CI en attente** jusqu'à l'exécution réussie de la suite complète sur le SHA exact contenant ce fichier. Aucun succès de simulation n'est revendiqué avant ce résultat.
