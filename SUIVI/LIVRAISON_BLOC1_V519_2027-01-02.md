# V519 — clôture des deux tâches ouvertes de rotation et d’intégration mensuelle

Date : 2 janvier 2027  
Branche : `develop/bloc1-v136`  
Périmètre : Bloc 1 — Personnages et économie uniquement.

## Tâches du classeur clôturées

Source : `Suivi_avancement_Projet_Schtroumpfs_maj69_2.xlsx`, onglet `Avancement détaillé`.

- **Ligne 381 — Personnages :** « Calibrer fatigue et rotation des équipes sur 50 ans ».
- **Ligne 382 — Travail et gestion :** « Raccorder services, animaux, soins et événements à la boucle ».

## Travail et preuves

Ajout de `bloc1_monthly_person_services_lifecycle.test.js`, qui verrouille trois contrats :

1. **Rotation sur 600 mois :** simulation des trois factions, 10 habitants affectés au jardin, plafond de 60 % respecté chaque mois. Chaque habitant travaille exactement 360 mois sur 600 ; l’écart de rotation entre habitants est nul. Fatigue et rendements restent finis et bornés.
2. **Effets individuels :** vérification du bonus d’un trait pertinent, de la baisse de rendement liée à la fatigue/santé, et de l’interdiction d’un métier physique pendant une blessure active avec récupération mensuelle.
3. **Boucle réelle joueur/IA :** vérification de l’ordre d’appel dans `index.html` : économie mensuelle, couvertures de services, météo, soins animaux, construction, missions, événements et file d’événements. Vérification de la persistance des couvertures de services et de la résolution séquentielle des événements.

Le moteur et l’interface contenaient déjà les raccordements fonctionnels ; les deux tâches restaient ouvertes faute de preuve de clôture ciblée et reproductible. Aucun coefficient métier n’a été changé.

## Fichiers applicatifs et CI

- Nouveau test : `bloc1_monthly_person_services_lifecycle.test.js`.
- Workflow : `.github/workflows/bloc1-regressions.yml`, ajout du test aux déclencheurs et à la commande de tests.

Une première exécution a révélé une erreur dans le jeu de données du test (trait « curieux » sans effet sur le métier jardinier). Le fixture a été corrigé avec le trait « patient », qui a bien un effet jardinier. Aucun défaut moteur n’était en cause.

Validation finale sur le SHA applicatif exact **`983e2dee684f249bd266af6c43a47d925e15b011`** :

- Régressions Bloc 1 #53280171875 : **SUCCESS — 432/432, 0 échec**.
- Suite complète #53280171936 : **SUCCESS — 689/689, 0 échec**.
- Les journaux confirment le checkout du SHA exact, Node.js 22 et l’exécution des nouveaux tests. Aucun test local n’est revendiqué.

## Avancement officiel

Les deux tâches des lignes 381 et 382 passent de « En cours » à « Terminé ».

- **74 terminées**
- **0 en cours**
- **15 à faire**
- **89 tâches**
- **Avancement pondéré : 83,15 %**

Bloc 1 uniquement. Bloc 2 non commencé. Aucune règle économique validée, aucun coefficient, aucune dépense et aucun paramètre de facturation modifiés.

## Suite

Poursuivre les 15 tâches restantes du noyau Bloc 1 en choisissant la prochaine tâche métier réalisable, avec preuve fonctionnelle et CI avant toute clôture supplémentaire.
