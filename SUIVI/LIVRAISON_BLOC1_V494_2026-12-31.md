# Livraison Bloc 1 — V494 : arbitrage mensuel entre expéditions et économie

Date : 31 décembre 2026  
Branche : `develop/bloc1-v136`

## Travail réalisé

Ajout du scénario d'intégration `three_faction_monthly_workforce_competition.test.js`. Il exécute le même mois économique pour les factions bleue, noire et filles :
1. Réservation réelle de deux éclaireurs dans une expédition.
2. Allocation automatique des autres habitants par l'IA.
3. Calcul de production alimentaire, de matériaux, d'entretien et de couverture des services.
4. Progression du chantier selon le nombre de bâtisseurs réellement actifs.
5. Audit des réservations et de l'intégrité de la main-d'œuvre.

## Résultats mesurés

| Faction | Membres en mission | Travailleurs actifs au village | Plafond |
|---|---:|---:|---:|
| Bleue | 2 | 10 | 12 |
| Noire | 2 | 10 | 12 |
| Filles | 2 | 10 | 12 |

Les stocks de bois et fibres sont vérifiés contre la production et l'entretien mensuels. Les deux membres en mission comptent dans le plafond de 60 % ; ils ne sont pas comptés une seconde fois dans les travailleurs du village. Le chantier ne progresse que si deux bâtisseurs actifs sont disponibles.

## Validation

- Commit : `bb0c69ae702fc64d72544540fe9b52e20414f3a5`.
- Suite complète GitHub Actions #52930038870 : **651/651 PASS**, zéro échec.
- Job #163870327897 : checkout du commit exact, tests terminés avec succès.

## Limites et suivi

Cette livraison prouve l'arbitrage dans un scénario mensuel intégré ; elle ne clôt pas à elle seule une simulation économique sur 50 ans. Avancement officiel : delta +0, en attente de rapprochement avec les critères exacts du classeur. Aucun coefficient ou coût n'a été changé. Bloc 2 non commencé.

Aucune dépense, activation de facturation ou modification des paramètres de paiement.
