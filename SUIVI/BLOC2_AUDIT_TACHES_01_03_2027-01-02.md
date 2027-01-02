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


## Correction après consultation du référentiel maître V86

Le classeur `Suivi_avancement_Projet_Schtroumpfs_maj86.xlsx` contient les règles détaillées du Bloc 2. Il corrige l'audit initial : les personnalités stratégiques ne sont pas à inventer. Elles sont déjà définies dans `IA des civilisations v0.2` :
- Schtroumpfs bleus : coopération et invention ;
- Schtroumpfs noirs : récupération et opportunisme ;
- Village des filles : nature et exploration.

Les règles imposent des tendances de décision, jamais des bonus de ressources, de rendement ou de connaissance. Les profils peuvent évoluer selon les situations.

### Écart technique confirmé

Le moteur contient déjà l'exploration autonome (`planAIMission`, `advanceAIMissions`) et la diplomatie (`advanceAIDiplomacy`). En revanche, la recherche dans `engine.js` ne trouve aucune implémentation d'espionnage ou de sabotage, alors que le référentiel les définit : observation d'un village ou d'une route déjà accessible, information limitée et potentiellement périmée ; sabotage exceptionnel d'une cible visible, avec risque de découverte, perte de confiance, fatigue et représailles. Les IA ne doivent jamais connaître les stocks cachés.

### Ordre de travail corrigé

1. Brancher les tendances stratégiques déjà définies sur les décisions IA existantes, sans modifier les règles économiques.
2. Développer l'espionnage sur le système de missions existant, avec cible visible et informations limitées.
3. Ajouter le sabotage exceptionnel seulement après validation des tests d'espionnage et des conséquences diplomatiques.

Aucun pourcentage officiel d'avancement n'est modifié par cet audit. Les paramètres provisoires du référentiel ne sont pas transformés en nouvelles règles.


## Avancement technique — profils stratégiques (2 janvier 2027)

- Commit moteur : `f1d12de85ae7d2152f1828a4545f388e46773b83`.
- Ajout des trois profils exacts du référentiel : coopération/invention (bleus), récupération/opportunisme (noirs), nature/exploration (filles).
- Initialisation de chaque faction IA avec son profil stratégique.
- Ajout de `ai_strategic_profiles.test.js` : vérifie les trois profils, la gestion d'une faction inconnue et l'absence de modification des stocks lors de l'initialisation.
- Commit des tests : `5e600406a311c39194120b700ce99766ecb0ec0f`.
- La suite complète GitHub Actions a été déclenchée et était encore en cours lors de la mise à jour. Aucun résultat vert n'est revendiqué à ce stade.

Cette étape pose l'identité stratégique de façon explicite. Elle ne prétend pas encore modifier les arbitrages de construction, d'expédition ou de diplomatie : cette intégration comportementale reste le prochain chantier.


## Intégration comportementale des profils — en cours de validation

- Commit moteur : `d2fcc42855e81ec7bc077d31d11e721632fc6f8b`.
- Les profils influencent désormais l'ordre des choix diplomatiques : les bleus tentent prioritairement la coopération ; les noirs privilégient le troc ; les autres situations conservent l'ordre équilibré existant.
- Les conditions, coûts, probabilités de base et effets des actions diplomatiques restent inchangés. Aucun accès aux informations cachées n'est ajouté.
- Test complémentaire dans `ai_strategic_profiles.test.js`, commit `e799967fad11db5f169774cd8799726def949936`.
- La suite complète a été déclenchée ; statut observé : en cours. Validation finale non encore acquise.


## Correction de compatibilité diplomatique — 2 janvier 2027

La première intégration des priorités stratégiques a modifié l'ordre des tirages aléatoires pour des acteurs de tests et anciennes sauvegardes non initialisés. La suite a révélé 3 régressions (722/725).

Correction au commit `65e0abc89348cd64cd55e901c5d2bdcaa32bf01e` : l'ordre stratégique n'est appliqué que lorsque les deux factions possèdent leur profil initialisé. Les acteurs anciens/non initialisés conservent le chemin diplomatique historique. L'interface initialise bien les deux factions IA au démarrage et lors du chargement.

La nouvelle exécution complète est en cours au moment de cette note ; les 3 régressions ne sont donc pas encore déclarées corrigées tant que le résultat vert n'est pas confirmé.


## Espionnage — première tranche technique

Commits moteur/tests : `0003cdb` et `753a0a1`.
- Démarrage d'une mission uniquement vers une faction déjà connue, avec objectif et méthode prédéfinis.
- Réservation contrôlée de deux éclaireurs disponibles ; refus si équipe invalide ou village déjà en mission.
- Succès : rapport daté et approximatif (bandes de stocks, état qualitatif des défenses, activité ou expéditions), sans divulguer les stocks exacts.
- Échec : suspicion côté cible et trace dans l'historique diplomatique ; équipe libérée avec fatigue.
- Aucun sabotage ajouté.

Limite volontaire de cette première tranche : la résolution est appelée avec un résultat explicite ; les probabilités de détection/capture, la durée de déplacement et le déclenchement autonome par l'IA restent à intégrer après validation des règles et tests. La suite GitHub est en cours ; ne pas considérer le chantier terminé avant son résultat.


### Validation de la première tranche espionnage

La suite complète GitHub sur le commit de tests `753a0a1` est verte : **729 tests réussis, 0 échec** (run `53295824534`). Les quatre tests espionnage couvrent cible connue, réservation des deux éclaireurs, rapports approximatifs, suspicion après échec et rejet d'équipe corrompue.

Cette validation porte sur les fonctions de démarrage/résolution et leurs garde-fous. Elle ne valide pas encore un cycle autonome complet : durée, calcul de détection/capture et déclenchement IA restent explicitement à faire. Ne pas clôturer le chantier espionnage à ce stade.


## Intégration du cycle mensuel espionnage — 2 janvier 2027

- Commit moteur : `041d2dd` ; commit de test : `e925c5e`.
- `advanceAIMissions` reconnaît désormais explicitement les missions `espionage` : elles ne tombent plus dans le traitement des expéditions.
- Une équipe valide reste réservée en attente de résolution ; une équipe corrompue est annulée sans gain ni retour d'expédition.
- La suite complète a réussi sur `e925c5e` (run GitHub Actions `53296899026`).
- Commit moteur suivant : `fbde651` ; test d'intégration : `d7343ae`.
- Le cycle mensuel accepte maintenant un résultat explicite via `context.espionageOutcomes[mission.id]`. En l'absence de résultat, la mission reste en attente ; aucun tirage ni taux de réussite n'est inventé.
- Le test de résolution mensuelle explicite est inclus. La suite complète a réussi sur `d7343ae` (run `53297736029`).

Le chantier reste ouvert : le déplacement/durée, les règles de détection et de capture, et le déclenchement autonome ne sont pas implémentés. Aucune valeur d'équilibrage n'a été ajoutée.

## Sabotage — sécurisation du cycle mensuel (2 janvier 2027)

- Commits moteur/tests : `ed412e2`, `dc2bd57`, `1bf8b60`, `21db986`.
- Le cycle mensuel reconnaît explicitement les missions de sabotage et les maintient en attente, sans les traiter comme des expéditions.
- Une commande corrompue (opération non prévue ou statut incohérent) est annulée proprement, sans récompense d'expédition.
- Les trois opérations prévues restent : ralentir la production, perturber une construction, détourner une expédition.
- La résolution et ses conséquences restent à définir à partir des règles validées ; aucune probabilité, durée, coût ou effet n'a été inventé.
- Validation précédente : 739 tests réussis, 0 échec sur le commit `dc2bd57`. La validation des derniers garde-fous est en attente.


## Sabotage — résolution explicite, première étape (2 janvier 2027)

- Moteur : `14a9dbae88125fe65b6576e3455f0077417df8a7` ; tests : `3b3662e07e26b513bc6742fbefe94c5a18ea183a`.
- Une mission de sabotage peut maintenant recevoir un résultat explicite (`success` ou `failure`) dans `context.sabotageOutcomes[mission.id]`, comme l'espionnage.
- Succès : l'opération et son résultat sont inscrits dans l'historique de la faction ciblée.
- Échec : l'échec est inscrit et la suspicion ainsi que l'historique diplomatique de la cible sont mis à jour.
- Sans résultat explicite, la mission reste en attente. Aucun tirage aléatoire ni chiffre de risque/durée/coût n'a été ajouté.
- Trois tests couvrent succès, échec et résultat invalide. Le contrôle GitHub Actions n'a pas encore retourné de run associé au commit de tests : validation complète non acquise.
- Limite restante : l'enregistrement de l'opération n'applique pas encore une perturbation effective à la production, au chantier ou à l'expédition. Ces effets doivent être raccordés aux systèmes existants sans inventer de pénalité.
