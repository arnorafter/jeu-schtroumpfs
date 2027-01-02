# Bloc 2 — audit rapide des premiers chantiers
Date : 2 janvier 2027
Branche : `develop/bloc1-v136`

## Tâche 1 — Autonomie mensuelle des civilisations IA
**Déjà implémentée et couverte : pas de doublon ajouté.**

- `index.html` exécute chaque mois la boucle de chaque faction IA : économie, soins animaux, construction, météo, missions, découverte du monde et menaces.
- `engine.js` expose notamment `allocateAI`, `monthly`, `advanceAIMissions` et `initializeAIFaction`.
- Couverture existante : `three_faction_autonomous_building_simulation.test.js`, `ai_construction_month_loop_wiring.test.js` et `bloc1_monthly_person_services_lifecycle.test.js`.
- La suite complète V520 est verte sur le SHA applicatif documenté : 713/713 tests, 0 échec.

## Tâche 2 — Priorités de village
**Déjà implémentée et couverte : pas de doublon ajouté.**

- `allocateAI()` arbitre les besoins médicaux, la nourriture, le bois, les bâtisseurs, la recherche, la sécurité, l'atelier et la cuisine.
- Le plafond de main-d'œuvre partagé de 60 % est appliqué.
- Couverture existante : `ai_health_allocation.test.js`, `ai_building_priority.test.js`, `ai_construction_resource_priority.test.js`, `ai_research_workforce_priority.test.js` et `ai_autumn_timber_guard_priority.test.js`.

## Tâche 3 — Personnalité stratégique
**À faire — premier manque identifié.**

- Les profils de faction et les profils individuels existent déjà (`AI_RESIDENT_PROFILES`).
- En revanche, le moteur ne contient pas encore de profil stratégique distinct (prudent, explorateur, commerçant, indépendant ou ambitieux), ni de règle validée pour ses effets.
- Je ne crée pas de bonus chiffré arbitraire : la prochaine étape est de raccorder une préférence qualitative aux décisions existantes, sans modifier les coûts ni donner d'information cachée.

## Bilan
- Tâches 1 et 2 : existantes, couvertes par les tests ; aucune réécriture inutile.
- Tâche 3 : manque confirmé ; aucun paramètre inventé.
- Aucun pourcentage officiel modifié et aucune tâche du Bloc 1 reclassée.
