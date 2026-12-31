# Livraison Bloc 1 — V495 — 31 décembre 2026

## Objet

Implémenter les arrivées périodiques de nouveaux habitants et leur attente lorsqu'aucun logement n'est disponible.

## Règle mise en œuvre

- Une arrivée est due tous les 24 mois.
- La population est plafonnée à 25 habitants.
- Une arrivée ne peut être effectuée que si une place habitable existe.
- Si le village est complet, l'arrivée reste en attente et est accueillie dès qu'une place se libère.
- Le comportement est commun au village joueur et aux trois factions IA.

## Modifications

- `engine.js` : ajout de `processPopulationGrowth(actor, monthNumber, resident)`, utilisant le mécanisme existant `addResident`.
- `index.html` : appel du mécanisme dans le cycle économique mensuel pour le village joueur et les villages IA.
- Le tirage du nom d'un nouvel habitant n'est effectué qu'à une échéance d'arrivée ou lorsqu'une arrivée est en attente ; les autres mois ne décalent donc pas le flux aléatoire du jeu.
- `monthly_population_growth.test.js` : six scénarios de tests couvrant cadence, attente, arrivée différée, limite de population et identités dans les trois factions.

## Validation

- Commit moteur : `f21440c444f94959e4f4c1c432aa28cda6bc4847`
- Commit interface final : `7ec347bf9b267bd91e0d88fae5e55f8ff6b205e0`
- Commit tests final : `3e7dcf49d7e7e2993ec217a72b0c55aae70bb9c3`
- Workflow GitHub Actions : [run #52930852200](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52930852200)
- Résultat : **658 tests PASS, 0 échec** ; tests ciblés du workflow 11/11 PASS.
- SHA exact validé : `4018b7aff788bccc979322839067060a8da4e851`.
- Campagne complémentaire : 600 mois × 3 factions, dix arrivées par faction, population finale 25 sans dépassement de capacité d'habitat. Commit de simulation : `4018b7aff788bccc979322839067060a8da4e851`.
- Workflow de validation finale de la campagne : [run #52931005163](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52931005163).

## Impact et limites

La croissance démographique est maintenant intégrée au cycle mensuel, mais sa soutenabilité sur plusieurs décennies et les trois factions doit encore être mesurée en campagne longue. Aucun coût d'accueil, coût de ressource ou autre coefficient n'a été inventé. Aucun pourcentage officiel du classeur n'est modifié : delta de progression officielle **+0** jusqu'à réconciliation de la tâche source.

Bloc 1 uniquement. Bloc 2 non commencé. Aucune dépense ni activation de facturation.
