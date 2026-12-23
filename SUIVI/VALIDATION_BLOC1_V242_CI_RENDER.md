# Validation CI et déploiement — Bloc 1 — V242

Date : 23 décembre 2026
Périmètre : Bloc 1 exclusivement.
Branche : `develop/bloc1-v136`.

## Validation automatisée

Le commit `30a35f076b087a20943f0e0fd7ff0592eb18784b` a été exécuté par GitHub Actions :
- Workflow : Bloc 1 — régressions affectations et repos.
- Run : #227.
- Résultat : **158 tests PASS, 0 échec**.
- Durée mesurée : 31,2 secondes.
- Les trois nouveaux tests sont bien exécutés dans cette campagne :
  - rendement cultivé +10 % par niveau pour les trois factions ;
  - absence de bonus du potager sur la cueillette ;
  - gain de connaissance identique à nombre de bâtisseurs égal.

La campagne 50 ans / 12 graines a aussi réussi dans ce run :
- 7 200 mois-village par faction, soit 21 600 au total ;
- 0 mois de pénurie alimentaire pour chacune des trois factions ;
- bonus du potager actif sur les 7 200 mois simulés par faction ;
- production alimentaire cumulée : Bleus 146 102,94 ; Noirs 146 310,61 ; Amazones 149 012,55 ;
- nourriture cultivée supplémentaire attribuée au potager : Bleus 10 836,60 ; Noirs 10 823,68 ; Amazones 11 118,41.

## Observation sur les connaissances

Le taux par bâtisseur est identique entre factions, mais les gains cumulés diffèrent fortement sur 50 ans :
- Bleus : 532,95 ;
- Noirs : 38,61 ;
- Amazones : 735,01.

La différence vient du volume de travail de construction effectivement affecté par l'IA ; elle ne provient pas d'un coefficient de faction. Ce résultat montre que le compteur actuel mesure surtout l'activité des bâtisseurs. Il ne faut pas le présenter comme un système de recherche technologique équilibré. Le futur système de recherche devra avoir ses propres règles d'allocation, de progression et de spécialisation, après définition.

## Déploiement Render

Le site statique Render `jeu-schtroumpfs` est configuré en déploiement automatique sur cette branche. Le déploiement correspondant exactement au commit `30a35f076b087a20943f0e0fd7ff0592eb18784b` est confirmé **LIVE** :
- Déploiement : `dep-dclsm3lbedkc73ajivag`.
- URL : https://jeu-schtroumpfs.onrender.com

Cela confirme le statut Render du déploiement, pas un test manuel du navigateur ou de l'iPhone.

## Conclusion et suite

Le rendement du potager est couvert par des tests unitaires et une campagne longue, avec zéro pénurie alimentaire dans les scénarios mesurés. Les effets ne sont pas déclarés définitivement équilibrés pour toutes les situations de jeu : la simulation part d'un potager initial de niveau 1 pour chaque faction.

Prochain chantier Bloc 1 :
1. Concevoir une vraie progression de recherche distincte du simple compteur de connaissances.
2. Étudier l'allocation des bâtisseurs par l'IA et l'écart de progression observé.
3. Définir les règles de dégradation/réparation des bâtiments, sans confondre usure et coût d'entretien.
4. Mettre à jour le classeur seulement après rapprochement explicite avec ses tâches.

Aucune tâche du classeur n'est déclarée terminée par cette validation. Pourcentage global inchangé. Bloc 2 non commencé.
