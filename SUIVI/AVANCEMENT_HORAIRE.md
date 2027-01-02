## V522 — exploration autonome IA et priorités de production/construction · 2 janvier 2027

- **Point 7 — exploration autonome :** correction du blocage lorsque tous les territoires frontaliers sont épuisés ; l'IA se replie sur les ressources déjà découvertes et conserve la priorité aux territoires inconnus exploitables. Deux tests de contrat ajoutés.
- **Point 8 — production et construction :** ordre des chantiers aligné sur la fiche officielle (infirmerie, atelier, tour, potager, maison) ; les chantiers prioritaires non finançables sont sautés sans débit partiel. Hiérarchie de production existante conservée.
- **CI sur SHA final `f0ba9153963faa3f116885a3fdbef3732601dd4a` :** suite complète #53340747057 **SUCCESS, 755/755** ; régressions ciblées #53340747068 **SUCCESS, 450/450**.
- **Rapport :** `SUIVI/LIVRAISON_BLOC1_V522_2027-01-02.md`. Aucun pourcentage global modifié ; aucune ligne officielle du classeur clôturée sans rapprochement explicite.

---

## V523 — validation des tâches 9 à 14 et raccordements économie · 2 janvier 2027

- **Points 9 à 11 :** fatigue modulée par compétence/trait validée ; animaux, soins et recherche couverts ; simulation intégrée de 600 mois pour chacune des trois factions, avec ressources, santé, fatigue, services, réparations et sauvegarde/reprise.
- **Point 12 — spécialisations :** audit des profils des trois factions et comparaison sur 12 graines appariées. Gains moyens mesurés face aux profils neutralisés : Bleus +1,45 %, Noirs +1,88 %, Amazones +1,52 %. Ces résultats ne prouvent pas à eux seuls un équilibre inter-factions ; aucun bonus de compensation arbitraire n'est ajouté.
- **Point 13 — biomes :** tests de bout en bout ajoutés pour extraction puis régénération mensuelle côté joueur et IA, ainsi que l'accessibilité de chaque biome dans les routes générées. Le calcul d'itinéraire ne débite pas le stock ; l'extraction au retour le fait.
- **Point 14 — bâtiments :** contrats élargis aux cinq recettes constructibles, à l'entretien des sept catégories de bâtiments et aux réparations proportionnelles des cinq bâtiments disposant d'une recette. Cuisine et entrepôt n'ont pas de recette de construction/réparation dans le registre actuel ; aucune n'a été inventée.
- **CI sur SHA applicatif final `6b470fb3c09df856796392bd7b36f1343dc81f83` :** suite complète #53341703272 **SUCCESS, 760/760** ; régressions ciblées #53341703164 **SUCCESS, 463/463**. Journaux relus, zéro échec.
- **Points 15 / périmètre :** audit de la suite automatisée mis à jour. La CI verte valide les tests présents, mais ne clôt pas automatiquement toutes les lignes métier du classeur. Aucun pourcentage global modifié ; Bloc 2 non commencé.
- **Fichiers de suivi :** fiches tâches 9 à 15 actualisées ; `SUIVI/LIVRAISON_BLOC1_V523_2027-01-02.md` détaille les preuves.

---

## V521 — personnalités stratégiques IA et garde-fou de croissance démographique · 2 janvier 2027

- **État vérifié :** branche `develop/bloc1-v136`. Cahier des charges IA relu : cinq orientations stratégiques (prudente, exploratrice, commerçante, indépendante, ambitieuse) et croissance démographique conditionnée au logement et aux réserves.
- **Point 4 — personnalité stratégique :** chaque faction IA reçoit une personnalité déterministe à partir de la graine de partie, de son index et de sa faction. La personnalité est conservée lors des initialisations suivantes et n'écrase pas une valeur déjà sauvegardée. Effets effectifs : prudente privilégie les trajets moins risqués ; exploratrice accepte davantage les itinéraires risqués ; ambitieuse et commerçante modifient légèrement la pondération des ressources ; commerçante favorise le troc ; prudente et ambitieuse favorisent la coopération ; indépendante ne force ni troc ni accord de coopération. Les profils de civilisation préexistants restent distincts et inchangés.
- **Point 5 — croissance de population IA :** le cycle IA appelle maintenant le même moteur de croissance que le joueur avec une option de réserve alimentaire. L'arrivée reste en attente si le logement manque ou si la réserve existante de sécurité alimentaire n'est pas atteinte (`population × 1,5 + demande animale × 6`). La demande animale exclut les animaux en mission et les identités dupliquées, comme dans les calculs de réserve déjà présents. Le comportement de croissance du joueur reste inchangé. Le chantier de maison continue d'utiliser les coûts, délais et deux bâtisseurs déjà définis.
- **Tests ajoutés :** `ai_strategic_personality_contract.test.js` et `ai_population_growth_reserve_contract.test.js`. Contrats couvrant attribution déterministe, persistance, préférences diplomatiques, attente de réserve, logement obligatoire et non-régression du parcours joueur.
- **Fichiers applicatifs modifiés :** `engine.js`, `index.html`. Workflow de régression mis à jour pour inclure les deux contrats.
- **Commits principaux :** moteur personnalité `4a4eaa6bb424c0f3d22cabc6e6e18ca4d11f1562`, moteur réserve démographique `74fffd1b9aa6bfff16f8997992a8455a046a02de`, raccordement interface `d4584b1423575d7d59c8be33b0d632f85f181950`, personnalité indépendante `73de8a8fbedb56010bd5fa6c5c0952c3764e47c1`, tests finaux `f9d30c1ea7e729e6ed29e013822143999156afee`.
- **CI sur SHA exact des tests finaux `f9d30c1ea7e729e6ed29e013822143999156afee` :** suite complète #53332154951 **SUCCESS, 753/753** ; régressions Bloc 1 #53332154860 **SUCCESS, 438/438**. Les journaux ont été relus et confirment zéro échec.
- **Avancement métier :** points 4 et 5 du module IA implémentés et testés. Aucun pourcentage global modifié dans ce journal ; pas de clôture artificielle d'une ligne du classeur sans rapprochement de son identifiant exact. Bloc 1 uniquement ; Bloc 2 non commencé.
- **Coût :** aucune dépense, activation de facturation ou modification des paramètres de paiement.

---

## V520 — correction du fixture de condition des maisons et validation CI · 2 janvier 2027

- **État vérifié :** branche publiée `develop/bloc1-v136`. La suite complète précédente signalait un seul échec dans `monthly_building_economy_contract.test.js` : le test attendait une condition de maison sans déclarer de maison dans son fixture.
- **Correction :** ajout de `houses: 1` au fixture du test « monthly initialization creates full condition records for constructed buildings in all factions ». Aucune modification du moteur, des règles économiques ou des coefficients.
- **Fichier applicatif modifié :** `monthly_building_economy_contract.test.js`.
- **CI sur SHA exact `f7ed55dea8d7870837690df5e999d6583323b31d` :** suite complète #53284701893 **SUCCESS, 713/713** (154 fichiers) ; régressions affectations/repos #53284701956 **SUCCESS, 432/432**. Journaux relus, checkout exact confirmé, Node.js 22.
- **Avancement métier :** delta +0 ; aucun pourcentage modifié. Correction de test uniquement, aucune tâche métier clôturée.
- **Rapport :** `SUIVI/LIVRAISON_BLOC1_V520_2027-01-02.md`.
- **Périmètre/coût :** Bloc 1 uniquement ; Bloc 2 non commencé. Aucune dépense, activation de facturation ou modification des paramètres de paiement.
- **Prochain travail :** reprendre une tâche métier restante du noyau Bloc 1 et exiger une preuve fonctionnelle et CI verte avant clôture.

---

## V519 — clôture des deux tâches ouvertes du noyau Bloc 1 · 2 janvier 2027

- **État vérifié :** branche publiée `develop/bloc1-v136`. Source relue : `Suivi_avancement_Projet_Schtroumpfs_maj69_2.xlsx`, onglet `Avancement détaillé`. Les deux tâches strictement ouvertes sont les lignes 381 (rotation/fatigue sur 50 ans) et 382 (raccordement services, animaux, soins et événements à la boucle).
- **Travail concret :** ajout de `bloc1_monthly_person_services_lifecycle.test.js`. Simulation de 600 mois pour les trois factions : plafond de 60 % respecté, chaque habitant travaille 360 mois sur 600, écart de rotation nul. Contrats complémentaires sur traits, santé, fatigue et blessure. Vérification du raccordement de la boucle joueur/IA dans `index.html`, incluant services, soins, animaux, météo, missions et file d’événements.
- **Fichiers modifiés :** `bloc1_monthly_person_services_lifecycle.test.js`, `.github/workflows/bloc1-regressions.yml`, `SUIVI/REFERENTIEL_PERIMETRE_BLOC1.md`, `SUIVI/LIVRAISON_BLOC1_V519_2027-01-02.md` et présent journal.
- **CI finale sur SHA applicatif exact `983e2dee684f249bd266af6c43a47d925e15b011` :** régressions Bloc 1 #53280171875 **SUCCESS, 432/432** ; suite complète #53280171936 **SUCCESS, 689/689**. Journaux lus : checkout exact, Node.js 22, nouveaux tests inclus, zéro échec.
- **Correction intermédiaire transparente :** une première exécution a échoué sur un fixture de test utilisant « curieux » pour le métier jardinier, trait sans effet sur ce métier. Fixture corrigé en « patient » ; relance finale réussie. Aucun défaut moteur constaté.
- **Avancement métier :** clôture des lignes 381 et 382. Nouveau cumul : **74 terminées, 0 en cours, 15 à faire sur 89 — 83,15 %**. Bloc 1 uniquement ; Bloc 2 non commencé.
- **Règles/coûts :** aucun coefficient métier modifié, aucune dépense, activation de facturation ou modification des paramètres de paiement.
- **Prochain travail :** choisir et traiter une des 15 tâches métier restantes du Bloc 1, avec validation fonctionnelle et CI avant clôture.

---

## V515 — garantir l'atomicité d'une prolongation animale non finançable · 2 janvier 2027

- **État initial vérifié :** HEAD `782cfd21024719aa7064b3ab1ec07bc19ec69feb`, branche publiée `develop/bloc1-v136`. V514 et le référentiel Bloc 1 relus. Les quatre workflows V514 sont SUCCESS sur le SHA `5200fedd31eabad8bc072d9898d4ff2b61f80c6b`, dont 64/64 tests provisions.
- **Travail concret :** ajout d'un test vérifiant qu'une prolongation animale coûtant 0,50 nourriture est refusée lorsque le village ne dispose que de 0,49, sans débit partiel ni mutation des registres de provisions/réservation.
- **Commit applicatif :** `981dda9cb8a7eb3fbe3e1dd7527a0ce901b8e75d`. Fichier modifié : `animal_mission_lifecycle.test.js`.
- **CI sur SHA exact :** provisions #53267528734 SUCCESS (65/65) ; identité mensuelle #53267528782 SUCCESS (97/97) ; régressions Bloc 1 #53267528750 SUCCESS (427/427) ; suite complète #53267528731 SUCCESS (684/684, 147 fichiers). Les journaux confirment le checkout exact et l'exécution du nouveau test.
- **Progression :** delta métier +0 ; score inchangé à 82,02 % (72 terminées, 2 en cours, 15 à faire sur 89). Bloc 1 uniquement.
- **Prochain travail :** rapprocher les deux tâches métier ouvertes du classeur, puis poursuivre la réconciliation provisions départ/prolongation/mois/retour.
- **Coût :** aucune dépense, activation de facturation ou modification des paramètres de paiement.

---

## V514 — verrouiller le rejet des soldes alimentaires invalides lors d'une prolongation · 2 janvier 2027

- **État initial vérifié :** branche de travail publiée `develop/bloc1-v136`. Le journal horaire, le référentiel `SUIVI/REFERENTIEL_PERIMETRE_BLOC1.md`, le moteur `engine.js`, le test `animal_mission_lifecycle.test.js` et le workflow `.github/workflows/bloc1-regressions.yml` ont été relus. Le journal présent dans le dépôt remonte à V513 ; les affirmations antérieures V517 ne correspondent pas au contenu récupéré sur cette branche et ne sont pas reprises comme état courant.
- **Travail concret :** ajout d'un test ciblé couvrant les soldes de nourriture `NaN`, `Infinity` et `-1` dans `chargeExpeditionAnimalExtension()`. Le contrat vérifie le retour `invalid_food_balance`, la conservation de la valeur initiale et l'absence de mutation du registre de provisions et de la réservation animale.
- **Commit de test :** `5200fedd31eabad8bc072d9898d4ff2b61f80c6b`. Fichier modifié : `animal_mission_lifecycle.test.js` uniquement. Le diff du commit a été relu.
- **Tests :** aucune exécution locale revendiquée. Recherche des exécutions GitHub Actions `push` pour le SHA exact : aucune exécution retournée à la première interrogation. Le workflow Bloc 1 contient bien `animal_mission_lifecycle.test.js` dans ses chemins déclencheurs. Résultat CI final non encore disponible ; ne pas considérer cette livraison comme validée avant lecture du run et de ses journaux.
- **Progression :** delta métier +0 ; test de robustesse uniquement. Pourcentage inchangé à 82,02 % (72 terminées, 2 en cours, 15 à faire sur 89). Bloc 1 uniquement ; Bloc 2 non commencé.
- **Prochain travail :** vérifier l'exécution CI sur le SHA exact V514. Si elle échoue, corriger et relancer. Ensuite poursuivre l'audit des provisions au départ, à la prolongation, au cycle mensuel et au retour.
- **Coût :** aucune dépense, activation de facturation ou modification des paramètres de paiement.

---

## V513 — compléter le contrat des durées d'extension animale · 1er janvier 2027

- **État initial vérifié :** branche publiée `develop/bloc1-v136`. Le rapport V512 et le journal ont été relus. `SUIVI/CONTINUITE.md` est toujours absent (404).
- **Validation V512 actualisée :** sur le SHA exact `3bd72326a0e2621a31db976361728f7c4296ae69`, suite complète #53138549818 **SUCCESS**, provisions animales #53138549820 **SUCCESS**, identité mensuelle #53138549823 **SUCCESS**, régressions Bloc 1 #53138549836 **SUCCESS**. Jobs et étapes de checkout/Node/test terminés avec succès.
- **Travail concret V513 :** ajout dans `animal_mission_lifecycle.test.js` d'un contrat complémentaire qui vérifie qu'une durée nulle ne modifie aucun registre et qu'une durée positive fractionnaire (0,1 mois) est arrondie à un mois pour le débit de provisions animales. Les assertions vérifient aussi le solde alimentaire et les agrégats de provisions.
- **Commit :** test `37a29260418455b7da7ff36df3dd6e2d6619e4a2`. Fichier modifié : `animal_mission_lifecycle.test.js`.
- **Tests V513 :** aucun test local revendiqué ; validation GitHub Actions sur le SHA exact `37a29260418455b7da7ff36df3dd6e2d6619e4a2` : suite complète #53145226790 **SUCCESS**, régressions Bloc 1 #53145226757 **SUCCESS**, identité mensuelle #53145226716 **SUCCESS**, provisions animales #53145226767 **SUCCESS**. Checkout exact, Node.js 22 et étapes de test terminés en succès.
- **Avancement :** delta métier +0 ; score inchangé à 82,02 % (72 terminées, 2 en cours, 15 à faire sur 89). Bloc 1 seulement ; Bloc 2 non commencé.
- **Prochain travail :** confirmer la CI sur le SHA V513 puis reprendre la réconciliation des provisions d'expédition au lancement, prolongation, cycle mensuel et retour, sans modifier les règles métier validées sans preuve.
- **Coût :** aucune dépense, activation de facturation ou modification des paramètres de paiement.

---

## V512 — rejeter les durées négatives de prolongation d'expédition · 1er janvier 2027

- **État initial vérifié :** branche publiée `develop/bloc1-v136`; référentiel Bloc 1, rapport V511 et journal horaire relus. `SUIVI/CONTINUITE.md` absent (404).
- **Correction moteur :** `chargeExpeditionAnimalExtension()` rejette maintenant les durées non finies ou négatives avec `invalid_duration`. Les durées zéro restent sans débit ; les durées positives conservent l'arrondi au mois supérieur. Aucun coefficient ni coût animal modifié.
- **Test ajouté :** `animal_mission_lifecycle.test.js` couvre `-1` et `"-0.5"`, et vérifie que le solde de nourriture et le registre de provisions restent inchangés.
- **Commits :** moteur `722d5aa33be018db193ff1e788c3218998d3c2d9` ; test `3bd72326a0e2621a31db976361728f7c4296ae69`. Rapport : `SUIVI/LIVRAISON_BLOC1_V512_2027-01-01.md`.
- **CI :** run provisions #53138545742 sur le SHA moteur terminé SUCCESS. Sur le SHA exact du test `3bd72326a0e2621a31db976361728f7c4296ae69`, suite complète #53138549818, provisions #53138549820, identité mensuelle #53138549823 et régressions Bloc 1 #53138549836 sont déclenchés et encore QUEUED au moment de cette entrée. Aucun succès global revendiqué.
- **Avancement :** delta métier +0 ; score inchangé à 82,02 % (72 terminées, 2 en cours, 15 à faire sur 89). Bloc 1 seulement ; Bloc 2 non commencé.
- **Prochain travail :** vérifier les quatre workflows et leurs journaux sur le SHA exact, corriger toute régression, puis poursuivre la réconciliation provisions départ/prolongation/mois/retour.
- **Coût :** aucune dépense, activation de facturation ou modification des paramètres de paiement.

---

## V510 — restaurer la compatibilité des registres partiels de provisions · 1er janvier 2027

- **État initial vérifié :** branche publiée `develop/bloc1-v136`. Référentiel Bloc 1, livraisons V508/V509 et journal horaire relus. `SUIVI/CONTINUITE.md` absent (404).
- **Correction moteur :** dans `chargeExpeditionAnimalExtension()`, l'égalité stricte entre `totalProvisions` et la somme équipe+animal n'est appliquée que lorsque les deux composantes sont explicitement présentes. Une composante équipe absente dans une ancienne sauvegarde est inconnue, pas un zéro certain. Les contrôles de validité numérique, non-négativité et couverture minimale des composantes connues restent actifs.
- **Régressions ciblées concernées :** prolongation d'expédition avec compagnon (ancien test ligne 611) et compagnon historique avec total déjà renseigné. Les cas de solde alimentaire manquant et de durée décimale doivent encore être confirmés par exécution.
- **Fichier moteur :** `engine.js`, commit `dada5ce1a38b35fab1b1267187b4de67b14b713d`. Rapport : `SUIVI/LIVRAISON_BLOC1_V510_2027-01-01.md`, commit documentaire `d9f3d2727c4e11d64bb6d6e9437a44407c6a175e`.
- **Tests :** pas de tests locaux revendiqués. Recherche des runs GitHub Actions de type push sur le SHA moteur exact `dada5ce1a38b35fab1b1267187b4de67b14b713d` : aucun run retourné au moment de cette entrée. Aucun succès CI n'est revendiqué ; validation complète à obtenir.
- **Avancement :** delta +0 ; aucun pourcentage modifié. Bloc 1 uniquement, Bloc 2 non commencé.
- **Prochain travail :** obtenir la suite complète sur le SHA V510, examiner les journaux, puis confirmer/corriger les deux cas restants (solde nourriture historique et durée numérique/chaîne).
- **Coût :** aucune dépense, activation de facturation ou modification des paramètres de paiement.

---

## V509 — diagnostic CI V508 et retour à corriger · 1er janvier 2027

- **État initial vérifié :** branche publiée `develop/bloc1-v136`. Référentiel V507, rapport V508 et journal horaire relus. `SUIVI/CONTINUITE.md` absent (404).
- **Contrôle CI demandé par V508 :** run complet #53113402302 terminé **FAILURE** sur le SHA exact `60584cdd8b3f9273191c0a7f5dce8a1da7236801`. Checkout exact et Node.js 22 réussis ; 676 tests exécutés, 672 passés, 4 échoués. Échecs identifiés : `animal_mission_lifecycle.test.js:611` (prolongation d'expédition), `animal_mission_provision_identity_guard.test.js:33` (compagnon historique), `:79` (solde nourriture historique), `:122` (compatibilité durée numérique/texte). Les workflows mensuel #53113402238, provisions #53113402274 et régressions #53113402248 ont également conclu FAILURE sur ce SHA.
- **Diagnostic :** la nouvelle validation stricte de V508 refuse des registres historiques incomplets/incompatibles avec le contrat de compatibilité antérieur. Le test ajouté isolément n'a pas suffi à préserver les chemins historiques. Le résultat V508 ne peut donc pas être considéré comme validé sans régression.
- **Fichiers modifiés dans ce cycle :** aucun fichier moteur/test modifié ; aucune correction ou relance réussie revendiquée. Le journal et le présent rapport documentent le résultat CI observé.
- **Progression :** delta +0 ; aucun pourcentage modifié. Bloc 1 uniquement ; Bloc 2 non commencé.
- **Prochaine action impérative :** restaurer la compatibilité des registres historiques sans accepter un total explicitement contradictoire lorsqu'il est complet et fiable ; ajouter des tests de migration/registre partiel pour les quatre cas, puis relancer les quatre workflows et la suite complète sur le nouveau SHA exact.
- **Coût :** aucune dépense, activation de facturation ou modification des paramètres de paiement.

---

## V508 — rejet des totaux de provisions d'expédition incohérents · 1er janvier 2027

- **État initial vérifié :** branche publiée `develop/bloc1-v136`. Référentiel Bloc 1 V507, rapport V507, journal horaire et workflow `.github/workflows/bloc1-regressions.yml` relus. `SUIVI/CONTINUITE.md` absent (404).
- **Défaut corrigé :** `chargeExpeditionAnimalExtension()` pouvait accepter un total explicite égal aux seules provisions animales alors que des provisions d'équipe étaient également inscrites. Le contrôle vérifie désormais la somme complète (équipe + animal), avec tolérance de 0,01 pour le total explicite.
- **Test ajouté :** `animal_mission_lifecycle.test.js` vérifie le rejet `invalid_provision_ledger` et l'absence de débit ou mutation en cas de total incohérent.
- **Fichiers modifiés :** `engine.js`, `animal_mission_lifecycle.test.js`. Rapport : `SUIVI/LIVRAISON_BLOC1_V508_2027-01-01.md`.
- **Commits :** moteur `d87517b747eff672ff92ffc1cead7753e48e531d` ; test `60584cdd8b3f9273191c0a7f5dce8a1da7236801`.
- **CI :** suite complète #53113402302 sur SHA exact `60584cdd8b3f9273191c0a7f5dce8a1da7236801`, état **queued** à la rédaction. Aucun résultat final ni succès revendiqué ; journaux à consulter après achèvement.
- **Progression :** delta +0 ; correction de robustesse, aucune tâche métier clôturée. Pourcentages inchangés. Bloc 1 uniquement, Bloc 2 non commencé.
- **Prochaine action :** vérifier la conclusion et les journaux du run #53113402302, puis poursuivre l'audit des écritures de provisions au lancement/prolongation/retour.
- **Coût :** aucune dépense, activation de facturation ou modification des paramètres de paiement.

---


## V505 — contrat de charges discrètes d'entretien des bâtiments · 1er janvier 2027

- **État initial vérifié :** branche `develop/bloc1-v136`, HEAD avant cette livraison V504 suivi documentaire ; référentiel Bloc 1 et rapport V504 relus. `SUIVI/CONTINUITE.md` absent (404).
- **Travail concret :** ajout de `building_maintenance_discrete_counts.test.js`. Le test verrouille le contrat déjà implémenté par `buildingCount()` : seuls les nombres entiers non négatifs et finis de bâtiments génèrent des charges ; les valeurs numériques textuelles sont converties, les fractions sont tronquées, les valeurs négatives/non finies/non numériques donnent zéro. Il vérifie aussi que le calcul ne réécrit pas les quantités sauvegardées.
- **Intégration CI :** ajout du chemin du nouveau test à `.github/workflows/bloc1-regressions.yml`. Commits : test `de286c1d89ce3c14b185aeb483cee8711b71b426`, workflow `1694e0b21ecb8576821baab872b92f8cf8831f1a`.
- **Tests GitHub Actions :** push du commit workflow `1694e0b21ecb8576821baab872b92f8cf8831f1a` a déclenché suite complète #53107281487 et régressions Bloc 1 #53107281501. Au moment de cette entrée, les deux runs ont checkouté le SHA exact ; jobs encore en cours. Aucun succès final n'est revendiqué avant lecture des conclusions et journaux.
- **Progression :** delta +0 ; test de contrat/robustesse, sans clôture d'une tâche métier du classeur. Bloc 1 uniquement, Bloc 2 non commencé. Aucune règle économique, aucun coefficient et aucune dépense/facturation modifiés.
- **Fichiers modifiés :** `building_maintenance_discrete_counts.test.js`, `.github/workflows/bloc1-regressions.yml`, présent journal.
- **Prochain travail :** après validation CI, reprendre le rapprochement des provisions d'expédition au lancement, prolongation, retour et cycle mensuel ; vérifier séparément l'entretien des bâtiments dans le cycle mensuel.
- **Coût :** aucune dépense, activation de facturation ou modification des paramètres de paiement.

---

## V504 — ignorer les entrées animales historiques malformées pendant les soins · 1er janvier 2027

- **État initial vérifié :** branche `develop/bloc1-v136`, HEAD `e63e79eb854491b4428193cd93017f5a6715f115`. Référentiel Bloc 1 et livraison V503 relus. `SUIVI/CONTINUITE.md` absent (404).
- **Défaut reproduit par inspection :** `careAnimals()` parcourait directement le registre. Une entrée `null` ou primitive provoquait une exception malgré le contrat de tolérance aux anciennes sauvegardes malformées.
- **Correction moteur :** ignorer les entrées non-objets lors du comptage d'identités et du soin ; les exclure aussi du décompte final des animaux disponibles. Les compagnons valides conservent leur ration et leurs effets de soin.
- **Test ajouté :** `animal_care_invalid_condition_values.test.js` couvre un registre contenant `null`, une chaîne et un compagnon valide ; assertions sur l'absence de crash, le débit, les effets de soin et le décompte disponible.
- **Commits :** moteur `e3d91cc1f7ae6600eac466844f53063e0f1eec1d` ; test `082390daa27bf403476a886f6f890cc0bc018cc9`. Rapport détaillé `SUIVI/LIVRAISON_BLOC1_V504_2027-01-01.md`.
- **CI :** workflows Bloc 1 déclenchés par le push moteur ; suite complète #53075767904 déclenchée sur le SHA de test `082390daa27bf403476a886f6f890cc0bc018cc9`. Suite complète #53075767904 sur le SHA exact du test `082390daa27bf403476a886f6f890cc0bc018cc9` : SUCCESS, 672/672, 0 échec ; journal confirmé (checkout exact, Node.js 22.24.0, compteurs TAP). Workflows ciblés sur le commit moteur : régressions Bloc 1 417/417, identité animale 26/26, identité mensuelle 87/87, provisions animales 55/55 et recherche active validée, tous SUCCESS. Aucun test local revendiqué.
- **Progression :** delta +0 ; aucun pourcentage modifié. Bloc 1 uniquement, Bloc 2 non commencé. Aucune règle économique, coût, priorité de rationnement, dépense ou paramètre de facturation modifié.
- **Prochain travail :** vérifier tous les résultats CI sur leurs SHA exacts, puis poursuivre l'audit des écritures de provisions au lancement/prolongation/retour et au cycle mensuel. Décision V460 sur la priorité en pénurie toujours réservée à un arbitrage métier.
- **Coût :** aucune dépense, activation de facturation ou modification des paramètres de paiement.

---

## V475 — contrat de sauvegarde/rechargement avant annulation d'un sauvetage IA · 30 décembre 2026

- **État initial vérifié :** branche publiée `develop/bloc1-v136`. HEAD initial constaté dans l'historique : `2c51b8db7514cc7934d4970ac3c53fb7f326743c`, avec V474 déjà livré. Référentiel Bloc 1 et livraisons V471/V474 relus. `SUIVI/CONTINUITE.md` absent (404).
- **Travail concret :** ajout dans `ai_prisoner_rescue.test.js` d'un scénario qui lance un sauvetage IA, sérialise/recharge l'état, corrompt ensuite une réservation d'équipier, crée une réservation orpheline hors équipe, puis vérifie l'annulation sélective.
- **Contrat vérifié par assertions dans le nouveau test :** la réservation étrangère reste intacte ; l'équipier encore lié est libéré ; l'habitant hors équipe portant l'identifiant de mission est libéré ; la mission est retirée ; le prisonnier reste détenu ; les provisions ne sont pas remboursées/consommées une seconde fois ; aucune mission de remplacement n'est lancée dans le même tick.
- **Fichier et commit :** `ai_prisoner_rescue.test.js`, commit `1b3151026149be232df98222852318a6125162bb`. Aucun changement moteur ni règle économique.
- **Tests GitHub Actions :** le workflow ciblé `Bloc 1 — régressions affectations et repos` (#52802247207) a bien été déclenché par le push et a vérifié le checkout du SHA exact `1b3151026149be232df98222852318a6125162bb`. Run #52802247207 terminé **SUCCESS** sur le SHA exact : job `legacy-rest-regressions`, Node.js configuré, checkout exact et étape de tests terminés avec succès. Journaux consultés : **395 tests, 395 passés, 0 échec, 0 annulé, 0 ignoré**. Le nouveau test figure dans ce lot. Aucun run de suite complète n'a été déclenché par ce fichier seul.
- **Avancement officiel :** delta **+0** ; aucun pourcentage modifié, car un test de robustesse ne clôt pas une tâche métier du classeur. Bloc 1 uniquement ; Bloc 2 non commencé.
- **Livraison détaillée :** `SUIVI/LIVRAISON_BLOC1_V475_2026-12-30.md`, commit documentaire `e520add0b6929b52bba2514d558e3b58d53fa37a`.
- **Prochain travail :** poursuivre l'audit des transitions de sauvetage après rechargement (retour et attente de logement), sans toucher aux coefficients économiques.
- **Coût :** aucune dépense, facturation ou modification des paramètres de paiement.

---

## V471 — libération des compagnons au retour des expéditions IA historiques · 30 décembre 2026

- **État initial vérifié :** branche `develop/bloc1-v136`, HEAD de départ `f546b837d0493383f520fa1dba877999f865c826`. Journal horaire et référentiel Bloc 1 relus. `SUIVI/CONTINUITE.md` absent (404), sans création fictive.
- **Anomalie reproduite :** `advanceAIMissions()` ne libérait un compagnon au retour normal que si `mission.animalId` était renseigné. Une sauvegarde historique pouvait perdre ce pointeur mais conserver `animal.missionId`, laissant l'animal réservé après la fin de mission.
- **Test rouge préalable :** ajout d'un scénario de retour IA historique sans `animalId` dans `animal_mission_lifecycle.test.js`, commit `2014c737e37a27124d4e1056de1093ee2271fdb5`. Le workflow provisions #52770527824 a reproduit l'échec attendu : `missionId` de l'animal restait `M-legacy-return`. Ce run sur le commit de test est volontairement rouge ; ne pas le confondre avec la validation finale.
- **Correction moteur :** le retour IA appelle désormais `releaseMissionAnimal(actor,m.id,m.animalId??null)` avant le retrait de la mission. Le helper conserve les vérifications d'identité/propriété pour les pointeurs explicites et récupère une seule réservation historique si le pointeur est absent. Les identités ambiguës restent réservées, sans choix arbitraire. Aucune règle économique, provision, récompense ou coefficient n'a changé.
- **Fichiers et commits :** test `animal_mission_lifecycle.test.js`, commit `2014c737e37a27124d4e1056de1093ee2271fdb5`, blob `ca6cf0128837c862947e4719ba3d63a4799fb354`. Moteur `engine.js`, commit final code `8b586c7f1a0b0ed380da4a8dc8deb6dee40e38d5`, blob `2b3242e5627643038844930d136eb175da0189cb`.
- **Validation CI sur le SHA final exact `8b586c7f1a0b0ed380da4a8dc8deb6dee40e38d5` :** suite complète #52770625955 **617/617**, régressions Bloc 1 #52770625836 **393/393**, identité animale #52770625750 **26/26**, provisions animaux #52770625925 **53/53**, identité mensuelle #52770625915 **85/85**, recherche active #52770625770 **26/26**. Six workflows SUCCESS, zéro échec. Les métadonnées confirment le SHA exact ; journaux de jobs consultés et résultats vérifiés. Node.js 22 pour la suite complète, Node.js 20 pour le workflow mensuel.
- **Livraison détaillée :** `SUIVI/LIVRAISON_BLOC1_V471_2026-12-30.md`, commit documentaire `e012e377c79910d755d64889c84b2d5daadfd823`.
- **Périmètre et progression :** Bloc 1 uniquement ; Bloc 2 non commencé. Pourcentage officiel inchangé : correction de robustesse et compatibilité des sauvegardes historiques, sans clôture d'une tâche métier complète. Aucune dépense, facturation ou modification des paramètres de paiement ; automatisations inchangées.
- **Prochain travail :** comparer les chemins de retour/annulation des expéditions joueur et IA, en particulier les sauvetages, et vérifier la cohérence des réservations après sauvegarde/rechargement.
- **Coût :** aucune dépense, activation de facturation ou modification des paramètres de paiement.

---

## V470 — annulation sûre d'une expédition IA à équipe corrompue · 30 décembre 2026

- **État initial vérifié :** branche publiée `develop/bloc1-v136`, HEAD avant livraison V470 `85d336669f167e7e7d513fea7d80ae1e126827a1`. Journal horaire relu ; référentiel `SUIVI/REFERENTIEL_PERIMETRE_BLOC1.md` relu. `SUIVI/CONTINUITE.md` reste absent (404), sans créer de fichier fictif.
- **Anomalie reproduite :** lorsqu'une mission IA possède une équipe mal formée, `missionTeamIndexes()` renvoie une liste vide. Le chemin `invalid_mission_team` libérait les membres via ces indices et laissait donc des habitants avec un `missionId` orphelin. Pour les anciennes sauvegardes sans `animalId`, un compagnon unique pouvait aussi rester réservé.
- **Tests rouges préalables :** commit de tests `709b7ac55f423295e191dd5c771bd7c5e100e586`. Les workflows ont reproduit l'échec attendu : compagnon toujours réservé. Première correction moteur `d4132aa142722af4ca36481d772d6ae1872c1304` : la libération du compagnon passait, mais les journaux ont révélé l'habitant encore réservé. Ce défaut résiduel a été corrigé avant validation finale.
- **Correction finale moteur :** dans l'annulation `invalid_mission_team`, le moteur parcourt maintenant les habitants et libère ceux dont `missionId` correspond exactement à la mission annulée. Il appelle également `releaseMissionAnimal(actor,m.id,m.animalId??null)`, qui libère uniquement un compagnon unique et conserve les réservations animales ambiguës. Aucune récompense n'est accordée à une mission annulée. Aucun coût, seuil, coefficient, provision ou règle nominale n'a changé.
- **Tests ajoutés :** `animal_mission_lifecycle.test.js` couvre (1) équipe corrompue avec habitant et compagnon uniques réservés : libération des deux, fatigue normale du compagnon, aucune récompense et audit d'intégrité propre ; (2) deux compagnons orphelins ambigus : aucun choix arbitraire, réservations conservées.
- **Fichiers et commits :** test `animal_mission_lifecycle.test.js`, commit `709b7ac55f423295e191dd5c771bd7c5e100e586`, blob `daf0802d9e8264170ffc7ae325c65228804f200d`. Moteur `engine.js`, commit final code `85d336669f167e7e7d513fea7d80ae1e126827a1`, blob `37f9b42a41caa9edb39ef05208e2d7aafae77896`.
- **Validation CI sur le SHA final exact `85d336669f167e7e7d513fea7d80ae1e126827a1` :** suite complète #52760577145 **615/615**, régressions Bloc 1 #52760577196 **392/392**, identité animale #52760577134 **26/26**, provisions animaux #52760577180 **52/52**, identité mensuelle #52760577242 **84/84**, recherche active #52760577136 **26/26**. Six workflows SUCCESS, zéro échec. Les métadonnées confirment le SHA exact ; les journaux confirment le checkout et les résultats. Node.js 22 pour cinq jobs, Node.js 20 pour le workflow mensuel.
- **Livraison détaillée :** `SUIVI/LIVRAISON_BLOC1_V470_2026-12-30.md`, commit documentaire `4973c037a2b01d63b750e4579d9c4bdbc9287b6f`.
- **Périmètre et progression :** Bloc 1 uniquement ; Bloc 2 non commencé. Pourcentage officiel inchangé : correctif de robustesse et contrats de régression, sans clôture d'une tâche métier complète. Aucun paiement, dépense ou activation de facturation ; aucune modification d'automatisation.
- **Prochain travail :** poursuivre l'audit des annulations et retours d'expéditions joueur/IA : réservations habitants/animaux, provisions, récompenses, sauvegarde/rechargement ; garder les identités ambiguës en quarantaine.
- **Coût :** aucune dépense, activation de facturation ou modification des paramètres de paiement.

---

## V469 — normaliser la fatigue lors de la libération d'une mission historique · 30 décembre 2026

- **État initial vérifié :** branche publiée `develop/bloc1-v136`, tête avant suivi `95f9653ff6513dcecb74ae2f1d0cfa1fab1d03a4`. Dépôt public, droits push disponibles. Le fichier `SUIVI/CONTINUITE.md` reste absent ; décisions reprises du journal horaire et du référentiel Bloc 1.
- **Anomalie trouvée :** V468 avait normalisé les fatigues non finies dans `releaseAnimalFromMission()`, mais le chemin de compatibilité `releaseMissionAnimal(actor, missionId, null)` conservait une logique différente : `Infinity` pouvait produire 100 au lieu de 12, contrairement au contrat V468.
- **Test rouge préalable :** ajout de trois cas `Infinity`, `-Infinity`, `NaN` pour une mission historique sans pointeur `animalId`. Commit du test `a9364871002e0e671b85b16d1d897347ad3e75c7` ; le workflow ciblé identité animale #52759674807 a échoué avant correction (confirmation du défaut).
- **Correction moteur :** le chemin mission-scopé applique maintenant la même conversion explicite et le même repli à zéro pour toute fatigue non finie, puis ajoute 12 et borne le résultat entre 0 et 100. Aucun coût, seuil de disponibilité, gain, coefficient ou règle de mission n'a changé.
- **Fichiers modifiés :** `engine.js` (commit `95f9653ff6513dcecb74ae2f1d0cfa1fab1d03a4`) ; `animal_mission_release_duplicate_identity_contract.test.js` (commit `a9364871002e0e671b85b16d1d897347ad3e75c7`).
- **Validation CI sur le SHA final exact `95f9653ff6513dcecb74ae2f1d0cfa1fab1d03a4` :**
  - Régressions Bloc 1 #52759681493 : SUCCESS, **390/390**, 0 échec ; job `163296949360`, checkout et Node.js confirmés.
  - Suite complète #52759681456 : SUCCESS, **613/613**, 0 échec ; job `163296950495`, journal complet relu, checkout exact et Node.js 22 confirmés.
  - Identité animale #52759681509 : SUCCESS, **26/26**, 0 échec ; job `163296949870`.
  - Provisions animales #52759681504 : SUCCESS, **50/50**, 0 échec ; job `163296948959`.
  - Identité mensuelle #52759681414 : SUCCESS, **82/82**, 0 échec ; job `163296949494`.
- **Conclusion :** le repli de compatibilité historique est désormais aligné sur le chemin standard. La suite complète et les régressions ciblées passent sur le même SHA final. Aucun pourcentage officiel augmenté : correctif de robustesse et contrat de non-régression, sans clôture d'une tâche métier complète. Bloc 1 reste ouvert ; Bloc 2 non commencé.
- **Prochain travail :** poursuivre l'audit du cycle complet des expéditions (annulation, provisions, retour, fatigue et sauvegarde/rechargement), en gardant la règle d'identité stricte ; reprendre séparément la décision métier non validée sur la priorité d'alimentation des compagnons en pénurie avant toute modification correspondante.
- **Coût :** aucune dépense, activation de facturation ou modification des paramètres de paiement.

---

## V468 — fiabiliser la fatigue des compagnons au retour de mission · 30 décembre 2026

- **État initial vérifié :** branche publiée `develop/bloc1-v136` ; tête finale avant cette entrée de suivi `39b83457a7efbbbecc7d29a045b265d340c54292`. Journal horaire relu. `SUIVI/CONTINUITE.md` absent (404), sans créer de fichier de continuité fictif.
- **Validation V467 récupérée :** sur le commit exact `4d27c71492ffae2739af59875b79740bae44c938`, suite complète #501 **604/604**, régressions #656 **381/381**, identité animale #107 **20/20** ; trois workflows SUCCESS, zéro échec. Les journaux confirment le fetch/checkout du commit exact.
- **Défaut V468 :** `releaseAnimalFromMission()` additionnait directement 12 à `animal.fatigue`. Pour une ancienne sauvegarde contenant la valeur texte `"10"`, l'opérateur `+` concaténait et le clamp transformait ensuite `"1012"` en 100, au lieu de la fatigue attendue 22. Une fatigue non finie devait aussi être normalisée avant calcul.
- **Correction moteur :** conversion explicite en nombre ; toute valeur de fatigue non finie est remplacée par 0 avant l'ajout normal de 12 points. Les règles de repos, disponibilité et coût de mission ne changent pas.
- **Tests V468 ajoutés :** `animal_mission_release_duplicate_identity_contract.test.js` couvre fatigue textuelle `"10"` (résultat 22), `Infinity` et `NaN` (résultat 12), en vérifiant aussi la libération de réservation, la disponibilité et la suppression du pointeur de mission.
- **Fichiers moteur/tests :** `engine.js` commit `ad80785c30b43c5c2dc40f9d91e846ade2bfb8ac`, blob vérifié `bf16fcb42ac133a7c0f09e751931c5c97e608643` ; `animal_mission_release_duplicate_identity_contract.test.js` commit `0aaa5746416d6c208bd8fc50faa6bd071abeece9`, blob `1de4462dc132ec9f79dc167609ab402241a786d4`.
- **Première validation V468 :** tests ciblés animaux #112 SUCCESS **25/25** sur le commit `0aaa5746416d6c208bd8fc50faa6bd071abeece9`. Première suite complète #509 : **605/612**, 7 échecs ; régressions #664 : **384/389**, 5 échecs. L'analyse des journaux a montré que les assertions UI attendaient encore l'ancien appel direct `releaseAnimalFromMission`, alors que l'interface utilise le helper mission-scopé `releaseMissionAnimal`. Deux tests de sauvetage exécutaient aussi le script UI avec un faux `window` sans fournir le helper moteur attendu.
- **Correction des tests d'intégration :** les contrats `player_expedition_launch_contract.test.js` et `player_expedition_production_wiring.test.js` vérifient désormais l'appel mission-scopé réellement utilisé par l'interface. `prisoner_rescue_ui_contract.test.js` fournit le stub de helper manquant dans ses deux scénarios de retour. Aucun changement de comportement UI ou de règle de jeu.
- **Commits de correction de tests :** `player_expedition_launch_contract.test.js` commit `127d2a23df38a34ae0a066163434f9f778b81733`, blob `d1499dac6c365856f3670960514cb1b9c1e0538d` ; `player_expedition_production_wiring.test.js` commit `4c49f9fa396845cd1fc28035a56551ddbbcef29f`, blob `dff89e86106a5250a17b0e65370cdb10dd0bf388` ; `prisoner_rescue_ui_contract.test.js` commit final `39b83457a7efbbbecc7d29a045b265d340c54292`, blob `35e4d0a927bd438dc368c842f6e00a2bb69e7cc3`.
- **Validation finale V468 :** suite complète #512 SUCCESS sur le commit exact `39b83457a7efbbbecc7d29a045b265d340c54292` : **612/612**, 0 échec. Régressions ciblées #666 SUCCESS sur le commit exact `4c49f9fa396845cd1fc28035a56551ddbbcef29f` : **389/389**, 0 échec. Contrats animaux #112 SUCCESS sur `0aaa5746416d6c208bd8fc50faa6bd071abeece9` : **25/25**, 0 échec. Les journaux montrent le checkout des SHA concernés ; seuls des avertissements de dépréciation Node/actions subsistent.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé. Pourcentage officiel inchangé : correction de robustesse et contrats de non-régression, sans clôture d'une tâche métier complète. Aucune dépense, facturation ou modification de paiement.
- **Prochain travail :** poursuivre l'audit du cycle complet des expéditions (annulation, retour, provisions, fatigue et sauvegarde/rechargement), puis couvrir les scénarios joueur et IA avec des tests appariés.

---

## V467 — protéger l'adoption animale contre un solde alimentaire invalide · 30 décembre 2026

- **État initial et validation V466 :** branche `develop/bloc1-v136` vérifiée ; continuité et suivi horaire relus. La CI V466 est maintenant terminée avec succès sur le SHA exact `134d764ea6eb17f7b3f950008bfd8d6c42b3fee7` : suite complète **603/603**, régressions ciblées **380/380**, zéro échec. Les deux journaux confirment le checkout du SHA, Node.js 22 et l'exécution réussie des deux tests ajoutés V466.
- **Nouvelle anomalie :** `adoptAnimal()` utilisait `(actor.food||0)<2`. Un solde explicite `Infinity` pouvait passer le contrôle de prix et être décrémenté sans devenir valide ; les soldes `NaN` ou négatifs n'étaient pas explicitement rejetés. De plus, la liste `animals` était initialisée avant le contrôle des ressources.
- **Correction moteur :** validation du solde alimentaire avant toute création de liste ou dépense. Solde explicite non fini ou négatif => `invalid_food_balance`. Champ absent reste un solde nul et conserve le refus historique `insufficient_food`.
- **Tests ajoutés :** trois soldes invalides ; vérification que le solde ne change pas et qu'aucune liste d'animaux n'est créée. Cas de compatibilité pour une sauvegarde sans champ `food`.
- **Fichiers modifiés :** `engine.js` commit `8df72797bc53589d593f16b36a22bfe71acda38c` ; `animal_mission_provision_identity_guard.test.js` commit `05ca9b047bc04c8409233b5aa390127920e5ebec`.
- **Validation V467 :** modifications relues après publication. CI du SHA final en attente au moment de cette entrée ; aucun résultat V467 n'est revendiqué avant achèvement des workflows.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé ; règles nominales, coûts et pourcentage officiel inchangés. Aucune dépense ni modification de facturation/paiement.
- **Prochain travail :** valider V467 par les deux workflows, examiner les journaux et poursuivre l'audit des autres opérations d'adoption/soins qui consomment des ressources.
- **Coût :** aucune dépense, activation de facturation ou modification des paramètres de paiement.

---

## V467 — aucune prise en charge animale avec un stock alimentaire corrompu · 30 décembre 2026

- **État initial :** branche `develop/bloc1-v136` vérifiée ; continuité `SUIVI/CONTINUITE.md` absente (404) ; journal horaire et livraison V465 relus. La V466 a été relue dans `engine.js` et dans ses tests.
- **Validation V466 récupérée :** sur le SHA de code `134d764ea6eb17f7b3f950008bfd8d6c42b3fee7`, le workflow complet #500 est SUCCESS : 603 tests réussis, 0 échec ; le workflow de régressions #655 est SUCCESS : 380 tests réussis, 0 échec. Les jobs ont tous terminé en SUCCESS ; les journaux ont été récupérés. Avertissements de dépréciation Node/actions seulement, aucun échec de test.
- **Tâche V467 :** ajouter un contrat de non-régression à `animal_monthly_duplicate_identity_contract.test.js`. Les valeurs alimentaires `Infinity`, `NaN` et négatives doivent être assainies à zéro par `careAnimals`, sans nourrir gratuitement un compagnon ; le résultat attendu est une pénurie normale, avec santé, confiance et fatigue mises à jour selon la règle de manque de nourriture.
- **Code moteur :** inchangé dans V467 ; le comportement déjà présent est désormais verrouillé par un test de contrat. Aucun coût d'alimentation ni règle nominale modifiés.
- **Fichier modifié :** `animal_monthly_duplicate_identity_contract.test.js`, blob vérifié `2d8a1e560ec54b23a1398343508ba66f03e6c4da`; commit `4d27c71492ffae2739af59875b79740bae44c938`.
- **CI V467 :** trois workflows déclenchés sur le commit V467 : régressions #656 (run `52749428786`), suite complète #501 (`52749428713`) et identité animale #107 (`52749428807`). Au moment de cette entrée, les trois jobs sont encore en cours ; aucun résultat final n'est revendiqué.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé ; pourcentage officiel inchangé. Aucun frais, facturation ou paramètre de paiement modifié.
- **Prochain travail :** récupérer les statuts finaux et journaux des trois workflows V467, corriger toute régression éventuelle puis poursuivre les contrats d'intégrité des ressources animales et des expéditions.

---

### Complément de validation V467 — 30 décembre 2026 13:24

- Workflow ciblé identité animale #107 : **SUCCESS**, job `163262358308`, **20/20 tests réussis**, dont le nouveau contrat de solde alimentaire corrompu. Journal récupéré et vérifié : aucun échec.
- Workflows régressions #656 (job `163262358854`) et suite complète #501 (job `163262357737`) : encore `in_progress` au dernier contrôle ; leurs résultats finaux restent en attente et ne sont pas déclarés réussis.
- Commit exact testé : `4d27c71492ffae2739af59875b79740bae44c938` (commit de test V467). La mise à jour documentaire ci-dessous n'altère pas ce SHA testé.


## V466 — refuser un débit de provisions sur un solde alimentaire invalide · 30 décembre 2026

- **État initial vérifié :** branche publiée `develop/bloc1-v136` ; entrée V465 et livraison V465 relues. `SUIVI/CONTINUITE.md` absent (404). La tête de référence V465 `dba1e35ec22ce091ea9588ae9f0c47a4f55298ca` a été contrôlée ; les workflows Bloc 1 et suite complète V465 sont SUCCESS sur ce SHA (378/378 et 601/601).
- **Défaut ciblé :** `chargeExpeditionAnimalExtension()` convertissait le solde alimentaire en `Math.max(0, Number(food)||0)`. Un solde corrompu à `Infinity` était donc accepté comme ressource disponible infinie et la tentative de débit pouvait être validée sans rétablir un état financier exploitable.
- **Correction moteur :** le débit d'une ration supplémentaire refuse maintenant un solde explicite négatif ou non fini avec `invalid_food_balance`, avant toute mutation. Un champ alimentaire absent reste traité comme zéro, conformément au comportement historique des anciennes sauvegardes. Aucun coût, coefficient, tarif animal ou règle de jeu nominale n'est modifié.
- **Tests ajoutés :** `animal_mission_provision_identity_guard.test.js` couvre `Infinity`, `NaN` et un solde négatif, vérifie l'absence de débit et l'absence de mutation des compteurs de mission ; un cas vérifie le comportement historique lorsque le champ food est absent.
- **Fichiers modifiés :** `engine.js` (commit `a70929ea45fef361c71bfef8593a24ca9b8ad9a1`, blob relu `e54e75e833fc2fbb7665813f5b4817f6436d1e46`) ; `animal_mission_provision_identity_guard.test.js` (commit `134d764ea6eb17f7b3f950008bfd8d6c42b3fee7`, blob relu `e6e556907982d01d66691fdc121ea7f7e5a66ec2`).
- **Validation :** relecture GitHub après écriture confirme le garde moteur et les deux nouveaux tests. Aucun test local exécuté. La recherche des workflows push sur le SHA final `134d764ea6eb17f7b3f950008bfd8d6c42b3fee7` a retourné une liste vide à deux reprises ; aucun résultat vert n'est revendiqué. La validation CI exacte reste à récupérer ou à déclencher via `workflow_dispatch` (workflow existant).
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé ; règles nominales et pourcentage officiel inchangés. Aucun coût, facturation ou paramètre de paiement modifié.
- **Prochain travail :** obtenir les deux workflows sur le SHA exact V466, lire les journaux et corriger toute régression ; poursuivre ensuite l'audit du cycle de provisions d'expédition.
- **Coût :** aucune dépense, activation de facturation ou modification des paramètres de paiement.

---

## V464 — réserver le soigneur uniquement aux habitants présents · 30 décembre 2026

- **État initial vérifié :** dépôt public `arnorafter/jeu-schtroumpfs`, branche publiée `develop/bloc1-v136`, tête avant intervention `43f9ba9944da12587445af4e53a26e2027f16c66`. Le journal horaire a été relu jusqu'aux dernières entrées V463 ; `SUIVI/CONTINUITE.md` est absent de la branche (404). `engine.js`, `ai_health_allocation.test.js` et `.github/workflows/bloc1-regressions.yml` ont été inspectés.
- **Tâche Bloc 1 :** verrouiller la règle déjà commentée dans `allocateAI` : un habitant malade qui est en mission ne peut pas recevoir les soins mensuels et ne doit donc pas, à lui seul, réserver un poste de soigneur au village.
- **Test ajouté :** scénario avec deux jardiniers disponibles aux compétences/fatigue égales (santé 95 et 100), une infirmerie, et un troisième habitant malade (santé 60) mais réservé à une expédition. Le poste de jardinier doit revenir au résident en meilleure santé ; le compagnon en mission conserve son rôle et sa réservation.
- **Fichier modifié :** `ai_health_allocation.test.js` uniquement. Commit `7fb7c9d7cdd572dd4d322244d08a9ac6a078a9ff`, blob `3bcc7ce1f9eb715de8a8c0e97f862b1c9bd85c05`. Le commit est créé sur `develop/bloc1-v136`.
- **CI :** la recherche des runs GitHub Actions pour l'événement push et le SHA exact `7fb7c9d7cdd572dd4d322244d08a9ac6a078a9ff` n'a pas encore retourné de workflow au moment de cette entrée. Aucun test local n'a été exécuté et aucun succès V464 n'est revendiqué. La validation CI reste à récupérer sur ce SHA exact.
- **Périmètre :** test de régression uniquement, aucun changement moteur ou de règle économique ; Bloc 1 uniquement ; Bloc 2 non commencé. Pourcentage officiel inchangé.
- **Prochain travail :** récupérer les workflows Bloc 1 et suite complète sur le SHA V464, lire les journaux, corriger toute régression éventuelle puis relancer les tests.
- **Coût :** aucune dépense, activation de facturation ou modification des paramètres de paiement.

---

## V430 — deuxième planche BD intégrée à l'introduction · 29 décembre 2026

- **État initial vérifié :** branche `develop/bloc1-v136` ; V429 relu ; `index.html` et la planche 1 inspectés. L'écran d'accueil utilise déjà une grille BD responsive et affiche les planches dans la fenêtre d'introduction d'une nouvelle partie.
- **Production BD :** création de `assets/planche-02-grenier.svg`, une planche autonome en quatre cases : (1) la tempête endommage le grenier ; (2) les trois peuples font l'inventaire ; (3) le menuisier explique qu'il manque des planches ; (4) le Grand Schtroumpf donne la priorité aux réserves avant l'hiver. Le clan noir conserve une peau anthracite distincte ; la Schtroumpfette garde ses cheveux cuivrés et une tenue végétale.
- **Intégration :** `index.html` référence maintenant la planche 2 immédiatement après la planche 1, dans l'introduction de toute nouvelle partie. Le rendu réutilise la grille responsive existante, sans script externe ni ressource distante.
- **Commits :** planche `4f38c8cf753e578af357ef6796ff09e98ac75c02` ; intégration accueil `11806450f81b65ce3003bf5b505849a5a07a806b`. Relecture après commit : SVG retrouvé sur la branche, quatre dialogues présents, référence HTML et titre PLANCHE 2 confirmés.
- **Validation :** validation structurelle par relecture des deux fichiers et des références. Pas de résultat de test navigateur automatisé déclaré. Déploiement Render déclenché par le commit ; statut à confirmer.
- **Périmètre :** production visuelle Bloc 1 uniquement ; aucun changement moteur ou règle économique ; Bloc 2 non commencé ; aucune facturation ni dépense activée. Pourcentage officiel inchangé.

## V429 — finaliser les dialogues de la planche BD d’introduction · 29 décembre 2026

- **État initial vérifié :** branche publiée `develop/bloc1-v136` ; V428 relu ; `index.html` confirme que la planche `assets/planche-trois-peuples.svg` est déjà intégrée à l’accueil de la première partie. Inspection du SVG : trois scènes dessinées (village bleu, clan noir à la peau anthracite, Amazones), mais les trois bulles de dialogue étaient vides.
- **Livraison visuelle :** les trois bulles sont maintenant renseignées directement dans l’illustration : « La clairière nous attend ! », « On protège les nôtres ! », « La forêt se découvre ! ». Les textes sont intégrés au SVG, donc restent nets sur iPhone et PC et ne dépendent d’aucune police ou image distante.
- **Fichier modifié :** `assets/planche-trois-peuples.svg` uniquement ; commit `f2320a9b9a81c0b96a614577f6cbbca2dfc926a5`, blob `b0b2d5d125eccaebcd6a87ccb99e6c0d08817009`. Relecture après commit : les trois dialogues sont présents.
- **Validation :** aucune suite CI n’a été déclenchée pour ce changement d’asset SVG seul ; ne pas lui attribuer les résultats CI V428. Déploiement Render déclenché sur ce commit, statut à confirmer après build.
- **Limite explicite :** cette livraison termine les bulles de la planche d’introduction existante ; elle ne constitue pas encore un chapitre BD complet, ni une refonte de tous les personnages du jeu. Les mécaniques du moteur n’ont pas été modifiées dans cette exécution.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé ; règles économiques et paramètres validés inchangés ; aucune facturation ni dépense activée. Pourcentage officiel inchangé.

## V428 — choisir le prochain habitant sûr après collision d’identité · 29 décembre 2026

- **État initial vérifié :** branche de travail publiée `develop/bloc1-v136` ; suivi V427 et règles de capture dans `engine.js` relus ; suite `prisoner_capture_release_exchange.test.js` et workflow `.github/workflows/bloc1-regressions.yml` inspectés.
- **Tâche Bloc 1 :** compléter la preuve de non-régression du nouveau garde d’identité V427. Le moteur parcourt les habitants admissibles et doit ignorer un candidat dont l’identifiant est déjà présent chez le captor, puis continuer avec le prochain candidat non conflictuel.
- **Modification :** ajout dans `prisoner_capture_release_exchange.test.js` d’un scénario où le premier habitant ciblé a une identité déjà utilisée par le captor et le second a une identité sûre. Le test exige la capture du second, la conservation du premier dans le village propriétaire, la baisse de population d’une unité, la dépense exacte de deux provisions et la création d’une seule fiche de détention.
- **Fichiers modifiés :** `prisoner_capture_release_exchange.test.js` uniquement ; aucun changement de règle ni de code moteur en V428.
- **Commit test :** `7bf1b2019a3fbdd76f2a9b76e6cb8cf791060c4e` ; blob relu `e1621ab0d869a6ea8788357b8e3d96f5b94cd0f2`.
- **CI V428 terminée sur le commit exact `7bf1b2019a3fbdd76f2a9b76e6cb8cf791060c4e` :** workflow régressions Bloc 1 #52529793241 (run 577), **SUCCESS 324/324**, zéro échec ; workflow complet #52529793209 (run 415), **SUCCESS 556/556**, zéro échec. Les deux journaux confirment le checkout de `develop/bloc1-v136` et la présence/exécution du nouveau scénario. Aucun test échoué, annulé ou ignoré.
- **Pourcentage officiel :** inchangé. Aucun incrément déclaré avant validation CI.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé ; aucune facturation, aucun paramètre de paiement ni aucune ressource Render modifiés.
- **Prochain travail :** confirmer la CI V428 sur le SHA exact ; ensuite étendre l’audit d’identité au contexte partagé des trois factions, car le garde actuel de `resolveCapture()` ne reçoit que les deux factions participantes.

## V427 — bloquer les collisions d’identité avant une capture · 29 décembre 2026

- **État initial vérifié :** branche `develop/bloc1-v136` ; suivi V426 relu ; `engine.js`, `prisoner_capture_release_exchange.test.js` et `.github/workflows/bloc1-regressions.yml` inspectés.
- **Défaut ciblé :** `resolveCapture()` écartait les doublons dans la liste des habitants ciblés, mais ne contrôlait pas si l’identifiant du futur prisonnier était déjà utilisé par un habitant ou une fiche de détention des deux factions participant à la capture. Les identifiants de secours générés pour les habitants sans identifiant pouvaient également entrer en collision.
- **Correction `engine.js` :** avant toute dépense de provisions, retrait d’habitant ou création de fiche de détention, chaque candidat est maintenant vérifié contre les habitants et prisonniers des deux factions. Un candidat en collision est écarté ; si aucun candidat sûr ne reste, l’opération renvoie `identity_conflict` sans mutation.
- **Tests `prisoner_capture_release_exchange.test.js` :** trois tests ajoutés : collision avec un habitant du captor, collision avec une fiche de détention existante (y compris un identifiant généré), collision avec une fiche de détention du village ciblé. Chaque scénario vérifie l’état complet avant/après.
- **Commits :** moteur `b3fa0d58842aef263b43d4c6663dadcd36b32bae` ; tests `d392bab773c84c74de2cb548fb08bcb5219d8591`.
- **CI :** deux workflows terminés en succès sur le SHA exact `d392bab773c84c74de2cb548fb08bcb5219d8591` (checkout de la branche `develop/bloc1-v136`) : régressions Bloc 1 #52525876282, job #162506737416 — **323/323**, zéro échec ; suite complète #52525876168, job #162506736439 — **555/555**, zéro échec. Les trois nouveaux tests V427 sont confirmés réussis dans les deux journaux. Aucun échec, test ignoré ou annulé.
- **Pourcentage officiel :** inchangé ; ce correctif ciblé ne clôt pas à lui seul un jalon de Bloc 1.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé ; aucune règle économique ni aucun paramètre de paiement modifié ; aucune dépense ni facturation.
- **Limite de portée :** `resolveCapture()` ne reçoit que les deux factions impliquées ; ce contrôle couvre donc toutes les fiches accessibles dans cette transaction, pas une vérification globale des trois factions. Une validation globale exige de la raccorder au contexte du monde partagé sans casser les appels existants.
- **Visuel / déploiement :** V427 modifie uniquement le moteur et ses tests, pas les illustrations ni l’interface BD. Le prototype référencé par le README reste `https://jeu-schtroumpfs.onrender.com` ; le statut de déploiement Render n’est pas confirmé par cette exécution.
- **Prochain travail :** confirmer la CI sur le SHA exact ; puis étudier une validation d’identité au niveau du monde partagé, capable de comparer les trois factions avant création ou migration d’une fiche.


## V426 — refuser les identités de prisonniers ambiguës avant un sauvetage · 29 décembre 2026

- **État initial vérifié :** branche publiée `develop/bloc1-v136` ; V425 et le suivi historique relus ; fichiers `engine.js`, `prisoner_rescue_resolution.test.js`, `save_persistent_storage.test.js` et workflow `.github/workflows/bloc1-regressions.yml` inspectés.
- **Validation V425 récupérée :** sur le SHA exact `a5f529b639ab2a38c9175c5cc2e25c3fb82f4ec8`, régressions Bloc 1 #52519630018 **SUCCESS 317/317**, suite complète #52519630068 **SUCCESS 549/549**, zéro échec. Les logs des deux jobs confirment le checkout exact et le scénario de reprise après logement réussi.
- **Défaut ciblé :** `startRescueMission()` et `buildRescueAssessment()` sélectionnaient le premier prisonnier correspondant avec `find()`. Si plusieurs fiches de détention portaient le même identifiant et la même faction propriétaire, un sauvetage pouvait démarrer ou être évalué sur une identité ambiguë.
- **Correction `engine.js` :** ces deux fonctions comptent désormais toutes les fiches correspondantes. Zéro fiche conserve `prisoner_not_found`, une fiche suit le parcours nominal, plusieurs fiches renvoient `duplicate_prisoner_records` avant toute réservation, dépense de provisions, fatigue ou mutation de mission. La résolution finale passe par `buildRescueAssessment()` et hérite donc du même refus.
- **Tests `prisoner_rescue_resolution.test.js` :** trois nouveaux scénarios vérifient le refus au lancement, à l'évaluation et à la résolution ; chacun compare l'état complet avant/après et garantit l'absence de dépense alimentaire, de réservation d'équipe ou de mutation.
- **Commits :** moteur `83230f748780f7f4ba5d08b3ff1a2ef10e65b9c5` ; tests `8a673ff4eb4f760b3120fbbe2eb8f9d2b4250698`.
- **Relecture après écriture :** les gardes de détection sont présentes dans `engine.js` ; les trois nouveaux tests sont présents dans `prisoner_rescue_resolution.test.js`.
- **CI V426 :** deux workflows terminés sur le SHA exact `8a673ff4eb4f760b3120fbbe2eb8f9d2b4250698` ; les logs confirment chacun le checkout de ce SHA.
  - Régressions Bloc 1 #52524163946 (run 574) — **SUCCESS, 320/320**, zéro échec ; job #162500868644. Les trois nouveaux tests passent (numéros 217 à 219).
  - Suite complète #52524164043 (run 412) — **SUCCESS, 552/552**, zéro échec ; job #162500869232. Les trois nouveaux tests passent (numéros 379 à 381).
  - Journaux : [régressions Bloc 1](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52524163946) · [suite complète](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52524164043).
- **Pourcentage officiel :** inchangé jusqu'à validation des deux workflows.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé ; règles économiques, coût des expéditions, rançons et paramètres de paiement non modifiés ; aucune dépense ni facturation.
- **Prochain travail :** valider les deux workflows V426 sur le SHA exact ; puis auditer la déduplication d'identité à la création et à la migration des fiches de détention pour éviter que ces états ambigus soient produits en amont.

## V425 — reprise sûre d'un sauvetage en attente de logement après rechargement · 29 décembre 2026

- **État initial vérifié :** branche publiée `develop/bloc1-v136` ; V424, V423 et V422 relues ; `engine.js`, `ai_prisoner_rescue.test.js`, `save_persistent_storage.test.js` et le workflow `.github/workflows/bloc1-regressions.yml` inspectés.
- **Validation V424 récupérée :** sur le SHA exact `46159b665cceec37b2cd379894be0df46d84f636`, régressions Bloc 1 #52511296705 **SUCCESS 316/316**, suite complète #52511296693 **SUCCESS 548/548**, zéro échec. Les logs confirment le checkout exact.
- **Défaut ciblé :** lorsqu'une mission IA `prisoner_rescue` est en `awaiting_housing`, les membres de l'équipe ont déjà regagné le village. Des sauvegardes plus anciennes peuvent néanmoins conserver leur tableau `mission.team` et les réservations `person.missionId`. La reprise du sauvetage ne nettoyait pas explicitement cet état historique avant de retenter la réception du prisonnier.
- **Correction `engine.js` :** à l'entrée de la branche `awaiting_housing`, appeler `freeTeam()` (qui ne supprime que les réservations portant l'identifiant de cette mission), puis normaliser `mission.team=[]` avant de réessayer la libération. Cela est idempotent et ne touche ni aux autres missions ni au détenu lorsque le logement manque encore.
- **Test d'intégration `save_persistent_storage.test.js` :** sauvegarde d'une faction IA en attente de logement avec ancienne réservation d'équipe ; écriture et rechargement ; première reprise toujours bloquée par le logement mais équipe libérée et détenu toujours en prison ; seconde reprise après disponibilité d'une place : un seul résident restauré, détenu supprimé, audit des réservations propre.
- **Commits :** code `06c7bc3a76426cff154c840070416a5e0af636da` ; test initial `d330283adc4aeedc3596ec35255810dd8003365e` ; test final `a5f529b639ab2a38c9175c5cc2e25c3fb82f4ec8`.
- **CI V425 :** workflows attendus sur le SHA final `a5f529b639ab2a38c9175c5cc2e25c3fb82f4ec8`. Statut final et logs à relever avant de déclarer la tâche vérifiée.
- **Pourcentage officiel :** inchangé jusqu'à validation des deux workflows.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé ; règles économiques, coût des expéditions, rançons et paramètres de paiement non modifiés ; aucune dépense ni facturation.
- **Prochain travail :** après CI verte, vérifier le même scénario de reprise sur les missions joueur et contrôler la persistance des réservations des trois factions.
## V424 — identité de prisonnier obligatoire au retour · 29 décembre 2026

- **État initial vérifié :** branche `develop/bloc1-v136` ; V423 relue. Vérification des statuts CI V423 effectuée avant ce nouveau chantier.
- **Validation V423 récupérée :** sur le SHA exact `750d59c3047e971abad00101f0d74e8e5ec3fd4c`, régressions Bloc 1 #52500352666 **SUCCESS 315/315** (0 échec) et suite complète #52500352547 **SUCCESS 547/547** (0 échec). Les journaux confirment le checkout exact et le nouveau test V423 réussi dans les deux workflows.
- **Nouveau défaut :** `completeRescueReturn()` convertissait directement `mission.prisonerId` en chaîne. Une mission mal formée sans identifiant, ou avec un identifiant vide/blanc, pouvait donc poursuivre la réconciliation sur une identité non exploitable.
- **Correction `engine.js` :** refuser un identifiant absent, nul ou vide/blanc avec `{ok:false,reason:'invalid_prisoner_identity'}` avant toute recherche ou mutation. Les identifiants valides et les transitions existantes restent inchangés.
- **Test `prisoner_rescue_resolution.test.js` :** quatre variantes (propriété absente, `null`, chaîne vide, espaces) ; chaque cas vérifie le motif de refus et l'absence de mutation de l'état propriétaire/capteur/mission.
- **Commits :** moteur `d8324c071577e31b717c0891f8320072b58eb522` ; test `46159b665cceec37b2cd379894be0df46d84f636`.
- **CI V424 :** aucune exécution associée au SHA final retournée lors de la première interrogation après le push. Résultat non encore vérifié ; consulter à nouveau les runs et journaux sur ce SHA avant de déclarer la tâche validée. Ne pas augmenter le pourcentage officiel.
- **Pourcentage officiel :** inchangé.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé ; règles économiques, sauvegardes valides et paramètres de paiement non modifiés ; aucune dépense ni facturation.
- **Prochain travail :** récupérer les deux workflows sur le SHA V424, corriger toute régression, puis tester la persistance du statut `awaiting_housing` à travers une sauvegarde/reprise.

## V423 — intégrité de l'identité au retour d'un sauvetage · 29 décembre 2026

- **État initial vérifié :** branche publiée `develop/bloc1-v136` ; V422/V421 et les fichiers de continuité relus. Fichiers inspectés : `engine.js`, `index.html`, `prisoner_rescue_resolution.test.js`, `prisoner_capture_release_exchange.test.js`, `player_expedition_production_wiring.test.js`.
- **Défaut ciblé :** `completeRescueReturn()` cherchait le résident déjà rentré avec `find()`. Si plusieurs fiches du village portaient le même identifiant, la fonction pouvait en choisir une arbitrairement puis supprimer la fiche de détention correspondante, laissant une identité ambiguë.
- **Correction `engine.js` :** compter d'abord les fiches du village portant l'identifiant du prisonnier. Si plusieurs existent, renvoyer `{ok:false,reason:'duplicate_resident_records'}` avant toute mutation. Le parcours nominal, la réconciliation d'une seule fiche déjà rentrée et le contrôle des doublons de détention restent inchangés.
- **Test ajouté `prisoner_rescue_resolution.test.js` :** deux fiches résidentes de même identifiant doivent être refusées ; état complet propriétaire/capteur/mission strictement inchangé.
- **Commits :** moteur `2044cb092b3d09eb2d250ef7f06dc6b407ffc3ef` ; test `750d59c3047e971abad00101f0d74e8e5ec3fd4c`.
- **CI sur SHA exact `750d59c3047e971abad00101f0d74e8e5ec3fd4c` :** deux workflows applicables détectés et lancés automatiquement ; à la dernière vérification, régressions Bloc 1 #52500352666 et suite complète #52500352547 étaient encore **in_progress**. Checkout exact du SHA confirmé pour les deux jobs ; les étapes Node et exécution des tests étaient en cours. Les logs n'étaient pas encore disponibles (404 temporaire pendant l'exécution). Aucun résultat final n'est revendiqué ici.
- **Pourcentage officiel :** inchangé jusqu'à validation des deux workflows.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé ; aucune règle économique ni donnée de paiement modifiée ; aucune dépense engagée.
- **Prochain travail :** récupérer les statuts finaux et journaux des workflows #52500352666/#52500352547 sur le SHA exact, corriger toute régression éventuelle, puis poursuivre les tests de sauvegarde/rechargement du cycle de retour des prisonniers.

## V422 — intégrité des équipes de sauvetage côté joueur · 29 décembre 2026

- **État initial vérifié :** branche `develop/bloc1-v136` ; suivi V421 relu ; `index.html`, `engine.js`, `player_expedition_production_wiring.test.js`, `player_expedition_launch_contract.test.js`, `prisoner_rescue_resolution.test.js`, `ai_prisoner_rescue.test.js` et le workflow `.github/workflows/bloc1-regressions.yml` inspectés.
- **Défaut confirmé :** dans `advanceMissions()`, le parcours joueur `kind==='prisoner_rescue'` contournait le contrôle de réservation de l'équipe appliqué aux expéditions ordinaires et aux sauvetages IA. Un sauvetage pouvait donc continuer après perte, duplication ou corruption de la réservation d'un éclaireur.
- **Correction dans `index.html` :** avant les transitions de voyage, patrouille, résolution ou retour, validation des index entiers, des doublons et de la propriété de chaque réservation par la mission. En cas d'incohérence, annulation sans transfert de prisonnier ni récompense ; seuls les membres encore réservés par cette mission sont libérés. Le compagnon éventuel est libéré via le helper limité à l'identifiant de mission.
- **Compatibilité :** les anciennes sauvegardes sans champ `team` restent tolérées ; les missions en attente de logement ne sont pas annulées au motif que l'équipe a déjà été libérée lors du premier retour.
- **Test ajouté dans `player_expedition_production_wiring.test.js` :** deux assertions de contrat couvrent l'ordre du garde-fou, l'annulation sûre, la libération limitée à la mission, la compatibilité des anciennes sauvegardes et la reprise après attente de logement.
- **Commits :** code `9786f203f27ade9e6864fb5dc2d6bb4ca09da51a` ; tests `934e12844ccfe5d1b4f45544e279c7659ecbdd00`.
- **Vérification après écriture :** les deux fichiers ont été relus sur la branche ; les blobs retournés correspondent aux versions mises à jour. Le workflow Bloc 1 existant inclut `index.html` et `player_expedition_production_wiring.test.js` dans ses chemins et sa commande de tests.
- **CI :** les workflows ont ensuite été détectés et terminés sur le SHA exact `934e12844ccfe5d1b4f45544e279c7659ecbdd00` (logs : checkout explicite de ce SHA et tests V422 présents).
  - Régressions Bloc 1 #52494347059 — **SUCCESS, 314/314**, 0 échec, 0 annulation, 0 ignoré ; jobs #162400156389. Les deux nouveaux tests apparaissent aux numéros 188 et 189 et passent.
  - Suite complète #52494347084 — **SUCCESS, 546/546**, 0 échec ; job #162400157061. Les deux nouveaux tests apparaissent aux numéros 321 et 322 et passent.
  - Journaux récupérés et contrôlés : [régressions Bloc 1](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52494347059) · [suite complète](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52494347084).
  - L'avertissement de dépréciation Node/punycode n'a pas fait échouer les tests.
- **Pourcentage officiel :** inchangé ; aucun avancement chiffré déclaré avant validation CI.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé ; règles économiques et conditions de rançon non modifiées ; aucune dépense, facturation ou modification des paramètres de paiement.
- **Prochain travail :** poursuivre l'audit du cycle de vie des sauvetages côté joueur, notamment la cohérence de la transition entre retour, attente de logement et réintégration du prisonnier.
## V421 — intégrité des équipes d'expédition côté joueur · 29 décembre 2026

- **État initial vérifié :** branche `develop/bloc1-v136` ; V420, `index.html`, `engine.js`, `player_expedition_launch_contract.test.js` et `player_expedition_production_wiring.test.js` relus.
- **Défaut confirmé :** le contrôle V420 protégeait le compagnon, mais une expédition joueur pouvait encore avancer avec une équipe dont un membre avait perdu sa réservation, un index invalide ou dupliqué. Le retour utilisait aussi directement `m.team.forEach`, et la progression `m.team.map`, ce qui rendait fragile une ancienne sauvegarde sans tableau d'équipe.
- **Correction dans `index.html` :** avant le contrôle du compagnon, la météo, la retraite, les incidents et la progression, le moteur UI vérifie les index de l'équipe, les doublons et la propriété de chaque réservation par la mission. Une équipe moderne incohérente est annulée sans récompense ; seuls les villageois dont `missionId` correspond encore à cette mission sont libérés. Le retour déduplique les index et respecte la propriété de réservation. Les anciennes missions sans tableau d'équipe restent tolérées et leur calcul de compétence/fatigue ne plante plus.
- **Tests ajoutés dans `player_expedition_production_wiring.test.js` :** ordre de validation avant toute progression, libération strictement limitée à la mission, robustesse des retours et progression des anciennes sauvegardes sans tableau d'équipe.
- **Commits :** code UI `f8523b796a19e6afa9ddb586237fbca672612ebb`, tests initiaux `5353e99be16b504ae9efe74717a9a94c220658b3`, ajustements de contrat et compatibilité `6177ea92dafa8ceb333e916f42f8f014ad008737`, `a79370d5c1092b2770b69712ba9123cb9cb2f75c`, tests finaux `2a8bdd43caafead1cdc7bfe32cfa2cd98daffe91`.
- **Validation exacte du dernier SHA :** `2a8bdd43caafead1cdc7bfe32cfa2cd98daffe91`.
  - Suite complète #52484052465 — **SUCCESS, 538/538**, 0 échec, 0 annulation, 0 ignoré.
  - Régressions Bloc 1 #52484052383 — **SUCCESS, 287/287**, 0 échec, 0 annulation, 0 ignoré.
  - Journaux TAP récupérés ; checkout de branche effectué et étapes de test terminées avec succès.
- **Itérations de test :** les premiers passages ont révélé des assertions de contrat trop strictes/inversées dans le test ajouté ; elles ont été corrigées. Le dernier SHA ci-dessus passe les deux suites, sans échec.
- **Liens :** [suite complète](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52484052465) · [régressions Bloc 1](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52484052383).
- **Pourcentage officiel :** inchangé ; un défaut d'intégrité supplémentaire est corrigé, mais le Bloc 1 n'est pas déclaré terminé.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé ; règles économiques/provisions inchangées ; aucune dépense, facturation ou modification des paramètres de paiement.
- **Prochain travail :** poursuivre l'audit des cycles de missions de sauvetage et de retour des villageois, en particulier les transitions de statut et les réservations pendant l'attente de logement.

## V420 — validation CI finale · 29 décembre 2026

- **SHA exact validé :** `6b47697ed9138480f02adb6b465d78aaab84e1ae` (inclut le changement `index.html` du commit parent `47b204911e866faa33ef116078f588107c46f426`).
- **Suite complète :** workflow #52482206382 — SUCCESS, **534/534**, 0 échec, 0 annulation, 0 ignoré ; 132 fichiers. Les journaux confirment le fetch et checkout du SHA exact ci-dessus, puis le succès de tous les tests.
- **Régressions Bloc 1 :** workflow #52482206522 — SUCCESS, **283/283**, 0 échec, 0 annulation, 0 ignoré ; checkout du même SHA exact confirmé dans les logs.
- **Contrôle spécialisé compagnon/provisions :** workflow #52482201359 — SUCCESS, **49/49**, 0 échec, 0 annulation, 0 ignoré ; ce contrôle a été exécuté sur le commit moteur `47b204911e866faa33ef116078f588107c46f426`.
- **Contrôle suite sur commit moteur :** workflow #52482201253 — SUCCESS, 532/532 ; régressions #52482201422 — SUCCESS, 281/281. Les deux validations postérieures au commit de test ci-dessus sont celles qui incluent les deux tests nouvellement ajoutés.
- **Résultat :** les deux tests de câblage joueur ajoutés sont inclus dans la suite complète (progression de 532 à 534) et dans les régressions ciblées (281 à 283). Aucune régression observée.
- **Liens :** [suite complète exacte](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52482206382) · [régressions exactes](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52482206522) · [test compagnon/provisions](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52482201359).
- **Pourcentage officiel :** inchangé ; ce défaut ciblé est corrigé et vérifié, mais le Bloc 1 n'est pas déclaré terminé.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé ; règles économiques/provisions inchangées ; aucune dépense, facturation ou modification des paramètres de paiement.

## V420 — intégrité du compagnon sur les expéditions du joueur · 29 décembre 2026

- **État initial vérifié :** branche `develop/bloc1-v136` présente ; V419 et V418 relues dans le suivi ; `engine.js`, `index.html`, `player_expedition_launch_contract.test.js` et `player_expedition_production_wiring.test.js` inspectés sur la branche.
- **Défaut confirmé :** le cycle IA vérifiait désormais la réservation du compagnon avant de progresser, mais `advanceMissions()` côté joueur ne faisait pas cette vérification. Une mission du joueur pouvait donc poursuivre son trajet et finir par transférer des ressources après perte ou ambiguïté de la réservation animale.
- **Correction :** `index.html` valide, avant la retraite, la météo, les incidents et la progression, que l'identité de `m.animalId` correspond à un seul animal non conflictuel, encore réservé par cette mission et non redevenu disponible. Sinon, l'expédition est annulée sans récompense ; seuls les villageois dont `missionId` correspond à la mission sont libérés. La libération de l'animal est déléguée à `releaseAnimalFromMission(state,m.animalId,m.id)`, qui protège les réservations étrangères et identités ambiguës.
- **Tests ajoutés :** `player_expedition_production_wiring.test.js` — ordre de validation avant météo/retraite/progression, annulation sans récolte et libération strictement limitée à la mission.
- **Fichiers modifiés :** `index.html`, `player_expedition_production_wiring.test.js`.
- **Commits :** HTML `47b204911e866faa33ef116078f588107c46f426` ; tests `6b47697ed9138480f02adb6b465d78aaab84e1ae`.
- **Validation en cours :** workflows déclenchés sur la branche après la correction : suite complète #52482201253, provisions/expéditions joueur #52482201359, régressions Bloc 1 #52482201422. Jobs GitHub Actions identifiés ; au dernier contrôle, la suite complète et les régressions étaient en cours, les tests spécialisés démarraient. Aucun succès final n'est revendiqué à cette étape. Les journaux et SHA exact doivent être contrôlés avant clôture de la validation.
- **Pourcentage officiel :** inchangé jusqu'à validation finale.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé ; règles économiques et provisions inchangées ; aucune dépense, facturation ni modification des paramètres de paiement.
- **Prochain travail :** vérifier les résultats CI exacts de V420, corriger toute régression, puis poursuivre les scénarios de cycle de vie des personnages et compagnons.

## V419 — validation finale des réservations de compagnons · 29 décembre 2026

- **SHA exact testé :** `38558f590e033967d5651a7b3cef0680faad340d` (moteur `6e1a7fad478a621d82613850f8e86a99f35c8a23` inclus).
- **Suite complète :** workflow #52475121993 — **SUCCESS, 532/532**, 0 échec, 0 annulation, 0 ignoré ; 132 fichiers de tests découverts. Les logs TAP du job `full-node-test-suite` ont été récupérés et vérifiés.
- **Régressions Bloc 1 :** workflow #52475122045 — **SUCCESS, 281/281**, 0 échec, 0 annulation, 0 ignoré.
- **Contrôles complémentaires :** identité mensuelle #52475121959 — **SUCCESS, 82/82** ; provisions des animaux #52475122177 — **SUCCESS, 49/49**. Les workflows de contrôle déclenchés sur le commit moteur ont également réussi : identité animale #52475116276 (18/18), identité mensuelle #52475116389 (79/79), provisions #52475116343 (46/46), régressions #52475116350 (278/278), suite complète #52475116583 (529/529).
- **Résultat :** les trois nouveaux scénarios sont inclus dans la suite complète, qui passe de 529 à 532 tests. La correction est validée sur le SHA de tests exact ; aucun échec résiduel constaté dans les workflows listés.
- **Liens :** [suite complète](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52475121993) · [régressions Bloc 1](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52475122045) · [identité mensuelle](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52475121959) · [provisions animaux](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52475122177).
- **Pourcentage officiel :** inchangé ; cette correction clôt un défaut ciblé mais ne clôt pas le Bloc 1 dans son ensemble.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé ; aucune règle économique ni provision modifiée ; aucune dépense, facturation ou modification des paramètres de paiement.

## V419 — annulation des expéditions IA dont le compagnon a perdu sa réservation · 29 décembre 2026

- **État initial vérifié :** branche `develop/bloc1-v136` présente ; V418, `engine.js`, `animal_mission_lifecycle.test.js` et `animal_mission_duplicate_identity_contract.test.js` relus sur la branche.
- **Défaut confirmé dans le moteur :** `advanceAIMissions()` vérifiait l'intégrité de l'équipe de villageois, mais pas la réservation du compagnon animal. Une expédition arrivée à échéance pouvait donc transférer ses ressources et terminer alors que le compagnon indiqué par `mission.animalId` était absent, disponible ou réservé par une autre mission.
- **Correction moteur :** avant toute décision, progression ou résolution du retour, le moteur vérifie qu'un compagnon explicitement assigné correspond à une identité unique, non mise en quarantaine, dont `missionId` appartient toujours à l'expédition et qui n'est pas redevenu disponible. Si ce contrat est rompu, l'expédition est annulée sans récolte ni récompense ; les villageois encore réservés par cette mission sont libérés. La fonction de libération existante reste l'autorité pour le compagnon : une réservation appartenant à une autre mission ou une identité ambiguë n'est pas modifiée.
- **Tests ajoutés :** `animal_mission_lifecycle.test.js` — réservation perdue, compagnon désormais détenu par une autre mission, identité dupliquée ambiguë. Les tests vérifient l'absence de récompense, la libération de l'équipe et la non-altération d'un compagnon appartenant à autrui ou ambigu.
- **Fichiers code/test :** `engine.js`, `animal_mission_lifecycle.test.js`.
- **Commits :** moteur `6e1a7fad478a621d82613850f8e86a99f35c8a23` ; tests `38558f590e033967d5651a7b3cef0680faad340d`.
- **Validation automatisée :** workflows déclenchés sur le commit moteur #52475116583 (suite complète), #52475116276 (identité animale), #52475116350 (régressions Bloc 1), #52475116389 (identité mensuelle), #52475116343 (provisions animaux) ; nouveaux déclenchements sur le commit de tests #52475121993, #52475121959, #52475122045 et #52475122177. Au moment de cette entrée, les jobs sont encore en cours/queue ; aucun succès n'est revendiqué avant lecture des journaux et du statut final.
- **Pourcentage officiel :** inchangé jusqu'à validation des workflows ; aucun pourcentage artificiellement augmenté.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé ; règles économiques et provisions non modifiées ; aucune dépense, facturation ou modification des paramètres de paiement.
- **Prochain travail :** récupérer les résultats et journaux CI sur le SHA de tests, corriger tout échec éventuel, puis poursuivre les scénarios réels de cycle de vie des compagnons.

## V418 — validation CI finale et vérification des journaux · 29 décembre 2026

- **État vérifié après la livraison :** branche `develop/bloc1-v136` présente ; suivi, moteur et tests relus directement sur la branche.
- **Validation complète :** workflow #52472776408, événement push associé au commit de test `b74b28eaff0883c62eb89ae7411dd405e5000dc3` : **SUCCESS — 529/529**, 0 échec, 0 annulation, 0 ignoré. Job `full-node-test-suite` terminé avec succès ; checkout de `refs/remotes/origin/develop/bloc1-v136`, Node.js 22, tous les tests et archivage du journal réussis.
- **Régressions ciblées Bloc 1 :** workflow #52472776359, même commit associé : **SUCCESS — 278/278**, 0 échec, 0 annulation, 0 ignoré. Job `legacy-rest-regressions` terminé avec succès ; checkout, Node.js et commande de tests ciblés réussis.
- **Journaux récupérés :** les résumés TAP des deux jobs confirment les nombres ci-dessus. Le workflow complet confirme `# tests 529`, `# pass 529`, `# fail 0`, `# cancelled 0`, `# skipped 0`; le ciblé confirme 278/278 et aucun échec.
- **Fichiers de code/test de V418 :** `engine.js` et `ai_prisoner_rescue.test.js` (correction et scénario de réservation perdue alors que la faction cible est absente). Aucun nouveau changement de moteur dans cette exécution de vérification.
- **Pourcentage officiel :** inchangé ; les validations confirment la robustesse, mais ne clôturent pas à elles seules le Bloc 1.
- **Prochain travail :** poursuivre l'analyse du cycle compagnon animal (identité stable, propriété de réservation, libération à l'annulation/au retour). Les tests existants `animal_mission_lifecycle.test.js` et `animal_mission_duplicate_identity_contract.test.js` couvrent déjà de nombreux cas ; toute modification future doit cibler un scénario manquant confirmé, sans élargir arbitrairement les règles des sauvetages.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé ; aucune règle économique modifiée ; aucune dépense, facturation ou modification des paramètres de paiement.

## V418 — annuler un sauvetage IA incohérent même si la faction cible est indisponible · 29 décembre 2026

- **État initial vérifié :** branche `develop/bloc1-v136` ; V417 relue dans ce fichier ; moteur `engine.js`, test `ai_prisoner_rescue.test.js` et workflows `bloc1-regressions.yml` / `full-suite.yml` récupérés directement sur cette branche. La tête documentaire V417 décrit 524/524 sur le SHA testé `076f7030103bbca3b4b5f44e3733ebde26d12254`.
- **Défaut ciblé :** `advanceAIRescueMission()` recherchait la faction détentrice avant de vérifier les réservations de l'équipe. Si la faction était temporairement absente du contexte et qu'un membre avait perdu sa réservation, la mission restait en attente et conservait potentiellement la réservation de l'autre membre.
- **Correction :** validation de l'équipe avant la recherche de la faction cible. Une équipe explicitement renseignée dont une réservation est perdue est annulée immédiatement ; seules les réservations encore détenues par cette mission sont libérées. Une équipe valide conserve le comportement d'attente sans mutation lorsque la faction cible est indisponible.
- **Test ajouté :** `ai_prisoner_rescue.test.js` — réservation perdue alors que la faction détentrice est absente ; vérifie l'annulation, la conservation de la réservation étrangère et la libération de la réservation encore légitime.
- **Fichiers modifiés :** `engine.js`, `ai_prisoner_rescue.test.js`, présent suivi.
- **Commits moteur et test :** voir les commits consécutifs de cette livraison sur la branche ; les validations GitHub Actions déclenchées par push doivent confirmer leurs SHA exacts avant de considérer la correction comme livrée.
- **Tests :** pas d'exécution locale revendiquée. Les workflows existants `bloc1-regressions.yml` et `full-suite.yml` sont déclenchés automatiquement sur push des deux chemins modifiés ; statut final et journaux à vérifier avant clôture.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé ; règles de coûts, provisions, durée, tactique, prisonniers et récompenses inchangées ; pourcentage officiel inchangé. Aucune dépense, facturation ou modification des paramètres de paiement.
- **Prochain travail :** vérifier l'identité et la propriété des compagnons animaux pendant les missions de sauvetage et leur libération exacte à l'annulation/au retour.

## V417 — annuler proprement les expéditions IA dont l'équipe est désynchronisée · 28 décembre 2026

- **État initial vérifié :** branche publiée `develop/bloc1-v136` présente ; README et continuité V416 relus. La tête V416 documentait 521/521 sur le SHA testé `1d622a10f63d465d953406768e5807e30c8ac91d`.
- **Défaut fonctionnel :** dans `advanceAIMissions()`, une expédition IA pouvait arriver à son retour alors qu'un membre de son équipe avait perdu sa réservation ou était désormais réservé par une autre mission. Le moteur pouvait alors accorder la récolte à un retour avec équipe partielle, ou ne pas préserver correctement les membres légitimes.
- **Correction moteur :** une mission avec équipe explicitement renseignée et non vide est annulée sans récompense si un index est invalide ou si un membre n'est plus réservé par cette mission. Les réservations encore légitimes sont libérées sans toucher aux réservations d'une autre mission ; le compagnon est libéré uniquement si la mission le possède encore ; le stock local n'est pas récolté ; un délai de récupération est appliqué. Les anciennes sauvegardes avec équipe absente/vide restent compatibles. Les index dupliqués restent dédupliqués et ne produisent qu'un seul effet.
- **Tests ajoutés :** `ai_expedition_team_integrity.test.js`, 3 scénarios : réservation prise par une autre mission, membre manquant, index dupliqué valide avec un seul effet au retour.
- **Fichiers modifiés :** `engine.js` ; ajout de `ai_expedition_team_integrity.test.js` ; présent suivi.
- **Commits moteur :** `39cce9381becadbdd2f2c205bea225f6b6caed19`, `c5c3b1147147b564388f4e62956dd6d7273264cf`, `59c26090be29a824c1d7d113474c7fb955a1f154`.
- **Commits tests :** `0e2f9e3757907afade8996f63ed160cd4296158e`, `5a1b4044e06b0298996fb4bf94a787b3094e51ba`, `076f7030103bbca3b4b5f44e3733ebde26d12254`.
- **Échecs intermédiaires documentés et corrigés :** workflow #52390859535 : 517/524 (7 échecs, compatibilité de scénarios de cycle de vie plus anciens) ; workflow #52391006262 : 520/524 (4 échecs restants, missions de sauvegarde sans équipe explicite). Les journaux ont été récupérés ; la règle a été affinée pour conserver les missions historiques sans équipe et la déduplication attendue.
- **Validation finale :** GitHub Actions workflow #52391165887 : **SUCCESS — 524/524**, 0 échec, 0 annulation, 0 ignoré ; 131 fichiers de tests découverts. Les logs confirment checkout du SHA exact `076f7030103bbca3b4b5f44e3733ebde26d12254`, Node.js 22, réussite du test complet et archivage des logs. Statut final du workflow : completed/success.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé ; règles de production, provisions, coefficients, stock et récompenses inchangés ; pourcentage officiel inchangé. Aucune dépense, facturation ou modification des paramètres de paiement.
- **Prochain travail :** poursuivre le cycle joueur/IA départ-retour et vérifier que les équipes, compagnons, provisions et disponibilités de main-d'œuvre restent cohérents après plusieurs mois et sauvegardes intermédiaires.

## V416 — fiabiliser le stock des ressources au retour d'expédition · 28 décembre 2026

- **État initial vérifié :** branche publiée `develop/bloc1-v136` présente ; continuité V415 relue. La correction V415 sur la propriété des réservations est conservée. Le moteur de retour d'expédition plafonnait bien la récolte à 5, mais une valeur sauvegardée `Infinity` produisait encore un gain de 5 et laissait le stock à `Infinity`, permettant de recréer des ressources à chaque retour.
- **Correction moteur :** `resolveExpeditionReturn()` convertit désormais le stock en nombre fini non négatif avant le calcul du gain. Les stocks négatifs, NaN et infinis deviennent zéro ; les stocks finis conservent leur comportement, le plafond de récolte reste 5 et les stocks fractionnaires sont conservés à deux décimales. Une retraite ne consomme ni ne normalise le stock distant.
- **Tests ajoutés :** `expedition_return_stock_integrity.test.js`, 5 tests couvrant le plafond normal, le stock fractionnaire, +Infinity, les valeurs négatives/NaN/-Infinity et la retraite sans consommation.
- **Fichiers modifiés :** `engine.js` ; ajout de `expedition_return_stock_integrity.test.js` ; ce suivi.
- **Commits :** moteur `3de1d7d3a16521b9766edb0aab4425754a86891b` ; tests `1d622a10f63d465d953406768e5807e30c8ac91d`.
- **Validation complète :** GitHub Actions workflow #52388359689 : **SUCCESS — 521/521**, 0 échec, 0 annulation, 0 ignoré ; 130 fichiers de tests découverts. Les journaux vérifient le checkout exact du commit testé `1d622a10f63d465d953406768e5807e30c8ac91d`, Node.js 22, l'exécution complète et l'archivage des journaux.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé ; règles de production, coûts, plafonds de récolte et paramètres économiques inchangés. Pourcentage officiel non modifié : cette correction de robustesse ne clôt pas à elle seule un sous-ensemble fonctionnel du Bloc 1. Aucune facturation, dépense ou modification des paramètres de paiement.
- **Prochain travail :** poursuivre la vérification intégrée du cycle d'expédition joueur et IA, en particulier les liens entre réservations, retour, fatigue et disponibilité de la main-d'œuvre au mois suivant.

## V415 — respecter la propriété des réservations d'équipe en mission · 28 décembre 2026

- **État initial vérifié :** branche `develop/bloc1-v136`, continuité V414 relue. V414 est validée par le workflow complet #52378587814 : SUCCESS, checkout du SHA exact `e7dca2d033c8ec2ff5e6ea5e31df43b6ae6bb327`, Node.js 22, TAP 512/512.
- **Défaut fonctionnel :** le helper runtime `missionTeamIndexes()` vérifiait les indices et les doublons, mais pas que l'habitant référencé était encore réservé par cette mission. Une mission obsolète ou désynchronisée pouvait donc lui appliquer fatigue/effets de décision ou supprimer une réservation appartenant à une autre mission.
- **Correction moteur :** le helper exige désormais un identifiant de mission exploitable et une correspondance exacte entre `person.missionId` et `mission.id`. Les indices invalides, doublons, habitants absents et réservations appartenant à une autre mission sont ignorés. Les règles de fatigue, les durées, les coûts et les récompenses ne changent pas.
- **Tests ajoutés :** nouveau fichier `mission_team_runtime_reservation.test.js`, avec 4 scénarios : refus d'effet sur une réservation étrangère, application normale à la bonne équipe, absence de double effet sur un index dupliqué, et refus d'une mission sans identité.
- **Commits :** moteur `bfb93973d90be35610614487b0067848f11faa8e` ; tests `1d0ad4b8671eb728e0aad5022f135ecb94ac4abe`.
- **Validation complète :** workflow #52383854528 : **SUCCESS — 516/516**, 0 échec, 0 annulation, 0 ignoré ; 129 fichiers de tests découverts. Les logs confirment le checkout exact du SHA final `1d0ad4b8671eb728e0aad5022f135ecb94ac4abe`, Node.js 22 et la réussite des étapes de test et d'archivage des journaux.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé ; règles économiques et pourcentage officiel inchangés ; aucune dépense, facturation ou modification des paramètres de paiement.
- **Suite :** poursuivre l'intégration fonctionnelle des départs/retours de mission et de leurs conséquences sur les habitants disponibles, la fatigue et les stocks, puis traiter un chantier économie/personnages de bout en bout.

## V406 — sécuriser l'entretien animalier face aux soldes de nourriture invalides · 28 décembre 2026

- **État initial :** dépôt public, branche `develop/bloc1-v136`, continuité et V405 relus. V405 confirmée par le workflow complet #52311458451 : SUCCESS 492/492 sur le SHA exact `827f857018fc6887e1c1a4f2bccacdd76c1e7b70`, journal TAP vérifié.
- **Défaut ciblé :** `careAnimals()` utilisait directement le solde sauvegardé. Une valeur négative ou non finie pouvait rester dans le registre des ressources pendant le calcul des soins, rendant le bilan incohérent.
- **Correction moteur :** normalisation du solde à zéro si négatif ou non fini avant tout coût animal ; aucune modification des coûts par espèce ni des pénalités de manque.
- **Tests ajoutés :** `animal_care_invalid_food_balance.test.js` vérifie les cas négatif, NaN, +Infinity et le maintien d'un coût fractionnaire valide (hibou : 0,5).
- **Commits :** moteur `32ec9db68edcfe8a136f668e78ee86b55400b08d` ; test `f5dc325ca40359a38e6f8bb0bd809a9cd676593a` ; rapport V406 créé.
- **Validation V406 :** workflow complet #52315374599 sur le SHA exact `f5dc325ca40359a38e6f8bb0bd809a9cd676593a` : SUCCESS, 494/494, 0 échec/annulation/ignoré ; checkout, Node.js 22 et résumé TAP vérifiés. La suite ciblée identité animale #52315357731 sur `32ec9db68edcfe8a136f668e78ee86b55400b08d` : SUCCESS, 18/18.

## V407 — réparer les statistiques animales invalides en sauvegarde · 28 décembre 2026

- **État initial vérifié :** tête avant intervention `afdb0ed00fd7433bf4037510af352d011964d9da`, branche publiée `develop/bloc1-v136`. V406 confirmé comme ci-dessus ; aucun travail Bloc 2.
- **Défaut ciblé :** `careAnimals()` appliquait `clamp()` directement à santé, confiance et fatigue. `NaN` ou une valeur infinie peut rester `NaN` et rendre l'animal durablement indisponible après chargement d'une sauvegarde corrompue.
- **Correction moteur :** les valeurs non finies sont remplacées par les valeurs par défaut déjà utilisées par le modèle (santé 100, confiance 50, fatigue 0), puis bornées à 0–100 avant les soins. Les coûts alimentaires, pénalités et coefficients d'espèce restent inchangés.
- **Tests ajoutés :** `animal_care_invalid_condition_values.test.js` couvre les valeurs non finies et les valeurs finies hors plage.
- **Commits :** moteur `8d05f563d13a0d73ab09d418566102a7d2817115` ; test `b133d288364f8dc7b0d16c1ccd11b40cda8f8c9d`.
- **CI V407 :** suite complète #52326220886 sur SHA exact `b133d288364f8dc7b0d16c1ccd11b40cda8f8c9d` en cours au moment de cette mise à jour ; aucune réussite anticipée. Sur le SHA moteur précédent `8d05f563d13a0d73ab09d418566102a7d2817115`, suite complète #52326200815 SUCCESS ; régressions affectations/repos #52326200797 SUCCESS ; identité animale #52326200962 SUCCESS ; recherche active #52326200839 SUCCESS ; réservations/provisions #52326200849 SUCCESS ; identité mensuelle #52326200804 SUCCESS.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé ; règles économiques et pourcentage officiel inchangés ; aucune dépense ni modification de facturation.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé ; règles/coûts validés et pourcentage officiel inchangés ; aucune dépense ni modification de facturation.
- **Suite :** vérifier la CI finale V406 puis poursuivre l'audit du cycle économique mensuel animaux/bâtiments.

## V404 — sécuriser les transitions d'écran et de narration · 28 décembre 2026

- **Code :** `showWelcome()`, `tutorialOnce()` et `showGuide()` arrêtent la narration précédente via `stopCharacterVoice()` avant de remplacer l'écran et d'installer un nouveau contexte vocal.
- **Tests :** ajout d'un test de transition vers l'accueil et renforcement du scénario des tutoriels ; le parcours vérifie l'arrêt de la voix, la restauration des contrôles et le rejet des événements vocaux tardifs.
- **Échecs intermédiaires documentés :** #52292486366 (stub de viewport/document absent), #52292662993 et #52293195427 (harnais qui englobait la déclaration réelle du helper et masquait l'espion), #52292901882 (échappement de parenthèse incorrect dans une regex). Les journaux ont été consultés et les tests corrigés.
- **Validation finale :** [workflow complet #52293412808](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52293412808), checkout du SHA exact `f1355fe668e760f1a27448c320860f2a9197ff7e` : **SUCCESS — 489/489**, 0 échec, 0 annulation, 0 ignoré ; journal TAP vérifié.
- **Rapport :** `SUIVI/LIVRAISON_BLOC1_V404_2026-12-28.md`.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé ; règles économiques et sauvegardes inchangées ; pourcentage officiel inchangé ; aucune dépense ni modification de facturation.
- **Suite :** reprendre les scénarios fonctionnels des personnages et de l'économie : affectations, production mensuelle, réservations et chantiers.

## V402 — confirmation sur les derniers changements de code · 28 décembre 2026

- La tête de code la plus récente avant les mises à jour documentaires est le SHA `4e4b922e114bcdd0186e481d7e5abd252453d98a`. La suite complète #52291378972 est **SUCCESS 487/487**, 0 échec, 0 annulation, 0 ignoré ; journal TAP récupéré.
- Le run #52291244406 avait déjà validé 487/487 sur le SHA précédent `eddd9eccbe6eb0aa13491f57e6629ed9bd220801`. Le nouveau run #52291378972 confirme les changements complémentaires dans `index.html` et `welcome_bubble.test.js`.
- Tête vérifiée avant cette mise à jour documentaire : `21714bc040eb25701d72587b5ff73d90c1dd538e`. La comparaison avec le SHA testé `4e4b922e114bcdd0186e481d7e5abd252453d98a` ne montre que des modifications des deux fichiers de suivi/rapport ; aucun code ou test n'a changé après le commit testé.
- Rapport V402 complété avec la validation sur la tête de code la plus récente.
- Bloc 1 uniquement ; Bloc 2 non commencé ; règles économiques, sauvegardes et pourcentage officiel inchangés ; aucune dépense ni modification de facturation.

## V403 — réinitialiser les contrôles vocaux lors d'un changement de personnage · 28 décembre 2026

- **Code :** `index.html` mémorise les contrôles actifs de narration. Au démarrage d'une nouvelle réplique, l'ancien statut est effacé et le libellé de l'ancien bouton restauré. `stopCharacterVoice()` annule la lecture, réinitialise ces contrôles et efface le narrateur courant.
- **Protection contre les événements tardifs :** les callbacks d'une ancienne utterance ne peuvent plus modifier le panneau précédent ; un `onerror` tardif après annulation ne déclenche plus de popup erronée.
- **Changement de personnage :** `selectCharacterNarrator()` passe désormais par la routine commune d'arrêt avant d'installer le nouveau dialogue.
- **Tests :** `welcome_bubble.test.js` vérifie le retour à l'état initial du bouton/statut, l'ignorance des callbacks tardifs et l'absence de fausse alerte ; les tests de sélection et d'arrêt couvrent également la routine commune.
- **Échec intermédiaire explicite :** run #52291077623 sur SHA `b3dd61ffa44bf5839acbfa956f1a951cee1e60c8` : 486/487, seul échec dû à une assertion de test qui attendait encore l'ancienne implémentation de `selectCharacterNarrator()`. Assertion mise à jour pour vérifier l'appel à la routine partagée.
- **Validation finale :** [workflow complet #52291378972](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52291378972), SHA exact `4e4b922e114bcdd0186e481d7e5abd252453d98a` (checkout confirmé dans le log) : **SUCCESS — 487/487**, 0 échec, 0 annulation, 0 ignoré.
- **État au début de la livraison :** tête `8237fa4c157cc2411efd9d81d4ac9625207ee3a2` ; branche de travail publiée `develop/bloc1-v136`.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé ; règles économiques, sauvegardes et pourcentage officiel inchangés ; aucune dépense ni modification de facturation.
- **Suite :** poursuivre la vérification des interactions de tutoriel et de narration dans les transitions réelles entre les écrans, puis reprendre les scénarios fonctionnels des personnages et de l'économie.

## V402 — suite complète finale réussie · 28 décembre 2026

- **Échec corrigé :** run #52291010308 sur SHA `6fc3c572913ab8fc7292b260ea66948389a11224` : 483/486. Trois tests de narration ne reflétaient plus le helper commun `stopCharacterVoice()`.
- **Correction des tests :** assertion statique alignée sur le sélecteur actuel ; injection de `stopCharacterVoice` dans les deux harnais de sélection personnage. Les tests vérifient l'arrêt de l'ancienne voix avant la nouvelle réplique et la sûreté sans API vocale.
- **Validation finale :** run full-suite #52291244406, SHA exact `eddd9eccbe6eb0aa13491f57e6629ed9bd220801`, **SUCCESS — 487/487**, 0 échec, 0 annulation, 0 ignoré. Journal TAP récupéré et vérifié ; setup Node.js 22 et étape de tests terminés avec succès.
- **Rapport V402** actualisé avec le résultat final.
- **Tête de branche relevée au moment de la mise à jour :** `4e4b922e114bcdd0186e481d7e5abd252453d98a`. Le commit testé inclut les modifications de code et tests ; les changements postérieurs documentent uniquement le suivi.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé ; règles économiques, sauvegardes et pourcentage officiel inchangés ; aucune dépense ni modification de facturation.
- **Prochaine priorité :** poursuivre l'intégration fonctionnelle des trois factions, des affectations, de la production mensuelle et du cycle construction/sauvegarde, sans toucher au Bloc 2.

## V402 — dernière validation sur la tête courante · 28 décembre 2026

- Le workflow full-suite #52291010308 sur SHA `6fc3c572913ab8fc7292b260ea66948389a11224` a terminé en **FAILURE 483/486**. Le journal identifie trois régressions dans les tests de narration personnage : une assertion statique attendait l'ancien corps de `selectCharacterNarrator`, et deux harnais n'injectaient pas `stopCharacterVoice` après son passage au helper partagé. Le code de jeu utilise maintenant le helper commun.
- Les tests `welcome_bubble.test.js` ont été corrigés dans les commits suivants : assertion statique alignée sur `stopCharacterVoice()`, injection explicite du helper dans les deux tests d'intégration. Le test de changement de personnage vérifie l'ordre arrêt vocal → nouvelle narration ; le test sans API vocale vérifie que le sélecteur reste sûr.
- Tête vérifiée après ces corrections : `eddd9eccbe6eb0aa13491f57e6629ed9bd220801`. Full-suite #52291244406 sur ce SHA exact : checkout et setup Node.js 22 réussis ; exécution complète encore `in_progress` au dernier contrôle. Aucun résultat final revendiqué.
- Les suites ciblées #52291010361 (affectations/repos) et #52291010440 (recherche active) sur le SHA antérieur `6fc3c572913ab8fc7292b260ea66948389a11224` ont réussi.
- Prochaine action : relever le résultat et les journaux de #52291244406 ; corriger toute régression restante puis relancer la suite complète sur le nouveau SHA.
- Bloc 1 uniquement ; Bloc 2 non commencé ; règles économiques, sauvegardes et pourcentage officiel inchangés ; aucune dépense ni modification de facturation.

## V402 — validation complémentaire et état exact de la tête de branche · 28 décembre 2026

- Run full-suite #52290868029 : **SUCCESS 486/486** sur le SHA exact `2b5488e988117019a2457415bdce79aa1a200a2a` ; journal TAP : 486 tests, 486 réussis, 0 échec, 0 annulation, 0 ignoré.
- Depuis ce run, la branche a avancé jusqu'au SHA `6fc3c572913ab8fc7292b260ea66948389a11224`, avec des changements additionnels dans `index.html` et `contextual_tutorials.test.js`. Pour ce SHA actuel, les workflows ciblés #52291010361 (provisions animaux) et #52291010440 (recherche active) sont SUCCESS ; le workflow full-suite #52291010308 est encore IN_PROGRESS au dernier contrôle. Le résultat 486/486 précédent ne valide donc pas à lui seul la tête actuelle.
- Rapport V402 complété avec ces deux niveaux de validation.
- Prochaine action : relever la fin de la suite complète #52291010308 sur SHA `6fc3c572913ab8fc7292b260ea66948389a11224` et consulter son journal TAP avant toute déclaration de validation complète.

## V402 — restaurer le fichier de tests des tutoriels et valider la narration · 28 décembre 2026

- **État réel :** branche `develop/bloc1-v136`. Le fichier `contextual_tutorials.test.js` avait été dupliqué en plusieurs blocs orphelins lors des tentatives de correction successives. Les CI intermédiaires ont révélé successivement `Unexpected token ','`, `Unexpected token '}'` et une chaîne mal échappée ; aucun de ces runs n'a été compté comme réussite.
- **Restauration :** retour au contenu propre du dernier jalon validé V399 (`6cf0543d0c3963063b5f510daaac1071e87f9803`), puis réapplication ciblée de la seule adaptation nécessaire au code actuel : injection de `stopCharacterVoice` dans le harnais existant et assertion que `continueTutorial()` arrête la voix exactement une fois avant de reprendre l'action.
- **Fichier final :** `contextual_tutorials.test.js`, 11 tests nommés, aucune copie répétée. Blob `ce1709efed86556d2cad3364d1fc67b45ab34794`.
- **CI complète validée :** [workflow #52290709438](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52290709438), checkout du SHA exact `b2fb240b2e31516e4cf73ad8dae7f292119840aa`, **SUCCESS — 486/486**, 0 échec, 0 annulation, 0 ignoré. Le journal TAP confirme les cinq valeurs et le SHA checkout.
- **Rapport :** addendum V402 ajouté au rapport V401 ; rapport de livraison V402 créé.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé ; règles économiques, sauvegardes et pourcentage officiel inchangés ; aucune dépense ni modification de facturation.
- **Suite :** reprendre l'intégration fonctionnelle des interactions de personnages et des tutoriels dans le parcours réel, sans rouvrir les tests de syntaxe désormais assainis.

## V401 — état de validation après correction du harnais · 28 décembre 2026

- Test renforcé dans `contextual_tutorials.test.js` : le test d'intégration injecte un compteur d'arrêts vocaux et vérifie que `continueTutorial()` arrête la narration exactement une fois avant de laisser le flux se poursuivre. Commit `1295e10444d961afdc03369d0761e61a41dc4b5b`.
- CI full suite #52290318850 : SHA exact `1295e10444d961afdc03369d0761e61a41dc4b5b`, checkout et setup Node.js 22 réussis ; étape d'exécution de tous les tests encore `in_progress` au dernier contrôle. Aucun résultat de tests ni succès final revendiqué à ce stade.
- Le run #52290108553 sur SHA intermédiaire `f7132f69a1c41a539754c78a6a7fa941fd921ec2` a échoué avec `SyntaxError: Unexpected token '}'`. Le run #52290168008 sur SHA intermédiaire `d9a9fbd804e4802e8b10e6c29370e699899e4609` a échoué avec `SyntaxError: Invalid or unexpected token`. Ces deux essais ne sont pas la validation du SHA final.
- Rapport V401 actualisé pour documenter le run exact et son statut non définitif.
- Périmètre : Bloc 1 uniquement ; Bloc 2 non commencé ; règles économiques, sauvegardes et pourcentage officiel inchangés ; aucune dépense ni modification de facturation.
- Prochaine action : relever la fin de #52290318850, inspecter le journal TAP et corriger/retester tout échec éventuel avant de poursuivre les scénarios d'intégration du parcours joueur.

## V401 — réparer le harnais de tests des tutoriels contextuels · 28 décembre 2026

- **État initial :** branche `develop/bloc1-v136`, tête vérifiée `52e0a5764edeb05ddb13eecd0e10d9855401fe1e`. README, suivi, rapport V400, code et tests de narration/tutoriels relus.
- **Échec CI précédent :** run #52286330864 sur SHA `114773628f2708291ccc8677a980786e2d080cc6`, FAILURE, 475/476. Le journal confirme `SyntaxError: Unexpected token ','` dans `contextual_tutorials.test.js`, causé par un fragment de harnais orphelin.
- **Correction réelle :** suppression du fragment orphelin et correction des chaînes qui assemblent le programme transmis à `new Function`, avec des échappements `\n` valides.
- **Commits :** harnais `f7132f69a1c41a539754c78a6a7fa941fd921ec2`, échappements finaux `4226a642c0a8507ee769c8d99181fbe084ca10cb`, rapport `d9d177ef47c6123e9e27bda57f7fceb58e81caa2`.
- **CI :** run #52290108553 a été déclenché sur le commit intermédiaire `f7132f69a1c41a539754c78a6a7fa941fd921ec2`; il ne valide pas le commit final `4226a642c0a8507ee769c8d99181fbe084ca10cb`. Aucun run n'était associé au SHA final au dernier contrôle. Résultat de la suite complète sur le SHA final : non encore établi.
- **Fichiers modifiés :** `contextual_tutorials.test.js), rapport V401 et présent suivi.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé ; règles économiques, sauvegardes et pourcentage officiel inchangés ; aucune dépense ni modification de facturation.
- **Prochaine priorité :** valider la suite complète sur le commit final (ou sur le commit documentaire qui l'inclut), inspecter le journal TAP, corriger toute régression éventuelle avant de reprendre l'intégration du parcours joueur.

## V400 — correction de syntaxe du harnais et nouvelle CI · 28 décembre 2026

- Run #52286211333 sur SHA `d14b10962f8938610f79d209923cbf425e15f016` : FAILURE, 475/476. Le journal a isolé un `SyntaxError: Invalid or unexpected token` dans `contextual_tutorials.test.js`, causé par un saut de ligne littéral à l'intérieur d'une chaîne transmise à `new Function`.
- Correction effectuée : chaîne de préambule et de suffixe générée avec `String.raw` pour transmettre les séquences `\n` attendues à l'évaluateur. Commit `114773628f2708291ccc8677a980786e2d080cc6`.
- Nouvelle CI full suite #52286330864 déclenchée sur le SHA exact `114773628f2708291ccc8677a980786e2d080cc6`, statut QUEUED au dernier contrôle ; résultat final non disponible.
- Rapport V400 mis à jour avec les trois tentatives échouées et leurs causes observées : `SUIVI/LIVRAISON_BLOC1_V400_2026-12-28.md).
- Périmètre inchangé : Bloc 1 uniquement ; Bloc 2 non commencé ; règles économiques et pourcentage officiel inchangés ; aucune dépense ni changement de facturation.
- Prochaine action : relever la CI #52286330864 et son journal, corriger tout échec éventuel, relancer la suite complète.

## V400 — suite corrective après échecs du harnais, validation finale en cours · 28 décembre 2026

- **CI initiale #52286058048 : FAILURE** sur le SHA exact `e7e2460256b80d648af3ab4531d12ea637415143`. Journal : 484/486 réussis, deux échecs de portée/injection de dépendances de test : `pendingTutorialAction is not defined` dans le nouveau test et `stopCharacterVoice is not defined` dans le test existant `contextual_tutorials.test.js`.
- **Correction du premier harnais :** commit `2c4a322f10c86763c409dcf3716c57a43f261ef2`, action différée injectée dans le contexte du test.
- **Correction du test d'intégration existant :** `contextual_tutorials.test.js` reçoit maintenant explicitement la dépendance `stopCharacterVoice`, commit `d14b10962f8938610f79d209923cbf425e15f016`.
- **Nouvelle CI complète :** run #52286211333 sur le SHA exact `d14b10962f8938610f79d209923cbf425e15f016), IN_PROGRESS au dernier contrôle. Résultat final non disponible à cette heure.
- **Rapport V400** complété avec les deux échecs réels et les corrections : `SUIVI/LIVRAISON_BLOC1_V400_2026-12-28.md).
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé ; règles économiques et pourcentage officiel inchangés ; aucune dépense ni changement de facturation.
- **Prochaine action :** consulter le run #52286211333 et son journal final ; corriger tout échec restant, relancer la suite complète.

## V400 — arrêter la narration au passage d'un tutoriel contextuel · 28 décembre 2026

- **État initial :** branche `develop/bloc1-v136`, tête vérifiée `3ea80590999acd66353bc532f80a0eb97ac43227`. README et suivi horaire relus. La CI V399 #52276460387 est confirmée SUCCESS sur le SHA exact `6cf0543d0c3963063b5f510daaac1071e87f9803`.
- **Défaut ciblé :** `continueTutorial()` fermait le panneau et lançait l'action différée sans arrêter la voix en cours.
- **Correction code :** `index.html), ajout de `stopCharacterVoice()` avant fermeture du panneau et exécution de l'action différée.
- **Test :** `welcome_bubble.test.js), test runtime qui isole la vraie fonction et vérifie l'ordre arrêt vocal → action suivante, ainsi que la fermeture du panneau. Le harnais a été relu/corrigé pour injecter explicitement l'action différée.
- **Commits :** code `c0aa023aee66ecb1586e029b7ab40f06e9b16579`, test `e7e2460256b80d648af3ab4531d12ea637415143), correction harnais `2c4a322f10c86763c409dcf3716c57a43f261ef2).
- **CI :** run full suite #52286058048 sur SHA exact `e7e2460256b80d648af3ab4531d12ea637415143), encore IN_PROGRESS au dernier contrôle ; aucune réussite annoncée. Les runs déclenchés par le commit de code sont aussi en cours. Tests locaux non lancés.
- **Rapport :** `SUIVI/LIVRAISON_BLOC1_V400_2026-12-28.md), créé puis relu/corrigé.
- **Fichiers modifiés :** `index.html), `welcome_bubble.test.js), rapport V400 et présent suivi.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé ; règles économiques, sauvegardes et pourcentage officiel inchangés ; aucune dépense ni modification de facturation.
- **Prochaine priorité :** relever le résultat final du run #52286058048 et son journal ; si succès, tester le cycle ouverture → écoute → continuation/fermeture du tutoriel, puis reprendre l'intégration du parcours joueur et des trois factions.

## V399 — correction de la narration lors d'un changement de personnage · suite CI en cours · 28 décembre 2026

- **Code :** `index.html`, commit `04f7987f58e68532041c2d49f684cf64ea816167`. La sélection d'un autre personnage annule maintenant la synthèse vocale précédente avant de définir le nouveau narrateur et de démarrer la nouvelle réplique.
- **Tests :** `welcome_bubble.test.js`, commits `97a5d9f0842787c30a43f9e5ffdf44df791be110` puis `6cf0543d0c3963063b5f510daaac1071e87f9803`. Deux scénarios runtime vérifient l'ordre annulation → nouvelle lecture, le locuteur/réplique/bouton, et la compatibilité sans API vocale.
- **Régression détectée et corrigée :** la première CI #52276359466 a échoué à 484/485. Le journal identifie un seul test statique qui attendait l'ancien corps de fonction. L'assertion a été mise à jour pour le nouveau contrat d'annulation ; aucune autre défaillance n'est signalée dans le résumé.
- **Nouvelle validation :** full suite #52276460387, SHA exact `6cf0543d0c3963063b5f510daaac1071e87f9803`, statut **queued** au dernier relevé. Ne pas considérer le chantier comme validé tant que le run et son journal final ne sont pas consultés.
- **Rapport :** `SUIVI/LIVRAISON_BLOC1_V399_2026-12-28.md`, mis à jour avec l'échec réel et la relance.
- **Fichiers modifiés :** `index.html`, `welcome_bubble.test.js`, rapport V399 et présent suivi.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé ; règles économiques, sauvegardes et pourcentage officiel inchangés ; aucune dépense ni modification de facturation.
- **Prochaine priorité :** relever le résultat final de #52276460387 et ses journaux ; si succès, poursuivre la vérification des transitions entre panneaux/tutoriels et le parcours de première partie jusqu'à la sauvegarde/reprise.

## V399 — éviter la superposition des voix des personnages · 28 décembre 2026

- **État initial vérifié :** branche `develop/bloc1-v136`, tête `fc0ea9a435b9173a10427d444f636c27adca62c9`. README et continuité V398 relus. La suite V398 sur `232c3fd3fbc3db587d976201cd68ac939eaaae04` est documentée SUCCESS 483/483.
- **Défaut ciblé :** choisir un second personnage pendant la lecture pouvait laisser l'ancienne synthèse vocale en cours/en file ; le sélecteur remplaçait le contexte narrateur sans annuler explicitement la voix précédente.
- **Correction :** `index.html`, `selectCharacterNarrator` appelle désormais `speechSynthesis.cancel()` si disponible, avant de définir le nouveau narrateur et d'appeler `speakCurrentNarrator(trigger)`.
- **Tests ajoutés :** `welcome_bubble.test.js` couvre l'ordre cancel → speak, le nouveau locuteur/réplique, la conservation du bouton activé et l'absence d'API de synthèse.
- **Commits :** code `04f7987f58e68532041c2d49f684cf64ea816167` ; tests `97a5d9f0842787c30a43f9e5ffdf44df791be110`.
- **CI :** full suite #52276359466 sur le SHA exact `97a5d9f0842787c30a43f9e5ffdf44df791be110`, état observé `queued`. Résultat final et journaux à relever ; aucun succès annoncé à ce stade.
- **Fichiers modifiés :** `index.html`, `welcome_bubble.test.js`, rapport `SUIVI/LIVRAISON_BLOC1_V399_2026-12-28.md`, présent suivi.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé ; règles économiques, sauvegardes et pourcentage officiel inchangés ; aucune dépense ni modification de facturation.
- **Prochaine priorité :** vérifier la CI complète, puis tester les transitions de narration entre panneaux et la fermeture du tutoriel ; reprendre ensuite le parcours faction → affectation → production → construction → mois/événement → sauvegarde/reprise.

## V398 — arrêter proprement la narration à la fermeture de l’introduction · 28 décembre 2026

- **Code :** `index.html` : `closeWelcome()` appelle désormais la routine commune d’arrêt vocal avant de retirer la planche. `stopCharacterVoice()` annule la synthèse si `speechSynthesis.cancel` est disponible, efface `window.currentNarrator` et tolère les contextes sans `window`.
- **Tests :** `welcome_bubble.test.js` vérifie l’arrêt à la fermeture et la suppression du contexte vocal ; `narration_scope_fallback.test.js` couvre les cas sans panneau, sans méthode `closest` et sans région de statut.
- **CI finale sur le SHA exact** `232c3fd3fbc3db587d976201cd68ac939eaaae04` (checkout confirmé) : suite complète [#52275866278](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52275866278) SUCCESS **483/483**, 0 échec, 0 annulation, 0 ignoré.
- **Régressions ciblées :** affectations/repos [#52275866220](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52275866220), provisions expéditions [#52275866214](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52275866214) et recherche active [#52275866233](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52275866233) : tous SUCCESS.
- **Corrections intermédiaires consignées :** les premières tentatives ont révélé un harnais de test incomplet, puis un fragment dupliqué mal formé. Ils ont été réparés et la suite complète a été relancée jusqu’au succès final ; aucun échec n’a été écarté.
- **Rapport :** `SUIVI/LIVRAISON_BLOC1_V396_2026-12-28.md`, mis à jour avec les SHA et résultats vérifiés.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé ; règles économiques et pourcentage officiel inchangés ; aucune dépense ni modification de facturation.
- **Prochaine priorité :** tester l’arrêt vocal lors des changements de panneau et la fermeture du tutoriel contextuel, sans altérer la narration propre à chaque personnage.

## V398 — réintégration et validation du repli vocal · 28 décembre 2026

- **Travail concret :** ajout effectif de `narration_scope_fallback.test.js`. Deux scénarios testent le repli vers `document` quand `closest()` renvoie `null), ou quand la méthode `closest` n'existe pas. Les tests contrôlent la réplique, le statut de démarrage, la lecture, la fin et la restauration du libellé du bouton.
- **Commit du test :** `6604c0916f9942790a89aab6cb8dd122ce21d7bb`.
- **CI :** run full suite #52274588548, **SUCCESS** sur le SHA exact `6604c0916f9942790a89aab6cb8dd122ce21d7bb`. Journal TAP : **480 tests, 480 réussis, 0 échec, 0 annulé, 0 ignoré**. Le job et le téléversement du journal ont terminé avec succès.
- **Rapport :** `SUIVI/LIVRAISON_BLOC1_V398_2026-12-28.md`, commit `2bada8b0e1d6251b4a63e25afb38bd33355cd4fc`.
- **Fichiers modifiés :** ajout du test ; ajout du rapport ; présent suivi.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé ; règles économiques, sauvegardes et pourcentage officiel inchangés ; aucune dépense ni modification de facturation. Validation automatisée confirmée ; essai manuel iPhone/Safari non effectué.
- **Prochaine priorité :** étendre les tests runtime aux trois cases BD et vérifier que chaque bouton met à jour son propre statut vocal, puis poursuivre le parcours de première partie faction → affectation → production → chantier → mois → événement → sauvegarde/reprise.

## V397 — rectifier le contrôle de présence des artefacts V396 · 28 décembre 2026

- **Rectification de l'entrée V397 précédente :** une seconde lecture de la branche confirme que `narration_scope_fallback.test.js` est bien présent (blob `f2dac6d996ffacc905907b74cee0cfe91b893979`). Le premier résultat 404 était incohérent et ne doit pas être retenu comme preuve d'absence.
- **Rapport rétabli :** `SUIVI/LIVRAISON_BLOC1_V396_2026-12-28.md` a été ajouté sur la branche, commit `6497bb9f7d917bc5e04dc231f38226fbe6d286d1`.
- **État restant :** le code de repli est présent dans `index.html`, le test et le rapport sont désormais visibles sur la branche. Aucun workflow push n'est associé au commit documentaire contrôlé ; la validation CI du SHA contenant code + test reste à établir. Ne pas annoncer V396 comme testée tant que les journaux ne confirment pas le SHA exact.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé ; règles économiques et pourcentage officiel inchangés ; aucune dépense ni changement de facturation.

## V397 — réconcilier la traçabilité V396 avec la branche publiée · 28 décembre 2026

- **État réel vérifié :** tête de branche au début du contrôle : `0310d5480afece33e03064a2be7d51dfad8f8c6a`. Le code de repli vocal est bien présent dans `index.html` (blob `a3ecc742b31e680aa1af6d996d154e02e4c50470`) : le résultat nul de `closest()` retombe sur `document`.
- **Écart de traçabilité constaté :** le commit de suivi V396 annonce le test `narration_scope_fallback.test.js` et le rapport `SUIVI/LIVRAISON_BLOC1_V396_2026-12-28.md`, mais ces deux chemins sont absents de la branche publiée au contrôle. Les commits historiques portant ces fichiers sont consultables par SHA, mais leur présence dans le dépôt ne prouve pas leur intégration dans cette branche.
- **Validation :** aucun workflow push n'est associé à la tête `0310d5480afece33e03064a2be7d51dfad8f8c6a`. Le test V396 n'est donc pas considéré comme exécuté sur la branche publiée. La réussite V395 (478/478) reste la dernière suite complète confirmée et ne valide pas V396.
- **Action de cette exécution :** audit croisé des fichiers, blobs, commits et exécutions Actions ; correction du présent suivi pour ne pas présenter le test ou le rapport V396 comme livrés/validés sur la branche.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé ; règles économiques et pourcentage officiel inchangés ; aucune dépense ni modification de facturation.
- **Prochaine action technique :** réintégrer le test de repli vocal et son rapport sur cette branche, puis obtenir une suite CI complète sur le SHA résultant avant de déclarer V396 validée.

## V396 — sécuriser le ciblage vocal hors panneau · 28 décembre 2026

- **État réel :** dépôt public, branche `develop/bloc1-v136`. README et continuité V395 relus ; suite V395 #52262059861 confirmée SUCCESS sur le commit `01d0c4a9754214a1fa23a79572fc1274a3144265`.
- **Défaut corrigé :** `trigger.closest(...)` pouvait renvoyer `null` pour un déclencheur sans panneau correspondant ; la lecture échouait ensuite sur `scope.querySelector`.
- **Code :** `index.html` utilise désormais `document` comme repli lorsque le panneau n'est pas trouvé.
- **Test ajouté :** `narration_scope_fallback.test.js` couvre le retour null, l'absence de méthode `closest`, et les états de lecture/fin.
- **Commits :** correctif `0acf5aae849a1cce6630449a85cf68ceaff29b6b` ; test `e7ac245f2b3e09b9f5e6b873a9044925c53e8584` ; rapport `ccbf8f4d1237da3f6316d1bb425e3fe2eca2d18b`.
- **Tests :** pas d'exécution locale. CI GitHub déclenchée par les pushes ; résultat terminal sur le SHA final à confirmer, aucun succès anticipé.
- **Fichiers modifiés :** `index.html`, `narration_scope_fallback.test.js`, `SUIVI/LIVRAISON_BLOC1_V396_2026-12-28.md`, présent suivi.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé ; règles économiques et pourcentage officiel inchangés ; aucune dépense ni modification de facturation.
- **Prochaine priorité :** vérifier la CI complète sur le SHA final, puis compléter les tests de narration des trois cases BD.

## V385 — retour vocal sur le bouton BD réellement activé · 28 décembre 2026

- **État vérifié :** dépôt public, branche `develop/bloc1-v136`. Le suivi V384 et ses fichiers de code/test ont été relus avant intervention.
- **Défaut précis :** le sélecteur global `.narrator-play, .comic-voice-button` pouvait toujours choisir le premier bouton de la page, même si le joueur activait une autre case BD. Le retour visuel pouvait donc apparaître sur le mauvais personnage.
- **Correction :** `selectCharacterNarrator` transmet maintenant le bouton déclencheur à `speakCurrentNarrator`. Le statut et le libellé de lecture sont mis à jour sur ce bouton précis ; les tutoriels continuent d'utiliser leur bouton local par défaut.
- **Test ajouté :** le contrat de narration vérifie la transmission de `this` par la case Grand Schtroumpf et l'utilisation du contrôle déclencheur.
- **Commits publiés :** interface `ba0bc5641007c97e9390e3dbb0076b83ecba7617` ; test `836c436e81e4fdd0b6d58539ffe2c1a791a0aff0`.
- **Tests :** aucune exécution locale réalisée. La consultation GitHub Actions pour le SHA final n'a retourné aucun workflow ; l'interface d'action disponible ne fournit pas de commande de déclenchement manuel. Résultat automatisé **non vérifié**, aucun succès revendiqué.
- **Fichiers modifiés :** `index.html`, `welcome_bubble.test.js`, ce suivi.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé ; règles économiques, sauvegardes et pourcentages inchangés ; aucune dépense ni action de facturation.
- **Prochaine étape :** obtenir une exécution CI sur le SHA final et contrôler les journaux ; compléter ensuite le test de retour vocal des deux autres boutons BD et du parcours mobile réel.

## V384 — retour d'état vocal sur les cases BD · 28 décembre 2026

- **État réel au démarrage :** branche `develop/bloc1-v136`, tête `f87d812e94ddab0f0a7a6a2e5dd82a4f35455618`. README, V383, interface, test de narration et workflows relus.
- **Correction :** le lecteur vocal ne sélectionnait que `.narrator-play`, absent des boutons `.comic-voice-button` des cases BD. Les états démarrage/lecture/fin/erreur n'étaient donc pas reflétés sur le bouton de personnage. Le sélecteur inclut désormais les deux classes.
- **Test ajouté :** contrat de branchement et de retour d'état dans `welcome_bubble.test.js`.
- **Tests :** non exécutés localement. Les workflows `full-suite.yml` et `bloc1-regressions.yml` se déclenchent au push des fichiers concernés ; résultats à vérifier après publication. Aucun succès revendiqué avant leur fin.
- **Fichiers modifiés :** `index.html`, `welcome_bubble.test.js`, ce suivi et le rapport V384.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé ; règles économiques et pourcentage inchangés ; aucune dépense ni modification de facturation.
- **Prochaine priorité :** valider de bout en bout faction → affectation → production → chantier → mois → événement → sauvegarde/reprise, puis essai mobile réel.

## V374 — introduction de première partie en quatre cases · 27 décembre 2026

- **État réel au démarrage :** dépôt public, branche `develop/bloc1-v136`, tête initiale `97a262d3e94cb6786040bada0a38169ab27aa684`. README, suivi horaire, rapport V373, interface, moteur, tests d'onboarding et workflows existants relus.
- **Livraison visible :** `index.html` présente désormais une nouvelle partie sous forme de quatre cases responsives : Grand Schtroumpf accueille, Schtroumpfette présente les trois peuples, Schtroumpf à lunettes explique les actions et menaces, puis une case formule l'objectif. L'écran de reprise d'une sauvegarde reste distinct.
- **Tests :** `contextual_tutorials.test.js` vérifie les quatre cases et les personnages. Deux assertions historiques du même fichier ont été réalignées sur le rendu actuel (`Terrain à bâtir` et les hotspots `.village-place`). Après deux exécutions complètes intermédiaires en échec sur ces assertions obsolètes, la suite complète a réussi sur le SHA final `1e11dcc137e39d1b2d4275bd6c52887a144606ef` : **462/462, 0 échec, 0 ignoré** ([workflow #52181315830](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52181315830)).
- **Autres contrôles ciblés :** régressions affectations/repos, provisions expéditions et recherche active : SUCCESS sur le commit applicatif `98f5693497c2dd8a127d54594b9c8fe57936fdef`.
- **Fichiers modifiés :** `index.html`, `contextual_tutorials.test.js`, rapport `SUIVI/LIVRAISON_BLOC1_V374_2026-12-27.md`.
- **Limite de validation :** aucun essai manuel sur iPhone/navigateur réel dans cette exécution. Les cases sont une mise en page HTML/CSS avec illustrations décoratives, pas des planches finales dessinées ni des voix enregistrées.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé ; règles et paramètres économiques inchangés ; pourcentage global inchangé ; aucune dépense ni modification de facturation.
- **Prochaine priorité :** parcours d'intégration testable de bout en bout : faction → affectation → production → chantier → mois → événement → sauvegarde/rechargement ; puis montée en qualité des illustrations originales.

## V373 — rendre le démarrage du prototype clairement orienté jeu · 27 décembre 2026

- **Priorité utilisateur réaffirmée :** obtenir un jeu auquel jouer maintenant, et non accumuler des retouches techniques invisibles.
- **État vérifié :** branche `develop/bloc1-v136`; interface publiée dans `index.html`. La boucle déjà câblée comprend choix de faction, affectations, constructions, exploration, passage des mois, événements et sauvegarde locale.
- **Changement visible :** l'écran d'accueil ne qualifie plus le jeu de « Démo de conception ». Il indique concrètement les actions disponibles et précise que la sauvegarde reste sur l'appareil.
- **Commit interface :** `430e2812f8ac27cb77d907d8961b7d8627a57128`.
- **Suivi :** rapport `SUIVI/LIVRAISON_BLOC1_V373_2026-12-27.md`, commit `cb2d8067954d7d65f3e8f18ac57598cfe4ee2b18`.
- **Tests :** le workflow Bloc 1 surveille bien `index.html`, mais aucune exécution associée au commit interface n'est remontée au moment de ce relevé. Tests navigateur/iPhone non exécutés ; ne pas revendiquer une validation.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 fermé ; pourcentage inchangé ; aucun équilibrage, paiement ou facturation modifié.
- **Prochaine priorité :** parcours de première partie guidé et test de bout en bout (faction → affectation → récolte → chantier → mois → événement → sauvegarde/rechargement), afin de livrer une boucle de jeu concrète plutôt que des retouches de robustesse.

## V372 — refuser la libération d'un compagnon sans mission propriétaire active · 27 décembre 2026

- **État réel :** dépôt public et branche `develop/bloc1-v136` vérifiés. Tête au début de l'intervention : `11aeacf3c9b7ab875e7112f4feafd3e19eac0466`. Suivi horaire, référentiel Bloc 1 et rapport V371 relus.
- **Défaut corrigé :** même si l'animal porte encore le bon `missionId`, une réservation orpheline pouvait être libérée alors que la mission active ne référence plus cet animal. Cela pouvait masquer une incohérence de sauvegarde et appliquer une fatigue de retour sans propriétaire de mission valide.
- **Code :** `engine.js`, `releaseAnimalFromMission` exige désormais, lorsque l'appel est lié à une mission attendue, qu'une mission de même identifiant référence effectivement l'identité canonique ou legacy du compagnon. Les appels historiques sans identifiant attendu conservent leur compatibilité.
- **Test ajouté :** `animal_mission_lifecycle.test.js`, une réservation orpheline ne libère pas l'animal, ne modifie pas sa fatigue et ne change aucun état.
- **Commits :** moteur `bc2faaa4ebd49bab71466db9904f9cc4c8ed607c` ; test et commit final validé `4bb207e31b1a0ac4b11c1a687f41878315949f0c`.
- **Suite complète** [#52144364960](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52144364960) SUCCESS sur le SHA final : **451/451**, 0 échec, 0 ignoré.
- **Régressions affectations/repos** [#52144364883](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52144364883) SUCCESS sur le SHA final.
- **Identité mensuelle** [#52144364920](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52144364920) SUCCESS sur le SHA final.
- **Provisions expéditions** [#52144364921](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52144364921) SUCCESS sur le SHA final.
- **Périmètre :** pourcentage officiel inchangé ; Bloc 2 fermé ; règles économiques gelées ; aucune dépense ni modification de facturation.
- **Rapport :** `SUIVI/LIVRAISON_BLOC1_V372_2026-12-27.md`.
- **Prochaine priorité :** étendre les tests de cohérence des réservations joueur/IA aux restaurations et retours des trois factions, en particulier les identités legacy et les sauvegardes partiellement migrées.

## V371 — sécuriser le retour du compagnon d'une expédition joueur · 27 décembre 2026

- **État réel :** dépôt public et branche `develop/bloc1-v136` vérifiés. Tête avant intervention : `9b7430a6bd9605c0dc96634a86c901486eba9bde`. Suivi, référentiel Bloc 1 et rapport V370 relus.
- **Défaut corrigé :** le retour d'une expédition joueur n'utilisait pas le contrôle d'identifiant de mission ajouté en V370 ; une mission ancienne incohérente pouvait libérer un compagnon réservé par une autre mission.
- **Code :** `index.html`, `finishMission` transmet désormais l'identifiant de mission à `releaseAnimalFromMission`.
- **Test :** `player_expedition_production_wiring.test.js` exige cette transmission et conserve les contrôles de libération de l'équipe et de nettoyage de mission.
- **Commit final testé :** `3d14a4e12a692f8be4fa2ba29cee8aab163c6e15`.
- **Suite complète** [#52136964895](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52136964895) SUCCESS : **450/450**, 0 échec, 0 ignoré.
- **Affectations/repos** [#52136964783](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52136964783) SUCCESS : **266/266**, 0 échec, 0 ignoré.
- **Périmètre :** pourcentage officiel inchangé ; Bloc 2 fermé ; règles économiques gelées ; aucune dépense.
- **Rapport :** `SUIVI/LIVRAISON_BLOC1_V371_2026-12-27.md`.
- **Prochaine priorité :** audit des annulations/retours après incidents successifs et de l'intégrité des réservations de l'équipe joueur dans les trois factions.

## V370 — empêcher une ancienne expédition de libérer le compagnon d'une autre mission · 27 décembre 2026

- **État réel :** dépôt public et branche `develop/bloc1-v136` vérifiés. Tête au début de l'intervention : `195b3682a7a4269935085fa75756585bd451643e`. Suivi V369 et référentiel Bloc 1 relus.
- **Défaut corrigé :** une mission terminée issue d'une sauvegarde incohérente pouvait pointer vers un compagnon désormais réservé à une autre mission ; la libération pouvait alors annuler la réservation active.
- **Code :** `engine.js`, `releaseAnimalFromMission` reçoit maintenant l'identifiant de mission attendu et refuse toute libération si la réservation réelle ne correspond pas. Le retour IA transmet l'identifiant de sa mission.
- **Test :** scénario d'ancienne mission terminée pointant vers un animal réservé à une autre mission ; la réservation, la disponibilité et la fatigue du compagnon restent intactes.
- **Commits :** moteur `3d933fda9a94f14b6f5be90ba12a49db196ddcda` ; commit final testé `28ebfd08577ba1c57e6bd8560bf7d5f1abf5a14b`.
- **Suite complète** [#52135973560](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52135973560) SUCCESS sur le SHA exact, checkout vérifié : **450/450**, 0 échec, 0 ignoré.
- **Provisions expéditions** [#52135973568](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52135973568) SUCCESS : **45/45**, 0 échec, 0 ignoré.
- **Identité mensuelle** [#52135973581](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52135973581) SUCCESS : **78/78**, 0 échec, 0 ignoré.
- **Affectations/repos** [#52135973542](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52135973542) SUCCESS : **266/266**, 0 échec, 0 ignoré.
- **Identité animale ciblée :** #52135968761 SUCCESS sur le commit moteur.
- **Périmètre :** pourcentage officiel inchangé ; Bloc 2 fermé ; aucun tarif ou coefficient économique modifié ; aucune dépense engagée.
- **Rapport :** `SUIVI/LIVRAISON_BLOC1_V370_2026-12-27.md`.
- **Prochaine priorité :** vérifier l'intégrité des missions/compagnons dans les sauvegardes des trois factions et les retours des expéditions joueur après incidents successifs.

## V369 — appliquer le retard météo aux expéditions IA · 27 décembre 2026

- **État réel :** dépôt public et branche `develop/bloc1-v136` vérifiés. Tête avant intervention : `1ee5b0e4056e9ca76775e405bf2a1708b4d80c0c`. Suivi V368 et référentiel Bloc 1 relus.
- **Écart corrigé :** le joueur subissait un retard météo à partir de 15 jours de ralentissement, mais l'IA ne l'appliquait pas à la durée de ses expéditions.
- **Code :** `engine.js`, `advanceAIMissions) utilise maintenant la même estimation météo et le même seuil que le joueur. Le mois supplémentaire n'est ajouté qu'une fois et après sécurisation de la ration animale. Sans ration, pas de prolongation ni de débit indu.
- **Tests :** ajout de deux tests sur le retard météo IA, avec et sans provisions supplémentaires.
- **Commit final testé :** `c806e279a4b61694e60f9be6ae3fb661ad29764b`, SHA exact confirmé dans les logs.
- **Suite complète** [#52135601761](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52135601761) SUCCESS : **449/449**, 0 échec, 0 ignoré.
- **Provisions expéditions** [#52135601595](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52135601595) SUCCESS : **44/44**, 0 échec, 0 ignoré.
- **Affectations/repos** [#52135601590](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52135601590) SUCCESS : **265/265**, 0 échec, 0 ignoré.
- **Identité mensuelle** [#52135601679](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52135601679) SUCCESS : **77/77**, 0 échec, 0 ignoré.
- **Périmètre :** progression officielle inchangée ; Bloc 2 fermé ; aucun tarif/coefficient gelé modifié ; aucune dépense engagée.
- **Rapport :** `SUIVI/LIVRAISON_BLOC1_V369_2026-12-27.md`.
- **Prochaine priorité :** audit du retour et de la libération des compagnons après incidents successifs, trois factions et anciennes sauvegardes.

## V368 — provisionner les compagnons lors des retards d'expédition · 27 décembre 2026

- **État réel :** dépôt public et branche `develop/bloc1-v136` vérifiés. Tête avant intervention : `e384800ef70d1566d0b8ff8b9755f0704a7be3e9`. Suivi V367 et référentiel Bloc 1 relus. Suite précédente : 442/442.
- **Défaut :** les provisions des animaux étaient calculées au départ sur la durée estimée, mais pas complétées lorsqu'un détour ou la météo ajoutait un mois.
- **Correction moteur :** ajout de `chargeExpeditionAnimalExtension`, avec calcul selon l'espèce, contrôle du stock, débit et mise à jour des provisions cumulées. Les décisions retardantes sont refusées si la ration manque ; l'IA choisit alors de poursuivre sans délai.
- **Correction joueur :** le retard météo ne prolonge plus la mission sans sécuriser d'abord la ration animale. En cas de stock insuffisant, l'échéance initiale est conservée et le journal le signale.
- **Tests ajoutés :** retard provisionné, refus sans stock, mission sans animal, repli IA sans ration, météo côté joueur.
- **Commit final testé :** `129ee2a063c254390736e7be288777472a7541e7` ; SHA exact confirmé dans les logs.
- **Suite complète** [#52135313424](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52135313424) SUCCESS : **447/447**, 0 échec, 0 ignoré.
- **Expéditions** [#52135313499](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52135313499) SUCCESS : **42/42**, 0 échec, 0 ignoré.
- **Affectations/repos** [#52135313447](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52135313447) SUCCESS : **263/263**, 0 échec, 0 ignoré.
- **Identité mensuelle** [#52135313533](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52135313533) SUCCESS : **75/75**, 0 échec, 0 ignoré.
- **Périmètre :** progression officielle inchangée ; Bloc 2 fermé ; aucun tarif/coefficient gelé modifié ; aucune dépense engagée.
- **Rapport :** `SUIVI/LIVRAISON_BLOC1_V368_2026-12-27.md`.
- **Prochaine priorité :** audit bout en bout des expéditions des trois factions : durée, retards, incidents répétés, provisions et retour du compagnon.

## V367 — préserver l'identifiant animal numérique zéro dans les expéditions IA · 27 décembre 2026

- **État réel :** dépôt public et branche `develop/bloc1-v136` vérifiés. Tête au démarrage : `4c75362f3508ca529cfe4f9365285e8375217032`. Suivi V366 et référentiel Bloc 1 relus. Suite précédente #52132980120 SUCCESS : 441/441.
- **Défaut corrigé :** lors de la création d'une mission IA, `companion?.id||null` transformait l'identifiant numérique `0` en `null`. L'animal pouvait être réservé sans rester correctement référencé dans la mission.
- **Code :** `engine.js`, fonction `planAIMission` : remplacement par une sélection nullish de l'identifiant canonique ou legacy. Aucun coût ni règle de réservation modifié.
- **Test :** ajout d'un scénario complet de départ, réservation, retour et libération d'un compagnon IA ayant l'identifiant `0`.
- **Commits :** moteur `7c462a51d26d9e3356006d932ad15b9a277729ed` ; code + test `a916ce0a5c8ee6e5a8e76433e188d3578942b536`.
- **Suite complète :** [#52133701239](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52133701239) SUCCESS sur le SHA exact `a916ce0a5c8ee6e5a8e76433e188d3578942b536), checkout vérifié : **442/442**, 0 échec, 0 ignoré.
- **Régressions affectations/repos :** [#52133701262](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52133701262) SUCCESS : **258/258**, 0 échec, 0 ignoré.
- **Provisions expéditions :** [#52133701228](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52133701228) SUCCESS : **37/37**, 0 échec, 0 ignoré.
- **Identité animale ciblée :** #52133695968 SUCCESS sur le commit moteur.
- **Périmètre :** pourcentage officiel inchangé ; Bloc 2 fermé ; aucun coefficient gelé ni paramètre de facturation touché.
- **Rapport :** `SUIVI/LIVRAISON_BLOC1_V367_2026-12-27.md`.
- **Prochaine priorité :** auditer les durées réelles de trajet et les provisions prépayées lorsqu'un incident ou la météo prolonge une expédition, sans modifier les règles de rationnement sans validation.

## V366 — empêcher les charges négatives d'entretien de créditer des ressources · 27 décembre 2026

- **État réel :** dépôt public et branche `develop/bloc1-v136` vérifiés. Tête avant intervention : `210d84af8982ce7155e55ac470149edbc2767f17`. Suivi V365 et référentiel Bloc 1 relus. Suite précédente #52131022780 SUCCESS : 438/438.
- **Défaut corrigé :** des quantités négatives de maisons ou bâtiments dans une sauvegarde pouvaient produire un coût d'entretien négatif, donc créditer artificiellement du bois et des fibres.
- **Code :** `engine.js`, fonction `maintenance` : chaque quantité est maintenant convertie en nombre fini non négatif avant calcul. Les coefficients économiques existants sont inchangés.
- **Tests :** trois tests ajoutés dans `monthly_building_economy_contract.test.js` pour quantités négatives, valeurs non finies et absence de crédit indu dans le cycle mensuel. Les trois tests économiques antérieurs sont conservés.
- **Commits :** moteur `0c5cb0d46303086d44f0b651e487090b4bc18ab0` ; test final `9483e0223c7a14204540c71e136a3aaebea07fab`.
- **Suite complète finale :** [#52132980120](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52132980120) SUCCESS sur le SHA exact `9483e0223c7a14204540c71e136a3aaebea07fab`, checkout vérifié dans le journal : **441/441**, 0 échec, 0 ignoré.
- **Affectations/repos :** [#52132980068](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52132980068) SUCCESS sur le même SHA exact : **257/257**, 0 échec, 0 ignoré.
- **Workflows ciblés sur le commit moteur :** identité animale #52132975846 (18/18), provisions expéditions #52132975869 (36/36), recherche active #52132975939 (25/25), identité mensuelle #52132975901 (70/70) : tous SUCCESS, journaux vérifiés.
- **Périmètre :** aucun coefficient ou règle économique gelée modifié ; avancement officiel inchangé ; Bloc 2 fermé ; aucun paiement ou paramètre de facturation touché.
- **Prochain travail :** vérifier le coût alimentaire prépayé des compagnons d'expédition par rapport à la durée effective des trajets, puis son intégration au retour de mission et à l'économie des trois factions.
- **Rapport détaillé :** `SUIVI/LIVRAISON_BLOC1_V366_2026-12-27.md`.

## V365 — sécuriser les identités canoniques et legacy des personnages · 27 décembre 2026

- **État réel :** branche `develop/bloc1-v136` vérifiée ; tête au démarrage `c3476d587bcd93273feaba650368e0cb08c30b03`. Suivi V364 et référentiel Bloc 1 relus. La suite précédente #52130627895 est confirmée à 433/433 sur le commit exact `063a572a1de876066734f1b32ae7314499f76a9d`.
- **Défaut corrigé :** l'audit des personnages ne contrôlait que `id ?? personId`. Deux personnages pouvaient partager un alias legacy `personId` tout en ayant des identifiants canoniques différents.
- **Correction moteur :** `auditWorkforceIntegrity` contrôle les deux alias avec déduplication locale ; `normalizePersonIdentityConflicts` met tous les personnages touchés par une collision croisée en quarantaine ; `assignPerson` refuse les alias ambigus et accepte un alias legacy unique sans remplacer l'identifiant canonique.
- **Tests ajoutés :** nouveau fichier `person_identity_cross_alias.test.js`, cinq scénarios couvrant collision de sauvegarde, alias identiques sur un seul personnage, quarantaine IA, refus d'affectation ambiguë sans mutation et affectation par alias legacy unique.
- **Fichiers code :** `engine.js` (commit moteur `cc1671ebc2269f8ad9f729f8dd6f2ecc36f1c9ec`) ; `person_identity_cross_alias.test.js` (commit final testé `18343377328db55192246e6f617d624992bb9f0e`).
- **Suite complète finale :** [workflow #52131022780](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52131022780) SUCCESS sur le SHA exact `18343377328db55192246e6f617d624992bb9f0e`, confirmé par le journal de checkout ; 114 fichiers de tests, **438 réussis, 0 échec, 0 ignoré**.
- **Contrôles ciblés sur le commit moteur :** identité animale #52131017701 SUCCESS (18/18) ; suite complète #52131017704 SUCCESS (433/433) ; recherche active #52131017715 SUCCESS (25/25) ; affectations/repos #52131017750 SUCCESS (254/254) ; provisions en expédition #52131017784 SUCCESS (36/36) ; régression mensuelle personnages #52131017707 SUCCESS (70/70). Journaux vérifiés.
- **Cohérence :** aucun coût, coefficient, seuil économique ou paramètre gelé modifié. Avancement métier officiel inchangé ; Bloc 2 fermé ; aucun paiement ou paramètre de facturation touché.
- **Prochain travail :** audit des coûts mensuels des animaux en expédition et des charges d'exploitation des bâtiments, conformément au référentiel Bloc 1.
- **Rapport détaillé :** `SUIVI/LIVRAISON_BLOC1_V365_2026-12-27.md`.

## V364 — éviter la fausse quarantaine d'un animal dont les deux alias sont identiques · 27 décembre 2026

- **État réel :** branche publiée vérifiée ; la livraison V363 a été confirmée sur le commit testé `de4da13d2079c155ce70220d1d24f6d7714f4c56` avec 431/431 tests réussis et 254/254 contrôles affectations/repos réussis.
- **Défaut fonctionnel corrigé :** le même doublon interne `id === animalId` était encore compté deux fois dans `careAnimals`. Un animal pouvait donc être mis en quarantaine par les soins mensuels alors qu'aucun autre animal ne partageait son identité.
- **Correction moteur :** déduplication des alias à l'intérieur de chaque enregistrement avant de compter les identités partagées entre animaux. Les collisions entre animaux distincts restent mises en quarantaine.
- **Test de non-régression ajouté :** `animal_identity_cross_alias_care.test.js` vérifie que l'animal est nourri, conserve sa disponibilité et reçoit ses soins sans conflit lorsque `id` et `animalId` sont identiques.
- **Fichiers modifiés :** `engine.js` (commit moteur `08a38e8e1a3eb490f0a3d384b299ae2dbc7b6006`) ; `animal_identity_cross_alias_care.test.js` (commit testé `6fe73f1edcd1a42e7c66a8541a4d564eb574fd7c`).
- **Validation ciblée :** workflow [#52129515439](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52129515439) SUCCESS sur le commit moteur `08a38e8e1a3eb490f0a3d384b299ae2dbc7b6006` ; journal : **18 tests réussis, 0 échec, 0 ignoré**.
- **Validation complète :** workflow [#52129519757](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52129519757) SUCCESS sur le commit exact `6fe73f1edcd1a42e7c66a8541a4d564eb574fd7c`, confirmé par le checkout du journal ; **432 tests réussis, 0 échec, 0 ignoré**.
- **Avancement métier :** pourcentage inchangé ; les deux corrections d'alias renforcent l'intégrité technique des animaux et de leurs sauvegardes, sans clôturer une phase métier entière. Bloc 1 uniquement, Bloc 2 fermé. Aucun coût, facturation ou paramètre de paiement touché.
- **Prochain travail :** reprendre l'audit des personnages et de l'économie selon le référentiel Bloc 1 ; vérifier les réservations d'expédition, les identifiants legacy et les charges récurrentes sans modifier les coefficients gelés.

## V363 — fiabiliser les identifiants animaux répétés dans une même sauvegarde · 27 décembre 2026

- **État réel :** branche publiée `develop/bloc1-v136` vérifiée. Le correctif précédent V362 est confirmé : workflows complets, identité animale et affectations/repos SUCCESS sur le commit `dba7c87dd298dbcb2b838eb3b64720e3a93352fb`. La suite complète de ce commit contient 430 tests réussis, 0 échec, 0 ignoré ; les contrôles ciblés rapportent respectivement 18/18 et 253/253.
- **Défaut corrigé :** l'audit des réservations animales parcourait `id` et `animalId` d'un même animal sans dédupliquer leurs valeurs. Si les deux champs contenaient exactement le même identifiant, l'enregistrement pouvait être pris à tort pour un doublon inter-animaux et la sauvegarde rejetée.
- **Correction moteur :** les alias sont maintenant convertis en chaîne puis dédupliqués au sein de chaque enregistrement avant de détecter les collisions entre animaux. Les collisions entre deux animaux distincts restent rejetées.
- **Test de non-régression ajouté :** `save_animal_reservation_integrity.test.js` vérifie qu'un animal dont `id` et `animalId` sont identiques est accepté lors du chargement, sans relâcher le rejet des collisions entre enregistrements.
- **Fichiers modifiés :** `engine.js` (commit moteur `86f61d517b2e2eaecf696cd07bbfc68d6331f4cb`) ; `save_animal_reservation_integrity.test.js` (commit testé `de4da13d2079c155ce70220d1d24f6d7714f4c56`).
- **Validation complète :** workflow [#52129335541](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52129335541) SUCCESS sur le SHA exact `de4da13d2079c155ce70220d1d24f6d7714f4c56`, confirmé par le journal de checkout. Résultat : **431 tests réussis, 0 échec, 0 ignoré**.
- **Validation affectations/repos :** workflow [#52129335542](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52129335542) SUCCESS sur le même SHA exact ; journal : **254 tests réussis, 0 échec, 0 ignoré**.
- **Autres validations moteur :** sur le commit `86f61d517b2e2eaecf696cd07bbfc68d6331f4cb`, les workflows provisions animaux, identité animale et recherche active sont SUCCESS. La suite complète et affectations/repos sur le commit final incluent le test ajouté et sont les validations de référence.
- **Avancement métier :** pourcentage inchangé ; correction de robustesse et test de sauvegarde, sans clôture d'une phase métier complète. Bloc 1 uniquement, Bloc 2 fermé. Aucun coût, facturation ou paramètre de paiement touché.
- **Prochain travail :** poursuivre l'audit des identifiants de personnages (champs canoniques et legacy) et vérifier que l'affectation, les réservations d'expédition et le chargement des sauvegardes rejettent les collisions ambiguës sans modifier arbitrairement un personnage.

- **Correction après retour CI :** le contrôle ciblé sur le commit intermédiaire `71d5729c25a00f7339304bd8126f104f21009873` a révélé un ancien test qui attendait le code générique `orphan_animal_reservation`. Avec la détection plus précise des deux alias, le résultat correct est `duplicate_animal_identity`. L'assertion existante a été mise à jour pour vérifier ce diagnostic explicite. Commit du test corrigé : `dba7c87dd298dbcb2b838eb3b64720e3a93352fb`. Le résultat du test ciblé sur ce dernier commit reste à récupérer.

## V362 — détecter les collisions entre identifiants animaux canoniques et legacy · 27 décembre 2026

- **État réel :** dépôt et branche publiée `develop/bloc1-v136` vérifiés. Tête au démarrage : `e8d49c6d4c84e336406f56e73ea691f8b16e7536`. Les fichiers de continuité disponibles (README, suivi, moteur et tests de réservation/libération/sauvegarde) ont été relus.
- **Validation précédente confirmée :** la suite complète #52115741760 est SUCCESS sur le commit exact `14ab98475f3296f9af3fe74533b332acf04c6f72`, avec checkout de ce SHA et **429 tests réussis, 0 échec**.
- **Défaut fonctionnel corrigé :** l'audit d'intégrité des sauvegardes ne recensait auparavant que l'identifiant prioritaire `id ?? animalId`. Deux animaux pouvaient donc partager un alias legacy même si leurs identifiants canoniques étaient distincts. L'audit recense maintenant les deux identifiants non vides et signale chaque alias partagé comme `duplicate_animal_identity`.
- **Test de régression ajouté :** une sauvegarde où deux animaux distincts partagent un `animalId` legacy est rejetée avec le code attendu. Fichiers modifiés : `engine.js` (commit `71d5729c25a00f7339304bd8126f104f21009873`) et `save_animal_reservation_integrity.test.js` (commit `0afa785dd7285d9d6d883b99fc4e12dc3bc54224`).
- **Tests :** les workflows déclenchés sur le commit moteur `71d5729c25a00f7339304bd8126f104f21009873` étaient encore en cours au contrôle. La suite complète et le contrôle affectations/repos sur le commit final `0afa785dd7285d9d6d883b99fc4e12dc3bc54224` sont QUEUED. Aucun succès n'est revendiqué pour cette livraison tant que les journaux du SHA final n'ont pas été vérifiés.
- **Prochaine étape :** récupérer les résultats et journaux de la suite complète et du contrôle ciblé sur le SHA final ; corriger toute régression éventuelle. Ensuite, étendre l'audit aux chemins de migration/retour qui manipulent les alias legacy.
- **Avancement métier :** pourcentage inchangé ; ce contrôle de sauvegarde n'est pas compté comme lot fonctionnel complet avant validation. Bloc 1 uniquement, Bloc 2 fermé. Aucun coût, facturation ou paramètre de paiement touché.

## V361 — valider la suite complète et couvrir le retour par alias animal legacy · 27 décembre 2026

- **État réel :** branche publiée `develop/bloc1-v136` relue ; tête au démarrage `c4a5fb02deba1be59df3a9bfc4d5ab65b081a0e1`. Le moteur, le suivi V360 et les contrats de libération/sauvegarde animale ont été examinés.
- **Validation V360 :** workflow complet [#52111388692](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52111388692) SUCCESS sur le commit exact `c4a5fb02deba1be59df3a9bfc4d5ab65b081a0e1`. Journal : checkout du même SHA, **428 tests réussis, 0 échec, 0 ignoré**.
- **Test de non-régression ajouté :** `animal_mission_release_duplicate_identity_contract.test.js` vérifie qu'un animal avec identifiant canonique et alias legacy peut être libéré via cet alias unique ; le lien mission est effacé, la fatigue de retour appliquée et l'animal redevient disponible selon les seuils existants.
- **Fichier modifié :** `animal_mission_release_duplicate_identity_contract.test.js`. Commit : `14ab98475f3296f9af3fe74533b332acf04c6f72`. Aucun changement moteur ni règle économique.
- **Validation de cette nouvelle livraison :** workflows complets #52115741760, identité animale #52115741778 et affectations/repos #52115741889 déclenchés sur le commit exact `14ab98475f3296f9af3fe74533b332acf04c6f72` ; ils sont encore QUEUED au moment de cette entrée. Résultats non revendiqués.
- **Prochaine étape :** récupérer les trois résultats et journaux sur ce SHA ; poursuivre ensuite l'audit des alias croisés dans les retours et les sauvegardes.
- **Avancement métier :** pourcentage inchangé ; un test de non-régression est ajouté, mais aucun lot fonctionnel n'est déclaré terminé par ce seul test. Bloc 1 uniquement, Bloc 2 fermé. Aucun coût, facturation ou paramètre de paiement touché.

## V360 — corriger l'assertion de non-régression des identités animales · 27 décembre 2026

- **État réel :** branche `develop/bloc1-v136` vérifiée ; tête avant correction `5feecf1e730d8eb72c9c2cd55be6fc27aceb75f8`. L'entrée V359 et le moteur `careAnimals` ont été relus.
- **Résultat réel de V359 :** les cinq validations ciblées sur le commit moteur `e85d0a1ab9daad2f2b0f7dc3d8b7165872732082` sont SUCCESS. La suite complète #52108260248 a échoué : 427/428 réussis, un seul échec dans `animal_identity_cross_alias_care.test.js`.
- **Cause exacte :** le test attendait `identityConflict === false` pour un troisième animal sans conflit. Le moteur laisse légitimement cette propriété non définie lorsqu'il n'y a pas de conflit ; le test vérifiait une représentation interne plus stricte que le contrat fonctionnel. Le contrôle `result.fed === 1` prouve déjà que le troisième animal reste éligible aux soins.
- **Correction du test :** remplacer l'assertion stricte par `assert.notEqual(identityConflict, true)`, ce qui vérifie le contrat utile : le troisième animal n'est pas mis en quarantaine, sans exiger une propriété false artificiellement initialisée. Aucun changement moteur ni règle de jeu.
- **Fichier modifié :** `animal_identity_cross_alias_care.test.js`. Commit de correction : `356e0848c652d10a54b0a92f96261dbb8f958a0a`.
- **Validation :** le push déclenche le workflow complet existant `.github/workflows/full-suite.yml`. Le résultat final et le commit exact seront consignés après vérification des journaux ; aucun succès n'est revendiqué à ce stade.
- **Prochaine étape :** récupérer le résultat complet sur le nouveau commit ; si succès, poursuivre l'audit des collisions d'identité sur les chemins de retour et de sauvegarde.
- **Avancement métier :** pourcentage inchangé ; aucune tâche clôturée par cette correction d'assertion. Bloc 1 uniquement, Bloc 2 fermé. Aucun coût, facturation ou paramètre de paiement touché.

## V357 — migrer les anciennes identités animales vers l'identité canonique · 27 décembre 2026

- **État réel au démarrage :** dépôt public confirmé, branche publiée `develop/bloc1-v136`. Le suivi V355, le moteur et les contrats d'identité animale ont été relus. La livraison V356 sur le plafond de main-d'œuvre est présente dans l'historique GitHub ; le workflow complet #52080828260 est SUCCESS sur le commit `85094417be5d1d1ae441840ca9eb705fd1efca2d` (424 tests).
- **Anomalie corrigée :** lors du chargement d'une ancienne sauvegarde, `migrateLegacyMissionReservations` ne retrouvait un animal que par `id ?? animalId`. Si une sauvegarde contenait un nouvel `id` canonique et un ancien `animalId` différent, alors qu'une mission référençait l'ancien alias, la migration ne rétablissait pas le lien animal/mission.
- **Correction moteur :** la migration recherche désormais dans les deux identifiants stables, refuse les correspondances ambiguës (pas exactement un animal), restaure le lien de mission et remplace l'alias de la mission par l'identité canonique `id ?? animalId`. La réservation reste indisponible pour l'animal déjà en expédition.
- **Test ajouté :** `legacy_animal_mission_alias_migration.test.js` charge une sauvegarde legacy avec `id` et `animalId` distincts ; vérifie le rattachement à la mission, la désactivation de disponibilité et la normalisation de l'identifiant de mission.
- **Fichiers modifiés :** `engine.js` (commit [a51403f1](https://github.com/arnorafter/jeu-schtroumpfs/commit/a51403f178899867bac0656a82b6b88449cf8db8)) ; `legacy_animal_mission_alias_migration.test.js` (commit [8d5a2644](https://github.com/arnorafter/jeu-schtroumpfs/commit/8d5a2644d04865cf34bec854a865d999cb454f7e)).
- **Validation ciblée :** workflows identité animale #52089309555, provisions d'expédition #52089309570, identité mensuelle #52089309509, affectations/repos #52089309546 et recherche active #52089309493 : tous SUCCESS sur le commit moteur `a51403f178899867bac0656a82b6b88449cf8db8`.
- **Validation complète finale :** workflow #52089312925 SUCCESS sur le commit exact `8d5a2644d04865cf34bec854a865d999cb454f7e`. Le journal confirme le checkout de ce SHA, l'exécution du nouveau test (`ok 156`) et **424 tests réussis, 0 échec, 0 ignoré**. Le journal complet est conservé dans l'artefact [bloc1-full-test-log](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52089312925/artifacts/17968200981).
- **Cohérence :** aucun seuil économique, règle de capacité, coût animal ou comportement d'expédition n'a été changé. La migration ne répare que les liens legacy non ambigus. Le jeu reste sur le Bloc 1.
- **Prochaine étape :** auditer les sauvegardes contenant des alias croisés ou plusieurs animaux partageant un alias legacy, puis ajouter des tests de migration qui prouvent qu'aucune réservation ambiguë n'est attribuée arbitrairement.
- **Avancement métier :** pourcentage non modifié ; aucune ligne de tâches ni aucun dénominateur n'a été recalculé. Bloc 2 fermé. Aucun coût, facturation ou paramètre de paiement touché.

## V355 — unifier le plafond de travail dans les quatre parcours · 27 décembre 2026

- **État réel au démarrage :** branche publiée `develop/bloc1-v136` confirmée. Suivi V354 et moteur relus. La suite V354 est maintenant validée : workflow complet [#52075033194](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52075033194) : **418/418 réussis, 0 échec, 0 ignoré** ; régressions ciblées [#52075033282](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52075033282) : **249/249 réussis**.
- **Amélioration moteur :** ajout de `workforceLimit(population, fallbackCount)`, qui convertit et vérifie la population déclarée, renvoie zéro pour une valeur non numérique ou négative et applique une seule fois `floor(population × 60 %)`. Le même calcul est désormais utilisé par l'affectation manuelle (`assignPerson`), la production mensuelle (`monthly`), l'allocation IA (`allocateAI`) et la réservation d'expédition (`reserveMissionTeam`). Cela supprime les variantes de calcul et protège les quatre parcours contre une population déclarée non numérique.
- **Tests ajoutés :** `workforce_capacity_consistency.test.js` couvre les quatre parcours lorsque la population déclarée est invalide, le plafond exact de 6 sur 10 pour les affectations manuelles et la production mensuelle, le plafond de l'IA et le cumul des équipes déjà en expédition.
- **Fichiers modifiés :** `engine.js` (commits [1eb5a2d9](https://github.com/arnorafter/jeu-schtroumpfs/commit/1eb5a2d90a7c7e038f90b4fac181f51632485b62) et [11e83c03](https://github.com/arnorafter/jeu-schtroumpfs/commit/11e83c03f27b59b75fe27ad52f8a6749e09c9ca4)) ; `workforce_capacity_consistency.test.js` (création [209d6074](https://github.com/arnorafter/jeu-schtroumpfs/commit/209d6074e983099d313a4f2910ec3c4f7045e1c4), correction de l'assertion IA [ef1caa15](https://github.com/arnorafter/jeu-schtroumpfs/commit/ef1caa158069ba5fa943fd92ba69f003725b45a8)).
- **Contrôle runtime indépendant :** moteur exact récupéré depuis la branche et exécuté dans le runtime JavaScript ; **8/8 scénarios réussis** : population non numérique → zéro capacité pour IA, affectation, production et expédition ; population texte `"10"` → six affectations manuelles maximum, six travailleurs mensuels maximum, IA sous le plafond, six membres en mission bloquant le septième départ.
- **CI et correction :** le premier workflow complet [#52076841962](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52076841962) a détecté une assertion de test erronée : elle comptait aussi les habitants au repos dans le total des travailleurs IA. Le moteur n'était pas en cause. L'assertion a été corrigée pour exclure `rest`. Le workflow complet de confirmation [#52076906068](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52076906068) est terminé SUCCESS sur le commit corrigé exact `ef1caa158069ba5fa943fd92ba69f003725b45a8` ; le journal confirme le checkout de ce SHA et **422/422 tests réussis, 0 échec, 0 ignoré**. V355 est validée.
- **Contrôles ciblés du moteur :** les six workflows lancés sur le commit moteur `11e83c03f27b59b75fe27ad52f8a6749e09c9ca4` sont tous SUCCESS ; les journaux récupérés confirment notamment les suites `monthly-identity` (249/249) et `animal-mission-provisions` (succès). Ces validations ne remplacent pas la suite complète sur le commit final.
- **Prochaine étape :** récupérer le résultat et le journal de [#52076906068](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52076906068), corriger si nécessaire, puis auditer la cohérence entre population déclarée, fiches présentes et identités dupliquées dans les équipes d'expédition.
- **Avancement métier :** aucun pourcentage modifié avant validation complète. Bloc 1 uniquement ; Bloc 2 fermé. Aucun coût, facturation ni paramètre de paiement touché.

## V354 — réserver les expéditions sous le plafond strict de main-d'œuvre · 27 décembre 2026

- **État réel au démarrage :** branche publiée `develop/bloc1-v136` confirmée. Dernier suivi V353 relu ; le dépôt ne contient pas de fichier de continuité séparé dans les emplacements vérifiés. La priorité V353 était l'audit du plafond de 60 % lorsque des habitants sont en mission.
- **Anomalie reproduite par inspection du moteur :** `allocateAI`, `monthly` et `assignPerson` appliquent déjà `floor(population × 60 %)`, y compris une capacité nulle pour un seul habitant. En revanche, `reserveMissionTeam` utilisait `Math.max(1, floor(population × 60 %))` et un repli `Number(actor.pop) || people.length`. Ce minimum d'un poste permettait à une mission de réserver un travailleur dans un village dont le plafond validé est zéro.
- **Correction moteur :** la réservation de mission utilise désormais une capacité minimale de zéro et respecte explicitement `actor.pop = 0` au lieu de retomber sur le nombre de fiches. Aucun autre seuil ni coefficient n'a changé.
- **Test ajouté :** `workforce_single_resident_cap.test.js` vérifie qu'un village d'un seul habitant, même si celui-ci est disponible comme éclaireur, reçoit `mission_work_cap`, conserve `workCap = 0` et ne subit aucune mutation de réservation.
- **Fichiers modifiés :** `engine.js` (commit [b7072cc1](https://github.com/arnorafter/jeu-schtroumpfs/commit/b7072cc1451d837aff944333196fdbd736a0962a)) ; `workforce_single_resident_cap.test.js` (commit [df8aeec0](https://github.com/arnorafter/jeu-schtroumpfs/commit/df8aeec03b695edca70c38236c00da613ce9d389)).
- **Contrôle de cohérence :** relecture du chemin `reserveMissionTeam`, du plafond IA et de l'affectation manuelle. Le calcul du plafond est désormais aligné sur la règle déjà testée dans `workforce_single_resident_cap.test.js`. Les équipes de mission restent comptabilisées comme travailleurs actifs et ne peuvent pas être doublées dans la capacité restante.
- **Tests :** quatre assertions isolées exécutées avec Node.js 22 sur la formule exacte de capacité : population 1 → 0 poste ; population 0 → 0 poste ; population 10 → 6 postes ; une personne déjà en mission sur 10 → capacité totale inchangée de 6, donc 5 postes village restants. Résultat : **4/4 assertions isolées réussies**. Ce contrôle ne remplace pas la suite de tests du dépôt : les fichiers complets du dépôt ne sont pas présents dans l'environnement local, donc `node --test` sur le projet n'a pas été exécuté. Le commit final code/test `df8aeec03b695edca70c38236c00da613ce9d389` a été relu sur la branche ; aucun workflow Actions n'est associé à ce SHA via les événements push, pull_request ou workflow_dispatch, et aucun journal GitHub n'est disponible pour cette correction. V354 reste à valider par la suite complète avant clôture.
- **Prochaine étape :** obtenir et contrôler la suite complète sur le commit qui contient ces changements ; ensuite étendre les tests aux villages dont `actor.pop` diverge du nombre de fiches, aux réservations déjà en mission et aux conflits d'identité, sans modifier la règle de 60 %.
- **Avancement métier :** aucun pourcentage modifié avant validation. Bloc 1 uniquement ; Bloc 2 fermé. Aucun coût, facturation ni paramètre de paiement touché.

## V353 — validation complète du contrat compétence avant santé · 27 décembre 2026

- **État réel au démarrage :** branche de travail publiée `develop/bloc1-v136` confirmée. Dernier commit de l'historique récupéré par recherche GitHub : [39ba8cbd](https://github.com/arnorafter/jeu-schtroumpfs/commit/39ba8cbd61ccaf2750df72e91fc5ab49ed335ac9). Le fichier de suivi et le moteur ont été relus. Aucun fichier de continuité séparé n'est présent à la racine dans les emplacements vérifiés.
- **Validation V352 récupérée :** le workflow complet [#52062274509](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52062274509) est terminé avec SUCCESS. Le journal du job `full-node-test-suite` confirme le checkout exact du commit `e970c7d7df2938c9c6f44cdf521210393f697a87`, puis **417 tests réussis, 0 échec, 0 ignoré**.
- **Scénarios confirmés dans `ai_health_allocation.test.js` :** santé départage deux profils identiques hors besoin médical ; fatigue reste prioritaire ; en période de récupération médicale le départage santé ne bouleverse pas l'ordre établi ; la compétence générale reste prioritaire sur un léger avantage de santé.
- **Contrôle du moteur :** relecture de `allocateAI` dans `engine.js` confirme l'ordre fatigue, rôle, facteur de travail/compétence métier, compétence générale, puis santé uniquement si `medicalNeed` est faux. Le plafond collectif de 60 % et les priorités de production/soins restent inchangés.
- **Fichiers modifiés pendant cette exécution :** aucun fichier de code. Seul le présent journal de suivi est complété pour transformer le résultat différé de V352 en validation vérifiée.
- **Prochaine tâche Bloc 1 :** auditer les cas limites de capacité de travail quand une partie de la population est en mission, notamment la cohérence entre `actor.pop`, résidents présents et places déjà occupées par les équipes en expédition. Avant tout changement moteur, construire un test de référence et préserver le plafond collectif de 60 %.
- **Avancement métier :** aucun pourcentage modifié : cette exécution clôt la validation de V352, elle ne clôt pas une nouvelle tâche de conception. Bloc 1 uniquement ; Bloc 2 fermé. Aucun coût, facturation ni paramètre de paiement touché.

## V352 — préciser la priorité compétence avant santé · 27 décembre 2026

- **État réel au démarrage :** branche `develop/bloc1-v136` confirmée. Dernier relevé V351 et moteur consultés ; aucun fichier `CONTINUITE.md` à la racine ni `SUIVI/CONTINUITE.md` dans le dépôt. La branche ne présente qu'une seule branche de travail publiée correspondant à la demande.
- **Validation différée de V351 :** le workflow complet [#52056474358](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52056474358) est maintenant terminé avec SUCCESS sur le commit exact `ab13eac0d35eae04027280ab2aba37f239c0327a`. Le journal confirme le checkout de ce SHA et **416 tests réussis, 0 échec, 0 ignoré**. La correction du scénario de test V351 est donc validée.
- **Tâche V352 :** ajout d'un test de contrat dans `ai_health_allocation.test.js` : à fatigue et rôle identiques, une compétence générale nettement supérieure doit continuer à primer sur un petit avantage de santé. Cela documente explicitement l'ordre de tri du moteur : fatigue, adéquation du rôle, facteur de travail/compétence, compétence générale, puis santé comme dernier départage uniquement hors besoin médical.
- **Fichier modifié :** `ai_health_allocation.test.js` ; commit [e970c7d7](https://github.com/arnorafter/jeu-schtroumpfs/commit/e970c7d7df2938c9c6f44cdf521210393f697a87).
- **Contrôle de cohérence :** lecture du comparateur réel dans `allocateAI` ; le nouveau scénario utilise deux candidats au-dessus du seuil médical, même fatigue et même rôle, avec une différence de compétence. Aucun code moteur, seuil, coefficient, plafond de 60 % ou règle économique n'a été changé.
- **Tests V352 :** aucun workflow Actions n'est associé au commit `e970c7d7df2938c9c6f44cdf521210393f697a87` dans les recherches par événements push, pull_request et workflow_dispatch ; aucun journal de test n'est donc disponible pour ce nouveau test. Il n'est pas déclaré réussi. Les tests complets verts de V351 ne couvrent pas ce commit ajouté ensuite.
- **Prochaine étape obligatoire :** obtenir une exécution réelle du test ajouté sur le commit `e970c7d7df2938c9c6f44cdf521210393f697a87` (workflow GitHub existant si déclenché par les règles du dépôt, sinon exécution locale dans un environnement contenant le moteur et l'ensemble des tests), puis corriger tout échec et relancer la suite complète.
- **Avancement métier :** aucun pourcentage modifié. Bloc 1 uniquement ; Bloc 2 fermé. Aucun coût, facturation ni paramètre de paiement touché.

## V351 — isoler le départage santé hors situation médicale · 27 décembre 2026

- **État réel au démarrage :** branche publiée `develop/bloc1-v136` confirmée. Dernier commit métier antérieur : [39ba8cbd](https://github.com/arnorafter/jeu-schtroumpfs/commit/39ba8cbd61ccaf2750df72e91fc5ab49ed335ac9). Les décisions de continuité restent celles consignées dans ce suivi et les commentaires de `engine.js` ; aucun fichier de continuité séparé n'est présent à `SUIVI/CONTINUITE.md`.
- **Résultat de la vérification V350 :** suite complète [#52050704398](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52050704398) échouée : 415/416, un seul échec dans `ai_health_allocation.test.js`. Les autres contrôles V350 sont SUCCESS. Le journal du job confirme que le test « AI prefers the healthier resident when fatigue, role and skills are equal » attendait `gardener` mais obtenait `rest`.
- **Cause établie :** le test utilisait un résident à 75 de santé. Cette valeur déclenche correctement `medicalNeed` (santé inférieure à 90), donc la règle V350 neutralise le départage santé pour protéger les priorités de soin. L'attente du test ne correspondait pas au scénario « sans besoin médical » qu'il prétendait couvrir. Le moteur n'a pas été modifié.
- **Correction du test :** santé du candidat moins robuste portée de 75 à 95, tout en conservant l'autre candidat à 100. Les deux candidats sont ainsi au-dessus du seuil médical ; le test vérifie réellement le départage santé en l'absence de besoin médical. Le test séparé de V350 continue de vérifier que ce départage est neutralisé en période de soins.
- **Fichier modifié :** `ai_health_allocation.test.js` uniquement pour le code/test. Commit correctif [ab13eac0](https://github.com/arnorafter/jeu-schtroumpfs/commit/ab13eac0d35eae04027280ab2aba37f239c0327a).
- **Tests après correction :** workflow complet GitHub Actions [#52056474358](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52056474358) déclenché sur le commit exact `ab13eac0d35eae04027280ab2aba37f239c0327a`. Au moment de ce relevé, le job `full-node-test-suite` est encore en file d'attente ; aucun résultat final n'est revendiqué. Aucun test local n'a été exécuté dans cette session.
- **Prochaine étape obligatoire :** lire le résultat final et le journal du run #52056474358 ; si un test échoue, diagnostiquer et corriger avant toute nouvelle tâche.
- **Avancement métier :** aucun pourcentage modifié. Bloc 1 uniquement ; Bloc 2 fermé. Aucun coût, facturation ou paramètre de paiement touché.

## V350 — préserver la priorité des soins pendant la reprise médicale · 27 décembre 2026

- **État réel au démarrage :** branche publiée `develop/bloc1-v136` confirmée ; V349 était le dernier relevé. Le dépôt ne contient pas de `SUIVI/CONTINUITE.md` à cet emplacement ; décisions reprises du suivi et du moteur.
- **Régression confirmée :** les workflows lancés sur la première correction V349 (`4d20aa5e`) échouent encore sur deux simulations historiques de soins : réservation de soigneur 31 au lieu de 32 mois et exposition à la pénurie 68 au lieu de 69 mois-personnes. Les deux tests fautifs sont `healer_priority_counterfactual.test.js` et `healer_priority_famine_counterfactual.test.js`. Résultats visibles dans les journaux des runs #52044177140 (413/415, 2 échecs) et #52044176967 (247/249, 2 échecs).
- **Correction moteur :** dans `engine.js`, le départage par santé est désormais neutralisé pendant qu'un besoin médical est actif. En situation sans besoin médical, la santé peut départager des profils par ailleurs équivalents ; fatigue, rôle, affinité métier et compétence gardent leur ordre. Le plafond de 60 %, les seuils et coefficients de soins/production ne changent pas.
- **Test ajouté :** `ai_health_allocation.test.js` vérifie que, lorsqu'un village a un besoin médical, inverser les niveaux de santé de deux candidats autrement identiques ne modifie pas l'ordre d'affectation. Les deux tests historiques de soins restent la référence de non-régression.
- **Fichiers modifiés :** `engine.js`, `ai_health_allocation.test.js`, présent fichier de suivi.
- **Commits :** correction conditionnelle [62d97919](https://github.com/arnorafter/jeu-schtroumpfs/commit/62d97919cf084d0231f903f3994d19ce0a46ba2c) ; test ciblé [5145f626](https://github.com/arnorafter/jeu-schtroumpfs/commit/5145f626575d22c4b0a0f3d141779b5d7017c21e) ; commentaire de règle [6586a3cc](https://github.com/arnorafter/jeu-schtroumpfs/commit/6586a3ccb6fd085b37003017450585774f73d487) ; correction d'une parenthèse manquante détectée par les workflows [7d6a1195](https://github.com/arnorafter/jeu-schtroumpfs/commit/7d6a1195e6364a8c83e9d07274336ba6c1b72e70).
- **Validation :** le premier passage sur `6586a3cc` a révélé une parenthèse manquante dans le comparateur, causant des erreurs de syntaxe dans les suites ciblées ; cette erreur est corrigée dans `7d6a1195`. Les workflows finaux ont été déclenchés sur `7d6a1195`, qui inclut aussi le test ajouté : suite complète #52050704398, régressions affectations/repos #52050704389 et contrôles ciblés #52050704392, #52050704379, #52050704395, #52050704369. Au dernier relevé, ils sont encore en file d'attente/en cours ; aucune réussite finale n'est revendiquée.
- **Avancement métier :** aucun pourcentage modifié. Bloc 1 uniquement ; Bloc 2 fermé. Aucun coût, facturation ou paramètre de paiement touché.
- **Prochaine étape obligatoire :** récupérer le statut final et les journaux du run #52050645355 et des contrôles ciblés sur `6586a3cc`. Si une régression subsiste, la corriger puis relancer la suite complète avant de clore V350.
 
## V349 — départage des habitants par état de santé dans l'IA · 27 décembre 2026

- **État du dépôt au départ :** branche publiée `develop/bloc1-v136` confirmée. Dernier commit antérieur à cette tâche : [39ba8cbd](https://github.com/arnorafter/jeu-schtroumpfs/commit/39ba8cbd61ccaf2750df72e91fc5ab49ed335ac9). Le fichier de continuité `CONTINUITE.md` n'existe pas à la racine ; les décisions et priorités ont donc été reprises du relevé de suivi et des commentaires du moteur.
- **Tâche Bloc 1 :** améliorer le départage de l'IA lorsque deux habitants ont la même fatigue, le même rôle utile et des compétences comparables. L'habitant en meilleure santé est désormais préféré uniquement après les critères existants de fatigue, de rôle, d'affinité de métier et de compétence : la santé départage les profils autrement équivalents.
- **Règle conservée :** la fatigue reste prioritaire sur la santé ; le rôle recherché reste prioritaire avant le départage de santé ; les contrôles d'aptitude, de santé minimale, de blessure et le plafond collectif de 60 % restent inchangés. Aucun coefficient de production ni seuil n'a été modifié.
- **Fichiers modifiés :** `engine.js` (tri de la sélection IA) et nouveau `ai_health_allocation.test.js` (deux tests : préférence de meilleure santé à fatigue égale ; fatigue toujours prioritaire sur la santé).
- **Commits :** première version moteur [b65f555e](https://github.com/arnorafter/jeu-schtroumpfs/commit/b65f555eb29bf7fb15a9c0c9c2a172b9ba4e0448), tests [5c2ee11e](https://github.com/arnorafter/jeu-schtroumpfs/commit/5c2ee11ead1f957cabb5e3ac9a680710c674bc87), correction de priorité [4d20aa5e](https://github.com/arnorafter/jeu-schtroumpfs/commit/4d20aa5ed9d5fd86697e93d8ef3411559d6a1cd5).
- **Validation :** les workflows GitHub Actions ont été déclenchés sur le commit exact `5c2ee11ead1f957cabb5e3ac9a680710c674bc87`. Les contrôles `active-research` (#52044099835) et `animal-mission-provisions` (#52044099829) sont SUCCESS. Le premier passage `legacy-rest-regressions` (#52044099845) a échoué sur deux simulations historiques de guérison (résultats 31 au lieu de 32 et 68 au lieu de 69), alors que 247/249 tests passaient. Analyse : le départage santé était placé trop tôt et modifiait les choix de l'IA avant les affinités/compétences. Correction livrée dans `4d20aa5e` : la santé est maintenant le dernier critère, après fatigue, rôle, affinité métier et compétence. Les workflows de contrôle lancés sur le commit initial `5c2ee11e` ne valident donc pas la correction ; une nouvelle suite complète et les régressions doivent être confirmées sur `4d20aa5e` avant clôture.
- **Avancement métier :** aucun pourcentage modifié avant validation finale. Bloc 1 uniquement ; Bloc 2 fermé. Aucun coût, facturation ou paramètre de paiement touché.
- **Prochaine étape :** récupérer les statuts finaux et journaux de tous les workflows lancés sur `5c2ee11e`, corriger toute régression éventuelle et relancer les tests ; poursuivre ensuite l'audit de cohérence des affectations IA entre compétences, traits, fatigue et santé.
 

## V348 — résultat final des tests de production mensuelle · 27 décembre 2026

- **Code testé :** commit [7ae2bbb3](https://github.com/arnorafter/jeu-schtroumpfs/commit/7ae2bbb3882a48d470622a2b1778066f72c35ac2), fichier `person_skill_production_contract.test.js`.
- **Suite complète :** workflow [#52038040845](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52038040845), job `full-node-test-suite` — SUCCESS ; journal : checkout exact du commit `7ae2bbb3882a48d470622a2b1778066f72c35ac2`, **413 tests réussis, 0 échec, 0 ignoré**.
- **Régressions ciblées :** workflow [#52038040804](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52038040804), job `legacy-rest-regressions` — SUCCESS ; journal : **249 tests réussis, 0 échec, 0 ignoré**.
- **Résultat fonctionnel :** les tests confirment que les traits ont un effet sur la production réelle du mois ; les alias français/canoniques du même trait ne se cumulent pas ; la fatigue et la santé continuent de réduire la production après application des traits.
- **Fichiers modifiés pour cette tâche :** `person_skill_production_contract.test.js` ; suivi `SUIVI/AVANCEMENT_HORAIRE.md). Aucun changement moteur ni coefficient : cette livraison ferme le contrat de test d'intégration, pas un rééquilibrage.
- **Avancement métier :** aucun pourcentage modifié. Bloc 1 uniquement ; Bloc 2 fermé. Aucun coût, facturation ou paramètre de paiement modifié.
- **Prochaine tâche :** poursuivre l'audit des profils individuels et de leur affectation par l'IA : vérifier qu'elle privilégie bien les compétences et traits utiles au métier sans ignorer la fatigue, la santé ni le plafond collectif de travail.


## V348 — vérification des traits dans la production mensuelle réelle · 27 décembre 2026

- **Tâche Bloc 1 :** étendre le contrat de production des compétences pour vérifier que les traits de personnalité affectent bien la production mensuelle réelle, et pas uniquement l'indicateur de profil.
- **Tests ajoutés dans** `person_skill_production_contract.test.js` : comparaison production réelle d'un cueilleur neutre/curieux ; équivalence entre traits français et canonique en présence de doublons ; maintien de l'effet réducteur de la fatigue et de la santé après bonus de personnalité.
- **Code moteur :** aucun coefficient ni règle n'a été changé. Le chantier vérifie l'intégration déjà implémentée de `personWorkFactor` dans le calcul mensuel, sans rééquilibrage non validé.
- **Commit :** [7ae2bbb3](https://github.com/arnorafter/jeu-schtroumpfs/commit/7ae2bbb3882a48d470622a2b1778066f72c35ac2) — fichier modifié : `person_skill_production_contract.test.js`.
- **Tests :** Node.js local 22.16.0 est présent, mais le clone local a échoué car la résolution réseau vers github.com n'est pas disponible dans cet environnement. Les workflows GitHub existants ont été déclenchés automatiquement sur le commit exact : #52038040804 Bloc 1 — régressions affectations et repos: in_progress; #52038040845 Bloc 1 — full repository test suite: in_progress. Ils sont encore en cours au moment de ce relevé ; les journaux ne sont pas encore téléchargeables (BlobNotFound transitoire). Aucun succès n'est annoncé avant le statut final et la lecture des logs.
- **Avancement métier :** aucun pourcentage modifié. Bloc 1 uniquement ; Bloc 2 fermé. Aucun coût ni changement de facturation.
- **Prochaine étape :** récupérer les résultats et les journaux des deux workflows, corriger tout échec puis relancer ; ensuite poursuivre les tests d'intégration de la fatigue et des compétences sur la production réelle.


## V347 — test comportemental des affinités de personnalité · 27 décembre 2026

- **Travail réalisé :** renforcement du test du panneau des traits. Le test exécute réellement le formateur d'affinités extrait de l'interface, avec un moteur de test isolé, au lieu de vérifier uniquement la présence de quelques chaînes dans le HTML.
- **Cas vérifiés :** alias français accentué (« curieux »), effet positif sur plusieurs métiers, effet négatif (« maladroit »), trait général (« travailleur ») et trait inconnu ignoré. Les valeurs du moteur de jeu ne sont pas modifiées.
- **Fichier modifié :** `resident_trait_editor.test.js`.
- **Validation :** le premier essai a révélé une erreur d'échappement de fin de ligne dans le test ; correction dans [d51a13af](https://github.com/arnorafter/jeu-schtroumpfs/commit/d51a13af6c568fbcb31d40b3bc94b97a37962c0b). Workflow complet relancé sur ce commit exact : run [#52031031189](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52031031189), en attente d'exécution au dernier contrôle. Le run précédent [#52030988043](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52030988043) n'est pas considéré comme une validation réussie.
- **Périmètre et progression :** Bloc 1 uniquement. Aucun pourcentage métier modifié ; aucune règle économique ni valeur d'équilibrage retouchée. Bloc 2 fermé. Aucun coût ni changement de facturation.
- **Prochaine tâche :** vérifier et consolider la cohérence des effets de personnalité entre moteur, fiches habitants et calcul réel de production, puis couvrir les interactions avec des tests d'intégration.

## V346 — affinités des traits visibles sur les fiches habitants · 27 décembre 2026

- **Amélioration jouable :** la fiche de chaque habitant présente désormais les métiers associés à ses traits de personnalité. Les libellés français (y compris les accents) sont reliés aux effets déjà définis dans le moteur ; les métiers sont affichés avec leurs noms compréhensibles dans l'interface.
- **Précaution de conception :** l'indication porte explicitement la mention « prototype ». Elle explique les effets existants sans modifier leurs valeurs, les règles de travail, l'économie, les sauvegardes ni les coefficients.
- **Code :** interface [ee7b2b61](https://github.com/arnorafter/jeu-schtroumpfs/commit/ee7b2b61ef5158cbbdd994d50bb5a889c17fb69d), correction de normalisation des accents [fb4f24ec](https://github.com/arnorafter/jeu-schtroumpfs/commit/fb4f24ecd52e5403fa7c660a2ab900abfbaeab49).
- **Tests :** couverture ajoutée dans [e04f8c07](https://github.com/arnorafter/jeu-schtroumpfs/commit/e04f8c0791be4adfd8cc39c445a16d24d9f3b005). Le script JavaScript intégré compile ; le contrôle d'exécution vérifie les libellés « curieux », « travailleur » et « créatif » et leurs métiers associés. Suite complète GitHub Actions [#52024749884](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52024749884) : **409/409 réussis, 0 échec, 0 ignoré**, checkout du commit final `fb4f24ec`. Les validations ciblées [#52024749824](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52024749824), [#52024749800](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52024749800) et [#52024749790](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52024749790) sont également SUCCESS.
- **Historique à rapprocher :** le fichier de suivi présent sur la branche commençait encore par V337 au contrôle. Les livraisons V338 à V345 ne sont pas visibles dans ce fichier, même si les commits récents correspondants existent ; elles ne sont ni supprimées ni réécrites ici.
- **Avancement métier :** aucun pourcentage ni tâche du classeur n'est modifié par cette amélioration d'interface. Bloc 1 uniquement ; Bloc 2 reste fermé. Aucun coût, facturation ou dépense.

## V337 — sauvetages autonomes IA et sécurisation du retour · 26 décembre 2026

- **Autonomie des peuples IA :** trois tests couvrent le lancement d'un sauvetage pour un habitant détenu chez un autre peuple, l'utilisation du résolveur commun et le retour effectif de l'habitant avec conservation de sa santé et de sa fatigue.
- **Correction du retour :** les éclaireurs IA sont libérés dès leur arrivée, même si le village est momentanément complet et doit attendre avant d'accueillir le captif. Le délai de reprise évite également de relancer une expédition immédiatement après la mission.
- **Cohérence de la cible :** le moteur refuse désormais de résoudre une mission contre une autre faction détenant par hasard un prisonnier portant le même identifiant.
- **Tests complémentaires :** le scénario de logement saturé vérifie que les éclaireurs restent disponibles pendant l'attente.
- **Validation complète :** GitHub Actions [#51997013466](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51997013466) — **393/393 réussis, 0 échec, 0 ignoré** ; checkout du commit exact et Node.js 22.
- **Rapport :** [LIVRAISON_BLOC1_V337](../LIVRAISON_BLOC1_V337_2026-12-26.md).
- **Références de code :** correctif moteur [46648c87694ba09d305aff203c4e5c46098845e0](https://github.com/arnorafter/jeu-schtroumpfs/commit/46648c87694ba09d305aff203c4e5c46098845e0) ; tests IA [d83143bf91d163b8499ea5a5fc5f4ec17e374bd8](https://github.com/arnorafter/jeu-schtroumpfs/commit/d83143bf91d163b8499ea5a5fc5f4ec17e374bd8).
- **Avancement métier :** inchangé ; aucun pourcentage ou statut métier modifié. Les coefficients de réussite du prototype restent non validés et n'ont pas été retouchés.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 fermé. Aucune dépense ni activation de facturation.

## V335 — contrôle strict des facteurs du sauvetage · 26 décembre 2026 · 20 h 13 (Europe/Paris)

- **Correction moteur :** une préparation `null` ou non exploitable est désormais traitée comme une préparation vide au lieu de faire échouer le diagnostic.
- **Réservation animale :** un animal n'est retenu dans l'évaluation que si son identifiant correspond et que sa réservation pointe bien vers la mission de sauvetage. Une réservation appartenant à une autre mission est signalée comme facteur manquant.
- **Tests ajoutés :** quatre cas vérifient la préparation nulle, la réservation d'un autre sauvetage, l'absence de l'animal et la sécurité adverse inconnue.
- **Validation complète :** GitHub Actions [#51995245197](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51995245197), job `full-node-test-suite` — **374/374 réussis, 0 échec, 0 ignoré**. Le journal confirme le checkout du commit de tests et l'exécution complète avec Node.js 22.
- **Commits :** moteur [7932595260d40af0caf4f4588a3397939280dab3](https://github.com/arnorafter/jeu-schtroumpfs/commit/7932595260d40af0caf4f4588a3397939280dab3) ; tests [34a7867d0c59f944b41315c6b477829f1501f0fe](https://github.com/arnorafter/jeu-schtroumpfs/commit/34a7867d0c59f944b41315c6b477829f1501f0fe).
- **Limite :** aucune probabilité de réussite n'est calculée ; aucun coefficient non validé n'a été ajouté. Le résolveur final du sauvetage reste à raccorder après récupération des règles de conception.
- **Avancement métier :** inchangé ; aucun pourcentage ni tâche métier artificiellement clôturé. Bloc 1 uniquement ; Bloc 2 fermé. Aucune dépense ni activation de facturation.

## V329 — capture, libération et échange de prisonniers · 26 décembre 2026

- **Fonctionnalités rétablies dans le moteur :** capture sous relation très dégradée (seuil -20), blocage sous pacte de non-agression actif, coût de 2 rations, maximum de 3 détenus, protection des habitants en mission, des personnages uniques et des identités dupliquées.
- **Retour des habitants :** libération sans rançon ou contre transfert vérifié de ressources ; contrôle du logement ; échange réciproque atomique après vérification des deux capacités d'accueil.
- **Intégrité des personnages :** santé, fatigue, métier, compétences, traits et autres données sont conservés ; la sauvegarde/reprise conserve également le dossier de captivité.
- **Interface Relations :** actions pour tenter une capture, voir les détenus et rendre les habitants à leur communauté dans les deux sens.
- **Tests :** 11 scénarios moteur dans `prisoner_capture_release_exchange.test.js` et un contrôle de syntaxe/présence des actions dans `prisoner_capture_ui_contract.test.js`.
- **Validation complète :** [GitHub Actions #51985964730](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51985964730) — **351/351 PASS, 0 échec, 0 ignoré**. Checkout exact du commit testé `e57050ed347e59ca727ea58e490bbff88764338b`.
- **Rapport :** [LIVRAISON_BLOC1_V329](../LIVRAISON_BLOC1_V329_2026-12-26.md).
- **Suite encore nécessaire :** entretien mensuel, risque d'évasion, expéditions de sauvetage et incidents de patrouille, décisions, IA autonome, convalescence et journal. Cette tranche ne clôture pas à elle seule les tâches correspondantes.
- **Avancement métier :** inchangé : 438 tâches, 340 terminées, 18 en cours, 80 à faire ; **79,6803652968 %**. Aucune clôture métier artificielle.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 fermé. Aucun coût économique validé modifié hors coûts de capture déjà spécifiés dans le classeur. Aucune dépense ni activation de facturation.

---

## V327 — récupération des chantiers IA invalides · 26 décembre 2026

- **Défaut corrigé :** un identifiant de bâtiment IA inconnu pouvait laisser le chantier bloqué et empêcher toute nouvelle construction autonome.
- **Correction :** à l'étape d'avancement IA, le chantier inconnu est archivé dans `constructionIssues` puis libéré. Aucun remboursement ou coût supplémentaire. Les projets de maisons du joueur restent gérés par leur propre mécanisme et ne sont pas mis en quarantaine.
- **Tests ajoutés :** `ai_invalid_construction_recovery.test.js` — quatre tests couvrant la quarantaine, la libération des ouvriers, la reprise des constructions et la protection des projets du joueur.
- **Validation complète :** [GitHub Actions #51984774583](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51984774583) — **331/331 PASS, 0 échec, 0 ignoré**. Les quatre nouveaux tests apparaissent PASS dans le journal.
- **Rapport :** [LIVRAISON_BLOC1_V327](../LIVRAISON_BLOC1_V327_2026-12-26.md).
- **Avancement métier :** inchangé : 438 tâches, 340 terminées, 18 en cours, 80 à faire ; **79,6803652968 %**. Aucune clôture métier artificielle.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 fermé. Aucun coût, seuil ou coefficient économique validé modifié. Aucune dépense ni activation de facturation.

---

## V326 — validation CI confirmée · 26 décembre 2026

- Suite complète [GitHub Actions #51983947061](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51983947061), job `full-node-test-suite` : **326/326 PASS, 0 échec, 0 ignoré**. Le journal confirme le checkout exact du commit moteur `e86f78c0a8cd8b428441ffbfb8d5a3228badff94` et les deux nouveaux tests (13 et 14) réussis.
- Régressions affectations/repos [#51983947070](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51983947070) : SUCCESS.
- La correction V326 est donc validée techniquement sur le commit moteur. Les tâches métier du classeur ne sont pas recalculées ; pourcentage conservé sans hausse artificielle.
- Rapport : [LIVRAISON_BLOC1_V326](../LIVRAISON_BLOC1_V326_2026-12-26.md).

---

## V326 — construction de l'infirmerie réservée aux habitants présents · 26 décembre 2026

- **Correction :** `startAIConstruction` normalise les identités et ne déclenche plus la construction d'une infirmerie pour un habitant malade en expédition ou en conflit d'identité. Le diagnostic global de santé du village reste inchangé.
- **Tests ajoutés :** `ai_construction_medical_presence.test.js` — pas de construction/dépense pour un malade en mission ; construction maintenue pour un malade présent (7 bois, 3 fibres).
- **Commit moteur :** [e86f78c0a8cd8b428441ffbfb8d5a3228badff94](https://github.com/arnorafter/jeu-schtroumpfs/commit/e86f78c0a8cd8b428441ffbfb8d5a3228badff94).
- **CI :** aucun workflow associé au SHA moteur retourné au moment du contrôle. Validation en attente ; aucun succès n'est revendiqué et la tâche n'est pas clôturée.
- **Avancement métier :** inchangé, 438 tâches (340 terminées, 18 en cours, 80 à faire), 79,6803652968 %. Bloc 1 seulement ; Bloc 2 fermé.
- **Fichiers :** `engine.js`, `ai_construction_medical_presence.test.js`, rapport V326 et ce suivi.
- **Suite :** contrôler le workflow CI du SHA moteur exact, corriger si nécessaire, puis poursuivre les tests de construction et de réserves des trois factions.

---

## V324 — réserves alimentaires IA compatibles avec les animaux historiques · 26 décembre 2026 · 18 h 35 (Europe/Paris)

- **Défaut corrigé :** la planification alimentaire de l'IA ne lisait que `species`, alors que les soins mensuels et les provisions d'expédition acceptent aussi le champ historique `type`. Une ancienne cigogne était donc sous-estimée à 0,5 ration au lieu du coût d'espèce de 0,8, ce qui pouvait retarder la priorité de production alimentaire.
- **Correction :** `engine.js` calcule désormais la demande avec `a.species || a.type`. Aucun tarif, seuil ou coefficient validé n'a changé.
- **Tests ajoutés :** `ai_legacy_animal_food_reserve.test.js` vérifie le déclenchement de la priorité alimentaire pour une cigogne historique et l'équivalence des allocations entre identifiants modernes et historiques.
- **Validation sur le SHA exact 355eace958d0028c1c9e266f571e556cabc35b23 :** suite complète [#51982888092](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51982888092) — **323/323 PASS, 0 échec, 0 ignoré** ; les journaux confirment le checkout du SHA et les deux nouveaux tests. Régressions Bloc 1 [#51982888155](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51982888155), identité animale [#51982888176](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51982888176), identité mensuelle [#51982888129](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51982888129), recherche active [#51982888209](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51982888209) et provisions animales [#51982888138](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51982888138) : tous SUCCESS.
- **Fichiers modifiés :** `engine.js`, `ai_legacy_animal_food_reserve.test.js`, rapport `LIVRAISON_BLOC1_V324_2026-12-26.md`, présent relevé horaire.
- **Avancement métier :** inchangé : 438 tâches, 340 terminées, 18 en cours, 80 à faire ; **79,6803652968 %**, delta **+0,00 point**. Le classeur maître est présent mais son rapprochement reste à faire ; aucune tâche métier n'est clôturée par cette correction technique.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 fermé. Aucun test manuel iPhone/Safari ni déploiement Render revendiqué. Aucune dépense, activation de facturation ou modification des paramètres de paiement.
- **Prochaine action :** lire et rapprocher le classeur maître, puis vérifier l'économie des trois factions à partir des stocks réels de nouvelle partie, sans changer les règles validées.

---

## V309 — contrat de complétion de l'économie sur cinq ans · 26 décembre 2026 · 16 h 27 (Europe/Paris)

- **Constat de départ :** le test de simulation économique sur cinq ans calculait bien les démarrages et achèvements de constructions pour les trois factions, mais ne faisait échouer le test que si aucun chantier ne démarrait. Une régression qui laisserait tous les chantiers bloqués après leur lancement pouvait donc passer.
- **Correction de test :** ajout de deux assertions par faction : au moins un chantier doit être effectivement achevé sur les cinq ans ; le nombre d'achèvements ne peut pas dépasser celui des démarrages.
- **Résultat observé sur le commit testé :** bleu, noir et filles ont chacun démarré 2 constructions et en ont achevé 2. Dépenses cumulées d'entretien par faction : 113,88 bois et 15,52 fibres ; production cumulée de nourriture, bois et fibres positive pour chaque faction.
- **Validation :** commit de test [04670266](https://github.com/arnorafter/jeu-schtroumpfs/commit/046702660adc9fe064c462211003ba595829ba78). Suite complète GitHub Actions [#51968008980](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51968008980) — **318/318 PASS, 0 échec**, Node.js 22 ; le journal confirme l'exécution du test renforcé et les métriques ci-dessus.
- **Fichier modifié :** `three_faction_five_year_economy_save_reload.test.js`. Cette livraison renforce le contrat de non-régression sans changer les règles économiques du jeu.
- **Avancement métier :** inchangé : 438 tâches, 340 terminées, 18 en cours, 80 à faire ; **79,6803652968 %**, delta **+0,00 point**. Le classeur `maj69_2` est présent dans l'arborescence GitHub mais n'a pas été exploité ici pour recalculer le registre détaillé ; aucune tâche métier n'est clôturée par cette amélioration de test.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 fermé. Aucun changement de coût, seuil, coefficient ou paramètre de facturation ; aucune dépense.
- **Prochaine action :** confronter les stocks initiaux de ce scénario aux valeurs réellement créées par une nouvelle partie dans l'interface publiée, puis étendre la simulation multi-annuelle avec reprise d'un projet commun mis en pause par les réserves, sans changer l'ordre de priorité validé.

---

## V308 — protection des projets partagés contre les sauvegardes altérées · 26 décembre 2026 · 14 h 27 (Europe/Paris)

- **Défaut corrigé :** un projet partagé issu d'une ancienne sauvegarde ou d'un état altéré pouvait porter un type absent du registre. À son achèvement, le moteur tentait de lire sa définition inexistante après le prélèvement des ressources, ce qui pouvait interrompre le traitement du mois.
- **Corrections :** `advanceSharedProjects` place un type inconnu en pause avec `pauseReason='invalid_project_type'` avant tout débit ou effet secondaire ; les entrées nulles/non-objets du registre sont ignorées sans interrompre les projets valides qui suivent. Les types valides conservent leur chemin d'exécution inchangé.
- **Tests ajoutés :** `ten_year_diplomacy_world_simulation.test.js` vérifie le type inconnu proche de l'achèvement (quarantaine, aucun débit/bonus/infrastructure) et une entrée nulle avant un projet valide (le projet valide avance normalement).
- **Fichiers modifiés :** `engine.js`, `ten_year_diplomacy_world_simulation.test.js`.
- **Commits :** quarantaine type inconnu [9ed5b6c0](https://github.com/arnorafter/jeu-schtroumpfs/commit/9ed5b6c0592eb7b31f56f7cc1145997f67cb143b) ; test associé [52829c10](https://github.com/arnorafter/jeu-schtroumpfs/commit/52829c10d2082271ef4c6e8ad761c906df4f14fc) ; test des entrées nulles [8aca2c49](https://github.com/arnorafter/jeu-schtroumpfs/commit/8aca2c4964a8bb772dcfb4762aad84b5123075a1) ; garde des entrées nulles [b072c2f1](https://github.com/arnorafter/jeu-schtroumpfs/commit/b072c2f18e3c6ad72cbf4000fc6082c389efaeeb).
- **Tests vérifiés sur le commit final b072c2f1 :** [suite complète #51954585203](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51954585203) — **318/318 PASS, 0 échec** ; [régressions Bloc 1 #51954585268](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51954585268) — **SUCCESS** ; validation recherche active #51954585250, identité animale #51954585213, identité mensuelle #51954585249 et provisions d'expédition #51954585205 — toutes **SUCCESS**. Le log confirme le checkout du SHA b072c2f1.
- **Avancement métier :** base enregistrée inchangée : 438 tâches, 340 terminées, 18 en cours, 80 à faire ; **79,6803652968 %**. Delta **+0,00 point** : correction de robustesse et contrat de non-régression, sans clôture d'une tâche du classeur métier. Classeur source `maj69_2` non récupéré dans ce cycle.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 fermé. Aucun coût, coefficient ou seuil validé modifié. Aucune dépense ni activation de facturation. Aucun test manuel iPhone/Safari revendiqué.
- **Prochaine action :** faire tourner les stocks de départ réels des trois villages sur plusieurs années avec la production, la consommation, l'entretien et les événements normaux, puis vérifier les seuils de pénurie et la reprise économique sans modifier les règles validées.

---

## V307 — dix ans de projets simultanés et sauvegardes annuelles · 26 décembre 2026 · 09 h 40 (Europe/Paris)

- **Travail livré :** simulation de 120 mois avec les trois projets bilatéraux actifs en parallèle (bleue–noire, bleue–filles, noire–filles), et sauvegarde/rechargement à chacun des dix changements d'année.
- **Progression :** les trois projets avancent d'une étape par mois et atteignent chacun 120/120 au mois 120. Chaque village finance deux contributions mensuelles ; avec 500 bois et 500 fibres au départ, les stocks finaux sont de 260 bois et 260 fibres par village. Les réserves de 12 bois et 8 fibres restent protégées.
- **Persistance :** à chacun des dix checkpoints, les trois progressions, leur statut, le dernier mois de contribution et les stocks sont restaurés à l'identique. Au dixième anniversaire, trois infrastructures distinctes sont créées, une par partenariat.
- **Bonus uniques :** chaque village reçoit deux bonus de relation (+5 par partenariat) et deux bonus de moral (+2 par partenariat), soit relation 45 et moral 74 dans ce scénario. L'historique enregistre exactement deux achèvements par village.
- **Après achèvement :** douze mois supplémentaires ne déclenchent aucun débit, progression, bonus ni infrastructure supplémentaire ; l'audit d'intégrité reste vide.
- **Commit test :** [7b691995](https://github.com/arnorafter/jeu-schtroumpfs/commit/7b69199504698d0edd7b7271723dd01a2063a8fd).
- **CI complète :** [run #51929424874](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51929424874) — **300/300 PASS, 0 échec**.
- **Régressions ciblées :** [run #51929424813](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51929424813) — **241/241 PASS, 0 échec**.
- **Render :** code V307 confirmé **LIVE**, déploiement `dep-dcnomhfb9u1s73e5kdp0`, SHA exact `7b69199504698d0edd7b7271723dd01a2063a8fd`.
- **Avancement métier :** base antérieure enregistrée : 438 tâches, 340 terminées, 18 en cours, 80 à faire ; **79,6803652968 %**. Delta **+0,00 point** : validation technique multi-annuelle, aucune tâche métier du classeur clôturée. Le classeur `maj69_2` n'a pas été récupéré pour un nouveau recalcul.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 fermé. Aucun coefficient, coût ou seuil de réserve validé modifié. Aucune dépense. Aucun test manuel iPhone/Safari revendiqué.
- **Prochaine action :** faire évoluer les stocks selon la production et les dépenses réelles des villages sur plusieurs années, plutôt que des stocks de test élevés, puis vérifier la reprise des projets suspendus pour réserves insuffisantes après retour à un niveau finançable.

---

## V306 — arbitrage des projets simultanés sous contrainte de réserves · 26 décembre 2026 · 09 h 38 (Europe/Paris)

- **Travail livré :** test exhaustif des six permutations de l'ordre des trois projets bilatéraux (bleue–noire, bleue–filles, noire–filles), avec stocks initiaux de 13 bois et 9 fibres par village.
- **Résultat vérifié :** chaque village ne peut financer qu'une seule contribution en plus de ses réserves protégées (12 bois / 8 fibres). Le premier projet éligible dans le tableau reçoit donc la contribution de ses deux participants ; les deux autres conservent leur état actif avec `pauseReason='reserve'` et restent reprenables. Aucun stock ne descend sous les réserves, aucune infrastructure n'est créée avant achèvement.
- **Mesure de priorité :** les six permutations produisent les trois projets possibles comme premier projet avancé ; chacun reçoit la priorité dans deux ordres sur six. L'ordre du registre est donc bien le départage actuel en cas de ressources insuffisantes.
- **Décision de périmètre :** aucun changement de règle ni de moteur d'arbitrage dans cette livraison. Un roulement de priorité modifierait la règle de jeu et doit être validé avant implémentation ; le comportement actuel est désormais explicite, reproductible et couvert par test.
- **Commit de référence :** [9c096f94](https://github.com/arnorafter/jeu-schtroumpfs/commit/9c096f949a3fe7270396ee27cbd2e9cad865948a).
- **CI complète :** [run #51929220417](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51929220417) — **299/299 PASS, 0 échec**.
- **Régressions ciblées :** [run #51929220403](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51929220403) — **240/240 PASS, 0 échec**.
- **Render :** code V306 confirmé **LIVE**, déploiement `dep-dcnolj3bc2fs73fgjcr0`, SHA exact `9c096f949a3fe7270396ee27cbd2e9cad865948a`.
- **Avancement métier :** base antérieure enregistrée : 438 tâches, 340 terminées, 18 en cours, 80 à faire ; **79,6803652968 %**. Delta **+0,00 point** : livraison de validation technique, aucune tâche métier du classeur clôturée. Le classeur `maj69_2` n'a pas été récupéré pour un nouveau recalcul.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 fermé. Aucun coefficient, coût ou seuil de réserve validé modifié. Aucune dépense. Aucun test manuel iPhone/Safari revendiqué.
- **Prochaine action :** poursuivre les tests de robustesse des sauvegardes multi-annuelles et de reprise des projets à réserve insuffisante ; préparer une comparaison simulée entre priorité actuelle et rotation équitable, sans activer cette dernière avant validation explicite.

---

## V305 — trois projets bilatéraux simultanés et réserves cumulées · 26 décembre 2026 · 09 h 13 (Europe/Paris)

- **Travail livré :** contrat d'intégration pour les trois projets simultanés bleue–noire, bleue–filles et noire–filles, achevés dans le même mois.
- **Ressources cumulées :** chaque village contribue à deux projets. Avec 14 bois et 10 fibres au départ, les deux contributions sont débitées exactement une fois et chaque village conserve les réserves protégées de 12 bois et 8 fibres.
- **Effets de fin :** chaque projet crée une infrastructure unique ; chaque village reçoit exactement deux bonus de relation (+5 par projet) et deux bonus de moral (+2 par projet), correspondant aux deux partenariats auxquels il participe.
- **Persistance :** les trois projets achevés et leurs trois infrastructures passent ensemble par sauvegarde/rechargement ; le mois suivant ne déclenche aucun débit, bonus ou changement du registre.
- **Commit test :** [93428c30](https://github.com/arnorafter/jeu-schtroumpfs/commit/93428c30a300a9ce076302ac8822c768f785de90).
- **CI complète :** [run #51926543136](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51926543136) — **298/298 PASS, 0 échec**.
- **Régressions ciblées :** [run #51926543121](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51926543121) — **SUCCESS**.
- **Render :** code V305 confirmé **LIVE**, déploiement `dep-dcno9veu5ums73fcrmng`, SHA exact `93428c30a300a9ce076302ac8822c768f785de90`.
- **Avancement métier :** base antérieure enregistrée : 438 tâches, 340 terminées, 18 en cours, 80 à faire ; **79,6803652968 %**. Delta **+0,00 point** : aucun statut de tâche du classeur n'est clôturé par ce contrat de robustesse. Le classeur `maj69_2` n'a pas été récupéré pour un nouveau recalcul.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 fermé. Aucune règle économique ni aucun coefficient validé modifié. Aucune dépense. Aucun test manuel iPhone/Safari revendiqué.
- **Prochaine action :** faire varier les niveaux de stocks et les ordres de projets sur plusieurs graines, afin de mesurer si l'ordre de traitement crée une priorité involontaire entre partenariats ; ne modifier aucune priorité métier sans règle explicitement validée.

---

## V304 — portée factionnelle des infrastructures partagées · 26 décembre 2026 · 09 h 11 (Europe/Paris)

- **Travail livré :** test d'intégration de `applySharedInfrastructure` pour vérifier l'effet réel d'une infrastructure achevée sur les trajets.
- **Cas vérifiés :** un sentier commun entre bleus et noirs réduit les deux sens du trajet prairie–forêt profonde de 4,00 à 3,52 pour les deux partenaires ; le village des filles et une faction extérieure ne reçoivent aucun bonus.
- **Non-régression :** le graphe de routes de base reste inchangé après application des infrastructures. Le bonus est calculé sur une copie et ne modifie pas les trajets communs par effet de bord.
- **Commit test :** [6e20c6da](https://github.com/arnorafter/jeu-schtroumpfs/commit/6e20c6da89094c0d31a4b7892fd7f84436a62e64).
- **CI complète :** [run #51926355778](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51926355778) — **297/297 PASS, 0 échec**.
- **Régressions ciblées :** [run #51926355781](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51926355781) — **SUCCESS**.
- **Render :** commit V304 confirmé **LIVE**, déploiement `dep-dcno96bep20s73fivtlg`, SHA exact `6e20c6da89094c0d31a4b7892fd7f84436a62e64`.
- **Avancement métier :** base antérieure enregistrée : 438 tâches, 340 terminées, 18 en cours, 80 à faire ; **79,6803652968 %**. Delta **+0,00 point** : ce contrat valide une interaction déjà prévue, sans clôturer de tâche du classeur. Le classeur source `maj69_2` n'a pas été récupéré pour recalcul.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 fermé. Aucune règle économique, aucun coefficient et aucun coût modifiés. Aucun test manuel iPhone/Safari revendiqué.
- **Prochaine action :** vérifier l'addition des contributions lorsque plusieurs projets simultanés sollicitent un même village, préserver les réserves cumulées, puis tester le registre d'infrastructures sur plusieurs sauvegardes annuelles.

---

## V303 — verrouillage terminal des projets communs · 26 décembre 2026 · 09 h 10 (Europe/Paris)

- **Défaut reproduit et corrigé :** un projet au statut `completed` n'était pas exclu de la boucle mensuelle ; il pouvait donc recevoir de nouveaux débits, refaire progresser son compteur, recréer une infrastructure et redistribuer les bonus de relation/moral. Le moteur ignore désormais définitivement les projets achevés.
- **Scénario de bout en bout :** projet presque achevé, partenaire absent, suspension, sauvegarde/rechargement, retour du partenaire, achèvement, deuxième sauvegarde/rechargement puis contrôle du mois suivant.
- **Résultats vérifiés :** un seul débit final, une seule infrastructure, un seul bonus de relation (+5) et de moral (+2) par participant, un seul événement d'achèvement dans chaque historique ; aucun changement de stock, bonus, historique ou infrastructure au mois suivant.
- **Intégrité :** l'audit accepte le projet achevé avec son infrastructure ; il rejette une seconde infrastructure logique pour le même type et la même paire de factions.
- **Commits :** test initial [d3b4ffad](https://github.com/arnorafter/jeu-schtroumpfs/commit/d3b4ffad599b122e0ae4075844783711bb383cc0), correctif moteur [c726ad4d](https://github.com/arnorafter/jeu-schtroumpfs/commit/c726ad4de25431af9124c2d080c0b25b29369277), test final [97127dfa](https://github.com/arnorafter/jeu-schtrtroumpfs/commit/97127dfaeddbe503fe6f6d426f5c21809f6973d6).
- **CI complète :** [run #51926166338](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51926166338) — **296/296 PASS, 0 échec**.
- **Régressions ciblées :** [run #51926166276](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51926166276) — **SUCCESS**.
- **Render :** code V303 confirmé **LIVE**, déploiement `dep-dcno8cnt1lnc73ap1kig`, commit exact `97127dfaeddbe503fe6f6d426f5c21809f6973d6`.
- **Avancement métier :** base antérieure enregistrée dans V302 : 438 tâches, 340 terminées, 18 en cours, 80 à faire ; **79,6803652968 %**. Delta de cette livraison **+0,00 point** : aucun statut de tâche métier n'a été clôturé et le classeur source `maj69_2` n'a pas été récupéré pour un nouveau recalcul.
- **Réconciliation des consignes :** le fichier `SUIVI/AVANCEMENT_HORAIRE.md` sur `main` est ancien (dernier relevé V152 du 20/12/2026, base V86 à 79,46 %). Les fichiers `SUIVI/CONTINUITE_INTER_DISCUSSIONS.md` et `SUIVI/TABLEAU_MAITRE_COURSE_54_67.md` demandés sur `main` ne sont pas présents sous ces chemins (404). Ils ne sont donc pas remplacés par des suppositions ; la branche publiée `develop/bloc1-v136` et ses preuves techniques restent le périmètre d'exécution de ce cycle. La base V302 79,6804 % est conservée comme dernier chiffre enregistré, pas recalculée.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 fermé. Aucune règle économique ni aucun coefficient validé modifié. Aucune dépense ni activation de facturation. Aucun test manuel iPhone/Safari revendiqué.
- **Prochaine action :** étendre le scénario à plusieurs projets simultanés partageant un village, contrôler les réserves cumulées par participant et l'absence de doublons d'infrastructure à travers plusieurs sauvegardes annuelles. Puis vérifier que l'infrastructure terminée influe sur le graphe de déplacement uniquement pour ses factions partenaires, sans modifier les coûts validés.

---

## V302 — pénurie réelle et absence longue avec checkpoints annuels · 26 décembre 2026 · 09 h 06 (Europe/Paris)

- **Travail livré :** extension de `ten_year_diplomacy_world_simulation.test.js` pour couvrir une pénurie réelle (bois et fibres à zéro) et l'absence d'un partenaire pendant plus d'un an, avec deux sauvegardes/rechargements intermédiaires.
- **Pénurie réelle :** le projet reste à sa progression initiale, aucun stock ne devient négatif et aucun matériau n'est prélevé ; après restauration des stocks au-dessus des réserves protégées, le projet reprend avec un débit unique.
- **Absence longue :** le projet reste suspendu et ne progresse pas pendant 13 mois d'absence. Après le retour du partenaire, il avance d'une seule étape au mois courant : aucun rattrapage rétroactif des mois manqués. Un second appel le même mois ne débite rien.
- **Correction du test :** le premier passage a montré que `paused[]` signale la transition vers la suspension, pas chaque mois où le projet reste suspendu. Le test vérifie désormais la transition une seule fois puis l'état persistant ; aucune modification du moteur n'a été nécessaire.
- **Commit code validé :** [4cf68177](https://github.com/arnorafter/jeu-schtroumpfs/commit/4cf681770a24312ece7820905cc4e2257980be60). Le commit initial [64e51402](https://github.com/arnorafter/jeu-schtroumpfs/commit/64e514025adc65c9540330c6f696d83a315d0f78) a exposé l'attente incorrecte et est conservé dans l'historique CI.
- **Validation complète :** [run #51925809243](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51925809243) — **295/295 PASS, 0 échec**. Le nouveau contrat est le sous-test 277. Régressions ciblées [run #51925809313](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51925809313) — **SUCCESS**.
- **Render :** code V302 [4cf68177](https://github.com/arnorafter/jeu-schtroumpfs/commit/4cf681770a24312ece7820905cc4e2257980be60) confirmé **LIVE**, déploiement `dep-dcno6r7b9u1s73e5534g`.
- **Avancement officiel :** classeur `maj69_2` inchangé : 438 tâches, 340 terminées, 18 en cours, 80 à faire ; **79,6803652968 %** (affichage 79,6804 %). Delta officiel **+0,00 point** : aucun statut de tâche métier n'a été clôturé par ce contrat de robustesse.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 fermé. Aucune règle économique ni aucun coefficient validé modifié. Aucun coût ni activation de facturation. Aucun test manuel iPhone/Safari revendiqué.
- **Prochaine action :** faire varier les stocks et les durées d'absence sur plusieurs graines, et vérifier les transitions lorsque le projet est achevé pendant que l'un des participants est absent ; maintenir l'idempotence mensuelle et l'intégrité du registre d'infrastructures. Ne pas annoncer de clôture métier avant preuve du classeur.

---

## V301 — reprise sûre des projets communs suspendus · 26 décembre 2026 · 09 h 04 (Europe/Paris)

- **Travail livré :** ajout d'un contrat dans `ten_year_diplomacy_world_simulation.test.js` couvrant trois causes de suspension et de reprise des projets partagés.
- **Ressources / réserves :** un projet qui ne peut pas préserver les réserves de bois et de fibres ne prélève rien ; après sauvegarde/rechargement et reconstitution des stocks des deux partenaires, il reprend au mois suivant avec un seul débit conforme.
- **Partenaire absent :** le projet passe en `paused / participant_missing`, traverse une sauvegarde/relecture, puis reprend lorsque le village partenaire revient.
- **Identité ambiguë :** deux villages portant la même faction ne conduisent jamais à choisir arbitrairement un partenaire ; le projet est suspendu en `participant_ambiguous` puis reprend lorsque l'identité redevient unique.
- **Commit code :** [da817ea0](https://github.com/arnorafter/jeu-schtroumpfs/commit/da817ea080c3df65a0d4f6e5ee261d804a289d7f).
- **Validation complète :** [run #51925543557](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51925543557) — **294/294 PASS, 0 échec**. Le nouveau contrat est le sous-test 276 et passe. Régressions ciblées [run #51925543578](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51925543578) — **SUCCESS**.
- **Render :** commit code V301 [da817ea0](https://github.com/arnorafter/jeu-schtroumpfs/commit/da817ea080c3df65a0d4f6e5ee261d804a289d7f) déjà confirmé **LIVE**, déploiement `dep-dcno5mom7kps738guteg`.
- **Avancement officiel :** classeur `maj69_2` inchangé : 438 tâches, 340 terminées, 18 en cours, 80 à faire ; **79,6803652968 %** (affichage 79,6804 %). Delta officiel **+0,00 point** : aucun statut de tâche métier n'a été clôturé par ce contrat de robustesse.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 fermé. Aucune règle économique ni aucun coefficient validé modifié. Aucun coût ni activation de facturation. Aucun test manuel iPhone/Safari revendiqué.
- **Prochaine action :** compléter les tests de résistance des projets partagés avec un vrai manque de stock (zéro ressource disponible), un partenaire qui revient après plusieurs mois, et une reprise après plusieurs checkpoints annuels ; vérifier les réserves et l'absence de double prélèvement. Ne pas annoncer de clôture métier avant preuve du classeur.

---

## V300 — projets communs persistants sur 12 mondes déterministes · 26 décembre 2026 · 09 h 01 (Europe/Paris)

- **Travail livré :** extension de `ten_year_diplomacy_world_simulation.test.js` avec 12 graines déterministes et les trois projets bilatéraux (bleue–noire, bleue–filles, noire–filles) présents simultanément dans le monde partagé.
- **Scénario :** chaque projet est en cours au moment de la sauvegarde. Après rechargement, les trois projets doivent progresser exactement une fois, avec la même progression, les mêmes réserves de bois/fibres, les mêmes historiques de relation et le même registre d'infrastructures que dans l'exécution continue.
- **Contrôles supplémentaires :** aucune infrastructure n'est déclarée terminée prématurément ; un second appel au même mois est idempotent et ne débite pas une deuxième fois les ressources. Les 12 graines passent.
- **Commit :** [dd72e4a9](https://github.com/arnorafter/jeu-schtroumpfs/commit/dd72e4a9a0c65993050e0ab47f26a7cb55e2ebaf).
- **Validation :** suite complète [run #51925138076](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51925138076) : **293/293 PASS, 0 échec**. Régressions ciblées Bloc 1 [run #51925138052](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51925138052) : **SUCCESS**.
- **Render :** commit V300 [dd72e4a9](https://github.com/arnorafter/jeu-schtroumpfs/commit/dd72e4a9a0c65993050e0ab47f26a7cb55e2ebaf) confirmé **LIVE**, déploiement `dep-dcno42om7kps738gtbt0`.
- **Avancement officiel :** classeur `maj69_2` inchangé : 438 tâches, 340 terminées, 18 en cours, 80 à faire ; **79,6803652968 %** (affichage 79,6804 %). Delta officiel **+0,00 point** : aucun statut de tâche métier n'a été clôturé par ce test technique.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 fermé. Aucune règle économique ni aucun coefficient validé modifié. Aucun coût ni activation de facturation. Aucun test manuel iPhone/Safari revendiqué.
- **Prochaine action :** poursuivre les simulations multi-annuelles avec projets en pause par manque de réserves, absence temporaire d'un partenaire ou doublon de faction ; vérifier la reprise exactement une fois après sauvegarde/rechargement et le maintien des réserves de sécurité. Ne pas annoncer de clôture métier avant preuve du classeur.

---

## V299 — continuité exacte des trois factions après sauvegarde/rechargement · 26 décembre 2026 · 09 h 00 (Europe/Paris)

- **Travail livré :** extension de `ten_year_diplomacy_world_simulation.test.js` avec un test de référence qui construit un monde partagé à trois factions, ouvre les contacts, crée un historique diplomatique, des traités actifs, un projet commun et une infrastructure, puis effectue une sauvegarde et un rechargement.
- **Contrat vérifié :** égalité exacte du monde partagé (découvertes, observations, contacts, historique, traités, projets et infrastructures), conservation des deux villages IA et des habitants du village joueur ; comparaison du prochain tour diplomatique après rechargement avec une simulation continue utilisant la même graine aléatoire.
- **Correction du test :** le premier passage CI a révélé que le parseur applique normalement les migrations additives V16 (état des bâtiments à 100 %) et du registre de recherche vide. Le test a été corrigé pour intégrer ces migrations attendues dans son état de référence ; aucun changement du moteur ni des règles de jeu.
- **Commit final validé :** [e058803f](https://github.com/arnorafter/jeu-schtroumpfs/commit/e058803f5c02fed8527eb8be292f824cbf5e37d1). Le commit initial [54014c69](https://github.com/arnorafter/jeu-schtroumpfs/commit/54014c699378c67a0147e76027bdfc8f41aff9f4) a été remplacé par la correction de test ; son échec initial est conservé comme preuve de détection, non masqué.
- **Validation finale :** suite complète du dépôt [run #51924992400](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51924992400) : **292/292 PASS, 0 échec**. Régressions ciblées Bloc 1 [run #51924992388](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51924992388) : **SUCCESS**.
- **Render :** commit final V299 [e058803f](https://github.com/arnorafter/jeu-schtroumpfs/commit/e058803f5c02fed8527eb8be292f824cbf5e37d1) confirmé **LIVE**, déploiement `dep-dcno3c942hec73cdur4g`.
- **Avancement officiel :** classeur `maj69_2` inchangé : 438 tâches, 340 terminées, 18 en cours, 80 à faire ; **79,6803652968 %** (affichage 79,6804 %). Delta officiel **+0,00 point** : aucun statut de tâche métier n'a été clôturé par ce test technique.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 fermé. Aucune règle économique ni aucun coefficient validé modifié. Aucun coût ni activation de facturation. Aucun test manuel iPhone/Safari revendiqué.
- **État de référence du dépôt :** la branche de travail publiée reste `develop/bloc1-v136` (source de `engine.js` et des tests). La branche par défaut `main` est en retard (tableau V152 du 20/12/2026) et ne contient pas les fichiers de continuité `SUIVI/CONTINUITE_INTER_DISCUSSIONS.md` et `SUIVI/TABLEAU_MAITRE_COURSE_54_67.md` ; aucune fusion vers `main` n'est effectuée implicitement.
- **Prochaine action :** poursuivre les simulations comparatives sur plusieurs graines pour vérifier que les sauvegardes annuelles conservent aussi les projets communs en cours, leur progression et les réserves de ressources des deux partenaires. Ne pas annoncer de clôture métier avant preuve du classeur.

---

## V298 — simulation décennale avec sauvegardes annuelles · 26 décembre 2026 · 09 h 40 (Europe/Paris)

- **Travail livré dans le dépôt :** ajout d'un scénario d'intégration dans `ten_year_diplomacy_world_simulation.test.js` qui exécute 10 années de vie des trois factions (économie mensuelle, météo, missions animales, diplomatie autonome), avec une sauvegarde et un rechargement du monde partagé à chaque fin d'année.
- **Contrôles du nouveau scénario :** conservation des trois factions après chaque rechargement ; intégrité de la main-d'œuvre ; stocks non négatifs ; bornes de santé/fatigue ; relations et traités cohérents ; contacts bilatéraux des trois paires ; poursuite d'actions diplomatiques après les dix rechargements.
- **Commit du test :** [54dfffb1](https://github.com/arnorafter/jeu-schtroumpfs/commit/54dfffb1a528a4b36801e972d22bf8e92e623aff).
- **Validation :** les deux workflows déclenchés sur le commit V298 sont terminés avec succès : [suite complète du dépôt #51923321364](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51923321364) et [régressions ciblées Bloc 1 #51923321361](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51923321361). Les jobs de tests `full-node-test-suite` et `legacy-rest-regressions` sont `completed / success`. Le décompte détaillé du journal de tests n'est pas repris ici ; aucun nombre total n'est inventé.
- **Render :** commit V298 [54dfffb1](https://github.com/arnorafter/jeu-schtroumpfs/commit/54dfffb1a528a4b36801e972d22bf8e92e623aff) confirmé **LIVE**, déploiement `dep-dcnnrqa9lscs73c0ehf0`.
- **Avancement officiel :** classeur `maj69_2` inchangé : 438 tâches, 340 terminées, 18 en cours, 80 à faire ; **79,6803652968 %** (affichage 79,6804 %). Delta officiel **+0,00 point** : aucun statut de tâche métier n'a été clôturé par ce test technique.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 fermé. Aucun coefficient économique ni règle validée modifié. Aucun coût ni activation de facturation. Aucun test manuel iPhone/Safari revendiqué.
- **Prochaine action :** obtenir et lire le résultat CI de V298 ; corriger le scénario si un échec reproductible apparaît, puis élargir les tests de sauvegarde/reprise sur les projets partagés. Ne pas annoncer de clôture métier avant preuve du classeur.

---

## Relevé horaire — 25 décembre 2026 · 08 h 57 (Europe/Paris)

- **Chantier livré en code :** compatibilité des compagnons dont la fiche possède un identifiant canonique `id` et un ancien alias `animalId`. Réservation et libération résolvent désormais les deux clés ; collision entre fiches distinctes refusée sans mutation ; les références de mission historiques sont nettoyées à la libération.
- **Commits :** moteur [907d7a01](https://github.com/arnorafter/jeu-schtroumpfs/commit/907d7a01b140d25c64bd85fb10bdaeb752f91e7f), tests [16f0b574](https://github.com/arnorafter/jeu-schtroumpfs/commit/16f0b5743f7a65eb41adea549b321e06f938e2a1), livraison [ccbfaeb9](https://github.com/arnorafter/jeu-schtroumpfs/commit/ccbfaeb9476ca39e491591504aeb5035811c5f9b).
- **Tests ajoutés :** 3 contrats sur alias historique à la réservation, alias historique à la libération et collision ambiguë sans mutation. **CI :** les 3 workflows déclenchés par le commit de test (runs 51751385561, 51751385515, 51751385495) ont échoué avant exécution utile ; les runs précédents du probe Ubuntu 24.04 et des tests ont aussi échoué avec runner non alloué (`runner_id=0`). Journaux GitHub indisponibles (BlobNotFound). Aucun PASS revendiqué.
- **Render :** dernier commit LIVE vérifié avant cette livraison : [12f59a8c](https://github.com/arnorafter/jeu-schtroumpfs/commit/12f59a8cf68fbeac87aba73885194952d9777d26), déploiement `dep-dcn1ich4ejuc73b05ah0`. Les commits V293 sont postérieurs ; leur déploiement exact reste à vérifier. Le contenu HTTPS n'a pas pu être relu par le navigateur web.
- **Classeur de référence le plus récent retrouvé :** `Suivi_avancement_Projet_Schtroumpfs_maj86.xlsx` (créé le 17/12/2026), onglet Tableau de bord : 426 tâches, 329 terminées, 19 en cours, 78 à faire, 0 à valider, 0 bloquée ; pondération (329 + 19 × 0,5) / 426 = **79,46 %**. D'autres versions/onglets retournent des décomptes divergents (428 lignes détaillées évoquées dans l'historique ; maj69_2 à 438 tâches). Le tableau de bord du classeur maj86 est retenu comme indicateur synthèse de référence pour ce relevé, sans écraser les autres sources. Delta certifié **+0 point** ; aucune tâche clôturée.
- **Ventilation du tableau de bord :** terminé 77,23 % (#00D65A), en cours 4,46 % (#008CFF), à faire 18,31 % (#FFE600). Difficulté (#FF7900) et critique (#FF35A8) non quantifiées. Progression par bloc non calculable avec preuve de correspondance.
- **Action humaine requise :** rétablir l'allocation des GitHub-hosted runners / vérifier permissions, quota et facturation Actions. Ne pas ajouter de carte ni activer de dépense sans autorisation.
- **Prochaine action :** dès qu'un runner est alloué, exécuter les contrats V293 ; ensuite ajouter le cycle sauvegarde/rechargement/libération couvrant les deux alias. Bloc 1 uniquement ; Bloc 2 fermé.

---

## Relevé horaire — 24 décembre 2026 · 23 h 58 (Europe/Paris)

- **Chantier :** contrôle de cohérence des protections d'identité animale et de leur intégration CI. Le moteur actuel contient bien les gardes attendues : réservation refusée si plusieurs fiches partagent l'identifiant ou si `identityConflict` est actif ; libération refusée si l'identité est ambiguë ; sélection IA excluant les fiches en conflit. Aucun coefficient ni règle validée modifié.
- **CI :** le workflow associé au commit de test V286 `a62d34ec3e22cbeaa6083b19852f9c637e4b4282` est en échec (run `51674013321`). Relance effectuée ; le job a de nouveau terminé en échec. Les journaux GitHub ne sont plus récupérables (BlobNotFound), donc la cause précise n'est pas établie et aucun PASS n'est revendiqué. Les commits documentaires plus récents ne disposent pas d'un workflow associé dans la réponse GitHub actuelle.
- **Render :** dernier déploiement retourné : commit documentaire `c5c46260e8a9d2b81d1e48b3e2f7bf6cbfd4034c`, statut **LIVE**, déploiement `dep-dcmpvf38570s738be560`. Le site HTTPS n'a pas pu être relu par l'outil de consultation ; l'état LIVE du déploiement ne vaut pas preuve de lecture du contenu servi.
- **Classeur de référence maj86 :** le résultat Library confirme encore un onglet de synthèse à 426 tâches, 329 terminées, 19 en cours, 78 à faire (79,46 %). Le journal historique documente 428 lignes détaillées et 331 terminées (79,56 %), mais l'extrait disponible ne permet pas de relire ici la table des tâches détaillées en entier. Réconciliation non résolue ; chiffres détaillés maintenus comme dernière référence historique, non recalculés aujourd'hui. Delta certifié **+0 point** ; aucune tâche clôturée.
- **Progression par bloc :** non calculable à partir des données actuellement relues ; aucun chiffre inventé.
- **Action suivante :** récupérer une exécution CI exploitable et isoler la première erreur du workflow ; ensuite ajouter une régression ciblée uniquement si elle révèle un défaut réel. Bloc 1 uniquement ; Bloc 2 fermé.

---

## Relevé complémentaire — 24 décembre 2026 · 22 h 45 (Europe/Paris)

- **Chantier livré :** protection du chemin de libération des animaux : une fiche marquée en conflit d'identité ne peut pas être libérée par recherche directe ; des identifiants animaux dupliqués ne peuvent pas libérer arbitrairement l'une des fiches ni modifier les réservations de mission.
- **Tests ajoutés :** deux cas dans `animal_mission_duplicate_identity_contract.test.js`, avec comparaison de l'état complet avant/après pour garantir l'absence de mutation.
- **Commit tests :** [c0c83094](https://github.com/arnorafter/jeu-schtroumpfs/commit/c0c830947ba869adae77da4c46b03837c6f11105).
- **CI :** aucun workflow associé au nouveau commit n'est encore retourné ; aucun PASS revendiqué.
- **Avancement officiel :** 79,56 % pondéré (classeur V86, onglet détaillé : 331 terminées, 19 en cours, 78 à faire sur 428). Delta certifié : +0 point ; aucune tâche du classeur clôturée par ce test seul. Divergence de l'onglet de synthèse conservée.
- **Règles :** aucun coefficient ni règle de gameplay validée modifié. Bloc 2 fermé.

---

## Relevé horaire — 24 décembre 2026 · 22 h 56 (Europe/Paris)

- **Chantier livré :** une fiche animale encore marquée `identityConflict` ne peut plus être réservée par mission ni sélectionnée par l'IA, même si son champ `available` est resté vrai après restauration ou avant normalisation.
- **Tests ajoutés :** deux assertions contractuelles dans `animal_mission_duplicate_identity_contract.test.js` (refus sans mutation ; sélection IA de l'animal sain).
- **Commits :** moteur [b89d6aba](https://github.com/arnorafter/jeu-schtroumpfs/commit/b89d6aba301f18489ded71d7440bf613084269b3) ; tests [a62d34ec](https://github.com/arnorafter/jeu-schtroumpfs/commit/a62d34ec3e22cbeaa6083b19852f9c637e4b4282) ; livraison [379d447f](https://github.com/arnorafter/jeu-schtroumpfs/commit/379d447f1cace66c25cb7a311346a55522430cf4).
- **CI :** non validée à cette heure. La relance du workflow antérieur `51633399977` est en file d'attente ; les journaux de son échec initial ne sont pas récupérables. Aucun PASS revendiqué pour les nouveaux tests.
- **Render :** commit de test exact `a62d34ec3e22cbeaa6083b19852f9c637e4b4282` confirmé **LIVE**, déploiement `dep-dcmpa5nj9hjs73c6llvg`.
- **Classeur maj86 — onglet Avancement détaillé :** 428 tâches ; 331 terminées, 19 en cours, 78 à faire ; cumul pondéré **79,56 %** ; delta **+0 point**. L'onglet Tableau de bord affiche encore 426 / 329 / 19 / 78 et 79,46 % ; divergence maintenue sans écrasement. Aucun statut modifié. Progression par bloc non calculable avec correspondance prouvée.
- **Règles :** aucun seuil, coefficient ou règle validée modifié. Bloc 2 fermé.
- **Livraison :** [V286](LIVRAISON_BLOC1_V286_2026-12-24_2256.md).

---

## V283 — quarantaine des animaux dupliqués pendant le soin mensuel · 24 décembre 2026

- **Correctif moteur :** le soin mensuel repère désormais les identifiants animaux dupliqués, met toutes les fiches concernées en quarantaine et évite les doubles rations/soins. Si l'identifiant redevient unique, le soin normal reprend.
- **Tests ajoutés :** `animal_monthly_duplicate_identity_contract.test.js` couvre le double comptage évité et la reprise du soin.
- **Intégration :** test ajouté au workflow `.github/workflows/bloc1-regressions.yml`.
- **Commits :** moteur `5b04d65cb8f3e914dee07f51263ded0852791cdd` ; test `c7541507a371873526200b0ff40cd1d52d92f547` ; workflow `f2e649b052bd1cff5baf3aa76ccc971b7b0115fe` ; livraison `dcd3ef0f4e7698083264f7ec58be57fa68d78240`.
- **Validation :** code/tests/workflow ajoutés ; exécution non confirmée, aucun PASS revendiqué. Règles économiques et paramètres gelés inchangés.
- **Progression :** delta certifié **+0 point** ; aucune tâche du classeur clôturée. Bloc 2 fermé.
- **Livraison :** [V283 — quarantaine des animaux dupliqués](LIVRAISON_BLOC1_V283_2026-12-24.md).

---

## V282 — réservation des animaux et identités dupliquées · 24 décembre 2026

- **Correctif moteur :** une réservation de mission refuse désormais tout identifiant animal présent plusieurs fois (`duplicate_identity`), sans modifier l'état du village. Cela évite de réserver arbitrairement la mauvaise fiche dans une sauvegarde incohérente.
- **Tests ajoutés :** `animal_mission_duplicate_identity_contract.test.js` couvre le refus sans mutation et la réservation normale d'un animal à identifiant unique.
- **Intégration :** test ajouté au workflow `.github/workflows/bloc1-regressions.yml`.
- **Commits :** moteur `e9a298a5adf4b918ecbd945f35e0b3b7d294becc` ; test `7486530479ee56d711632bcdad33c1173c659694` ; workflow `f33f70ad82533e46c4b679ee6fad82ce4b5de981` ; livraison `7829996d607081a5f080926ae34d0f981e83fc0c`.
- **Validation :** code et intégration ajoutés ; tests pas encore exécutés avec succès, aucun PASS revendiqué. Aucun changement de paramètres gelés ni de règles économiques.
- **Progression :** delta certifié **+0 point** ; aucune tâche du classeur clôturée. Bloc 2 fermé.
- **Livraison :** [V282 — réservation des animaux et identités dupliquées](LIVRAISON_BLOC1_V282_2026-12-24.md).

---

## V282 — respect strict du plafond collectif pour un village à un seul habitant · 24 décembre 2026 · 14 h 02 (Europe/Paris)

- **Anomalie corrigée dans `engine.js` :** trois chemins appliquaient `Math.max(1, floor(population × 60 %))` dans `monthly()`, `allocateAI()` et `assignPerson()`. Pour une population de 1, cela autorisait un travailleur alors que le plafond validé par arrondi inférieur vaut 0. Remplacement par le plafond strict `floor(population × 0,60)`, sans minimum artificiel.
- **Tests ajoutés :** `workforce_single_resident_cap.test.js` couvre la production mensuelle, l'allocation IA et l'affectation manuelle avec un seul habitant. Assertions sur les compteurs d'emploi, le repos et le refus `workforce_capacity`.
- **Workflow :** test inclus dans `.github/workflows/bloc1-regressions.yml`.
- **Commits :** moteur `820d29783fd15812129f95f4bf54be90b2498ada` ; test initial `37812a48de25ac0e5ddbce5e30fd188583bdcfb1` ; assertion corrigée `45880c6dfe30e360ed60430e9f28e43448a14c57` ; workflow `777503077c673e95a395a2e9bc53dd191c680cd5`.
- **Validation :** le workflow #301 (run `51590741843`) est terminé en échec avant la remise d'étapes ; `steps=null`, aucun journal disponible. Les trois nouveaux tests ne sont donc pas déclarés PASS. La CI n'a pas exécuté les tests.
- **Render :** commit moteur `820d297` confirmé **LIVE** (déploiement `dep-dcmhg7q9lscs73f7v3f0`). Les commits de test/workflow sont en déploiement au dernier contrôle ; le dashboard n'a pas encore été publié pour ce relevé.
- **Classeur de référence maj86 :** synthèse Tableau de bord 426 tâches, 329 terminées, 19 en cours, 78 à faire, soit 79,46 % pondéré. Aucun statut modifié ; delta certifié **+0 point**. Ce correctif technique n'est pas assimilé à une clôture de tâche. La ventilation complète par bloc n'est pas certifiée ici.
- **Règles :** plafond collectif strict de 60 % préservé ; aucun autre coefficient ni règle gelée modifié. Bloc 1 uniquement ; Bloc 2 fermé.
- **Prochaine action :** obtenir un runner GitHub Actions opérationnel pour exécuter les tests V278–V282, puis élargir les cas limites de population sans modifier les règles validées.

---

## V281 — affectation manuelle et identités dupliquées · 24 décembre 2026

- **Correctif moteur :** `assignPerson()` applique désormais la normalisation d'identité commune avant l'affectation. La fiche canonique d'un doublon ordinaire peut être affectée ; les copies non canoniques et les groupes ambigus impliquant une mission restent en quarantaine.
- **Tests ajoutés :** `manual_assignment_identity_conflict_contract.test.js`, deux cas ciblés (fiche canonique / copie, doublon impliquant une mission).
- **Intégration :** test ajouté au workflow `.github/workflows/bloc1-regressions.yml`.
- **Commits :** moteur `190ccd556afa02c5235be9786f560ee0bc130e74` ; test `60c37c56342761004d04cfe59dbbe70e97fe8a96` ; workflow `81bd6118004baa181bd234d72de7f51211b11902` ; livraison `1f0fca109987ddab18b51a684df1ba6319e30742`.
- **Validation :** les fichiers ont été relus après écriture sur la branche. Aucun résultat d'exécution Node/GitHub Actions n'est disponible au contrôle ; aucun PASS n'est revendiqué. Déploiement Render non confirmé.
- **Progression :** delta certifié **+0 point** ; aucune tâche du classeur clôturée. Aucun paramètre gelé modifié. Bloc 2 fermé.
- **Livraison :** [V281 — affectation manuelle et identités dupliquées](LIVRAISON_BLOC1_V281_2026-12-24.md).

---

## V270 — diagnostic de démarrage des validations · 24 décembre 2026 · 07 h 38 (Europe/Paris)

- **Contrôle des workflows :** les fichiers de configuration des trois validations ont été relus. Ils lancent bien des commandes Node de tests sur des runners GitHub hébergés (Ubuntu).
- **Constat d'exécution :** les jobs récents se terminent en échec en quelques secondes avec `steps=[]`, sans journal de job ni étape de checkout/setup/test. Une relance ciblée du job de régression a été acceptée, mise en file d'attente, puis terminée à nouveau en échec sans étape. Cela établit que la suite Node n'a pas démarré ; cela ne prouve pas une défaillance des tests ni du moteur. La cause côté attribution du runner ou du service GitHub n'est pas exposée par les données accessibles.
- **Action effectuée :** relance du job `159244953147`; nouvelle tentative `159248398548`, même résultat sans étape.
- **Publication :** Render confirme le déploiement `dep-dcmbomm6927c738fo2qg` **LIVE**, commit `27694806b8951a4f1e1932f0a178a7a149a7a6b8`. Cela confirme la publication des fichiers, pas l'exécution des tests ni un contrôle visuel du site.
- **Progression :** delta certifié **+0 point** ; aucune tâche du classeur n'est clôturée. Les deux tests ajoutés en V269 restent en attente d'exécution réelle.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 fermé.
- **Prochaine action :** poursuivre les vérifications ciblées du moteur sans toucher aux paramètres gelés, et réessayer les validations dès que GitHub attribue effectivement un runner. Aucun changement arbitraire de workflow ou de règles de jeu n'est introduit pour masquer le blocage.

---

## V269 — cohérence du plafond de main-d’œuvre et identités en doublon · 24 décembre 2026 · 07 h 31 (Europe/Paris)

- **Correction moteur :** l'affectation manuelle normalise maintenant les conflits d'identité avec la même règle que le calcul mensuel, avant de compter les travailleurs et les réservations de mission. Les copies d'une identité ambiguë (notamment lorsqu'une copie est en mission) sont donc exclues de façon identique dans les deux chemins. Cela corrige les refus injustifiés et les décomptes incohérents au plafond de 60 %.
- **Tests ajoutés :** deux cas ciblés couvrent les doublons ordinaires et les doublons mêlant une réservation de mission. Les assertions vérifient l'acceptation de l'affectation et le marquage cohérent des copies.
- **Commits :** moteur `9bd16cc80a25ba6ee0a2361b477d847cf84cecb4` ; tests `494b193a83d24a34323728fce1fb3ba650fef0ba`.
- **Exécution :** le workflow de régression du nouveau commit est encore en file d'attente au dernier contrôle. Le workflow de recherche active associé a échoué avant de fournir des étapes ou des journaux ; aucun test n'est déclaré PASS. Les reprises des exécutions précédentes n'ont pas démarré les tests.
- **Publication :** les commits moteur/tests sont sur `develop/bloc1-v136`. Le nouveau relevé GitHub/Render est à publier puis à contrôler ; aucun statut LIVE n'est revendiqué à cette heure.
- **Progression :** delta certifié **+0 point** ; aucune tâche du classeur n'est clôturée sur la seule base du correctif ou des tests ajoutés. Les coefficients, rendements, seuils et règles validées restent inchangés.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 fermé.
- **Prochaine action :** obtenir un runner effectif pour exécuter les tests ciblés, puis vérifier que le plafond manuel et le calcul mensuel donnent les mêmes effectifs sur les cas de doublons et de missions.

---

## V256 — diagnostic CI et synchronisation GitHub/Render · 23 décembre 2026

- **GitHub synchronisé :** la branche `develop/bloc1-v136` pointe sur le commit `141fc6aadbf12c6852a550abc1a845ca7e1f3a19` au contrôle.
- **Simulation longue :** fichier `active_research_50_year_simulation.test.js` présent sur la branche. Il décrit 36 trajectoires de 600 mois (21 600 mois-village) avec assertions de stocks, effectifs actifs et progression. Ce sont des contrôles programmés, pas des résultats mesurés.
- **CI réelle retrouvée :** workflow run #3, ID `51425426525`, commit `27497840588d73458f3bef2243c526f8a887fe29`, terminé en échec. Job `158904413459`, durée environ 2 secondes, `steps=[]`, `runner_id=0`, `runner_name=""`. Le runner n'a pas démarré ; aucun test Node n'a été exécuté. Le changement Ubuntu 24.04 n'a pas résolu le problème.
- **Diagnostic :** blocage d'attribution du runner GitHub Actions confirmé par les métadonnées du job ; aucune preuve d'échec fonctionnel du moteur, aucune preuve de réussite des tests.
- **Render production :** le déploiement `dep-dcm2gos8p29s73bb1uh0`, commit `141fc6a`, est confirmé `live` sur le site statique.
- **Limite de cette livraison :** la suite de test et la simulation longue restent non validées à l'exécution. Aucun résultat de simulation ni absence de pénurie n'est revendiqué.
- **Bloc 2 :** non commencé. Aucune règle économique, durée de recherche, coût ni effet de déblocage modifié.

---

## V255 — campagne de validation recherche 50 ans préparée · 23 décembre 2026

- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé.
- **Test long ajouté :** `active_research_50_year_simulation.test.js` exécute 12 trajectoires de 600 mois pour chacune des trois factions (Bleus, Noirs, Amazones), soit 36 trajectoires / 21 600 mois-village.
- **Contrôles mensuels :** stocks alimentaires bornés, absence de pénurie alimentaire, plafond de travail commun de 60 %, progression de recherche finie et présence d'une activité de recherche au cours de chaque campagne.
- **Workflow dédié ajusté :** runner Ubuntu 24.04, timeout de 10 minutes, exécution groupée des tests de poste Recherche, simulation longue, migration du registre et contrat UI ; sortie conservée en artefact.
- **Commits :** test long `b46c62d852a7b886d23d17db10cf1829617cc81f` ; workflow `27497840588d73458f3bef2243c526f8a887fe29`.
- **État de validation au relevé :** les fichiers sont présents et relus sur la branche. L'API GitHub n'a retourné aucun workflow associé aux deux commits ; aucun résultat PASS/FAIL des tests n'est donc disponible. La simulation est écrite mais non exécutée dans cette session.
- **Classeur :** inchangé ; aucun pourcentage global ni tâche clôturée revendiqué.
- **Suite obligatoire avant clôture V254 :** obtenir un runner effectif, exécuter la suite complète, corriger tout échec observé, puis archiver les résultats chiffrés des trois factions. Aucun coût, durée de projet ou effet de déblocage nouveau n'est introduit.
- **Bloc 2 :** fermé.

---

## Correctif V250 — 23 décembre 2026

- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé.
- **V249 validé :** la migration initialise désormais la condition uniquement pour les bâtiments dont le niveau est strictement supérieur à zéro ; les conditions explicitement enregistrées restent préservées, même si le niveau est nul.
- **Validation V249 :** GitHub Actions run #234 terminé avec succès ; Render deploy `dep-dclui53bbprs738cl9kg`, commit `fae6133f7ea5779239ddc88f662d8e1b70713cb6` : **LIVE**.
- **V250 — protection contre les données de condition corrompues :** le parseur refuse maintenant une valeur `buildingCondition` qui n'est pas un objet valide, pour le joueur comme pour les factions IA, au lieu de remplacer silencieusement les données par un objet vide.
- **Tests ajoutés :** deux tests vérifient le rejet des conditions mal formées côté joueur et côté IA. Les cas de niveau zéro restent couverts.
- **Limites :** aucune règle d'usure, de météo ou de réparation n'est activée ; aucun coût, seuil ou délai n'est inventé. Aucune sauvegarde réelle d'utilisateur n'a été utilisée comme fixture ; les cas de test sont synthétiques et identifiés comme tels.
- **Classeur :** inchangé ; aucun pourcentage de progression revendiqué.
- **Statut V250 :** commits moteur et tests poussés ; CI et déploiement à contrôler.

---

## Validation V248 — 23 décembre 2026

- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé.
- **Tests supplémentaires :** deux tests couvrent désormais le vrai cycle `writeSaveToStorage` / `readSaveFromStorage` : conservation des conditions du joueur et d'une faction IA ; migration d'une ancienne sauvegarde via le stockage local avec conservation de l'année, du mois et des ressources.
- **CI :** GitHub Actions run #232, commit `415d247087b63d57172e2fe17cf7da4cfa5faac0` : job `legacy-rest-regressions` terminé avec succès ; l'étape d'exécution des tests ciblés est passée.
- **Déploiement :** Render deploy `dep-dclugv3l550s73d31sk0`, commit `415d247087b63d57172e2fe17cf7da4cfa5faac0` : **LIVE**.
- **Validation précédente :** GitHub Actions run #231 (initialisation des nouvelles parties joueur/IA) terminé avec succès.
- **Limite :** aucune dégradation météo, réparation, coût, durée ou effet de seuil n'est activé. La condition reste un état persistant initialisé à 100.
- **Classeur :** inchangé ; aucun pourcentage de progression revendiqué.
- **Suite Bloc 1 :** poursuivre la compatibilité des sauvegardes et préparer les fixtures représentatives avant toute activation de règles d'usure/réparation.

---

## Intégration V247 — 23 décembre 2026

- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé.
- **V246 — migration des sauvegardes :** la migration additive initialise à 100 la condition des bâtiments absents du champ de sauvegarde, pour le village joueur et chaque faction IA. Les valeurs de condition déjà présentes sont conservées.
- **Tests V246 :** quatre tests ciblés couvrent les bâtiments joueur, les villages IA, la conservation des valeurs existantes et l'idempotence après sérialisation/rechargement.
- **CI V246 :** GitHub Actions run #230, commit de workflow `5bbd88ff349e15eff4e65216ebf119c4d6750397` : job `legacy-rest-regressions` terminé avec succès. Aucun nombre de tests supplémentaire n'est revendiqué ici.
- **V247 — nouvelles parties :** le village joueur et les deux villages IA reçoivent désormais immédiatement `buildingCondition` à 100 pour leurs bâtiments initiaux. Cela évite de dépendre d'un premier cycle sauvegarde/rechargement pour disposer du nouvel état.
- **Fichiers modifiés :** `engine.js`, `building_condition_save_migration.test.js`, `.github/workflows/bloc1-regressions.yml`, `index.html`.
- **Limite fonctionnelle :** aucune dégradation météo, réparation, coût, durée ou effet de seuil n'est activé. La condition est uniquement persistée et initialisée ; les règles de gameplay restent à spécifier/valider.
- **Classeur :** inchangé ; aucun pourcentage de progression revendiqué.
- **Déploiement :** l'auto-déploiement Render doit être vérifié après le commit V247 ; aucune mise en production n'est annoncée à ce stade.

---

## Conception V245 — 23 décembre 2026

- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé.
- **Recherche :** spécification d'un registre de projets distinct du compteur `knowledge`, avec progression propre, accès commun aux trois factions et spécialisations sans verrouillage.
- **Profils existants :** l'audit confirme notamment Inventeur (recherche 5), Intendant (3) et Observateur (3) chez les Bleus. La conception prévoit une voie d'accès pour les trois factions sans bonus artificiel de faction.
- **Bâtiments :** proposition d'un état persistant de condition par bâtiment, migration des sauvegardes existantes à 100, seuils fonctionnels progressifs et distinction entretien / réparation / construction.
- **IA :** priorité de réparation proposée selon la criticité, sans abandon de la nourriture, des soins et de la sécurité.
- **Tests définis :** migration V16, bornes de condition, tempêtes, reprise des réparations, effets des seuils, priorités IA et simulations 50 ans multi-graines.
- **Livrable :** [Conception V245 — recherche, usure et réparations](CONCEPTION_V245_RECHERCHE_USURE_REPARATION.md).
- **Statut :** conception documentaire ; aucune règle numérique non validée n'est activée, aucun moteur modifié, aucun déploiement.
- **Classeur :** inchangé ; aucune tâche clôturée ni progression chiffrée artificiellement.
- **Suite :** V246, schéma de sauvegarde et migration non destructive, puis tests de compatibilité avant activation de la moindre dégradation.

---

## Audit V244 — 23 décembre 2026

- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé.
- **Maintenance existante confirmée :** le moteur déduit chaque mois des coûts en bois/fibres pour maisons, potager, cuisine, entrepôt, atelier, infirmerie et tour de guet.
- **Usure absente :** aucun état de condition/durabilité des bâtiments, aucun dommage structurel météo et aucune fonction de réparation de bâtiment dans le moteur. Les tempêtes actuelles affectent les stocks, la fatigue et le moral, pas la condition des bâtiments.
- **Distinction établie :** entretien courant (déjà actif) ≠ dégradation (absente) ≠ réparation (absente).
- **Livrable :** [Audit V244 — usure et réparations des bâtiments](AUDIT_V244_USURE_REPARATION_BATIMENTS.md).
- **Garde-fou :** aucune règle numérique ou mécanique inventée ; les seuils, effets, ressources et durées devront être définis avant l'implémentation. Aucune modification du moteur ni du déploiement.
- **Classeur :** inchangé ; aucune tâche clôturée ni pourcentage supplémentaire revendiqué.
- **Suite Bloc 1 :** spécifier la condition des bâtiments, les événements de dégradation, les seuils d'effet et la réparation par les résidents qualifiés ; ensuite seulement coder et simuler. Bloc 2 fermé.

---

## Audit V243 — 23 décembre 2026

- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé.
- **CI :** commit diagnostique `00d5803fab4e4963a3ea4c82dcfa145d836345b0`, workflow #228 : **158 tests PASS, 0 échec**, durée 29,5 s.
- **Simulation 50 ans :** 12 graines × 600 mois pour chaque faction. Diagnostic ajouté : nombre de bâtisseurs affectés/actifs, travail effectif, travailleurs en mission et fatigue.
- **Résultat :** bâtisseurs affectés : Bleus 2 123 ; Noirs 164 ; Amazones 3 021 sur 7 200 mois-village par faction. Moyenne mensuelle : 0,295 ; 0,023 ; 0,420. Travailleurs en mission et fatigue restent proches.
- **Cause identifiée :** `allocateAI()` fixe des seuils de bois plus bas pour les Noirs et une cible de bâtisseurs d'un seul résident, tandis que Bleus/Amazones peuvent en affecter deux. La spécialisation de récolte du bois maintient plus souvent les Noirs au-dessus de leur seuil. Le compteur `knowledge` actuel mesure donc surtout l'activité de construction, pas une recherche indépendante.
- **Décision de prudence :** aucun coefficient de faction ni seuil de bois modifié ; aucune recherche ou bâtiment nouveau inventé. Spécification nécessaire avant implémentation.
- **Livrable :** [Audit V243 — écart de connaissances et bâtisseurs](AUDIT_V243_ECART_CONNAISSANCES_BATISSEURS.md).
- **Classeur :** inchangé ; aucune tâche clôturée et aucun pourcentage supplémentaire revendiqué.
- **Suite Bloc 1 :** spécifier une recherche indépendante des travaux de construction, avec accès pour les trois factions et coûts/durée/effets définis avant le code. Puis intégrer la dégradation/réparation. Bloc 2 fermé.

---

## Validation V242 — 23 décembre 2026

- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé.
- **CI :** GitHub Actions run #227, commit testé `30a35f076b087a20943f0e0fd7ff0592eb18784b` : **158/158 PASS, 0 échec**, durée 31,2 s.
- **Nouveaux tests exécutés :** rendement cultivé du potager pour les trois factions ; cueillette non amplifiée par le potager ; gain pratique identique à nombre de bâtisseurs égal.
- **Simulation 50 ans :** 3 factions × 12 graines × 600 mois = 21 600 mois-village. 0 mois de pénurie alimentaire pour les trois factions. Bonus du potager actif sur 7 200 mois par faction.
- **Production alimentaire cumulée :** Bleus 146 102,94 ; Noirs 146 310,61 ; Amazones 149 012,55.
- **Production cultivée supplémentaire liée au potager :** Bleus 10 836,60 ; Noirs 10 823,68 ; Amazones 11 118,41.
- **Connaissances cumulées :** Bleus 532,95 ; Noirs 38,61 ; Amazones 735,01. Le taux par bâtisseur est commun ; les différences proviennent du nombre de bâtisseurs effectivement affectés par l'IA. Le compteur est donc un indicateur d'activité de construction, pas encore une recherche technologique équilibrée.
- **Render :** déploiement exact du commit testé confirmé LIVE : `dep-dclsm3lbedkc73ajivag`, site https://jeu-schtroumpfs.onrender.com. Pas de test manuel navigateur/iPhone revendiqué.
- **Livrable :** [Validation CI et Render V242](VALIDATION_BLOC1_V242_CI_RENDER.md).
- **Classeur :** aucun statut de tâche modifié ; pourcentage global inchangé. Pas de progression artificielle.
- **Suite Bloc 1 :** concevoir une vraie recherche distincte du compteur de connaissances, analyser l'allocation des bâtisseurs, puis spécifier la dégradation/réparation. Bloc 2 reste fermé.

---

## Livraison technique V241 — 23 décembre 2026

- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé.
- **Correction du potager :** le bonus de +10 % par niveau s'applique désormais uniquement à la récolte cultivée par les jardiniers. La cueillette reste indépendante du potager. La récolte cultivée est exposée séparément dans le résultat mensuel.
- **Tests ciblés :** 3 tests couvrent les niveaux 0/1/2 pour les trois factions, la parité du gain de connaissances des trois factions, et l'absence de bonus sur la cueillette.
- **Simulation longue renforcée :** 3 factions × 12 graines × 600 mois = 21 600 mois-village ; mesures cumulées de production, bonus du potager et connaissances ; contrôle du potager conservé. Cette simulation commence avec un potager de niveau 1 pour chaque faction.
- **Correction du suivi de connaissances :** la métrique cumule maintenant les gains mensuels, au lieu de remplacer la valeur cumulée par le stock courant à chaque mois. L'assertion de connaissance positive s'applique aux trois factions.
- **Commits :** moteur `67f73e3b6982e934ab20880747ade30e6abf4fd9` ; tests ciblés `7d11cba00ef788d2eedc25194167bc92d62c5fc6` ; récolte cultivée exposée `30e141351fa09ea61793746cb103efed99e22ef4` ; simulation longue `7ae024e6275a86ff1692102f1a9615aa3c562f01` ; rapport V241 `25e7a7f44721d2a4efcb667b4931731bbe85898d`.
- **Preuve :** fichiers relus sur la branche. Aucun test Node exécuté dans cette session ; aucun PASS annoncé. Pas de nouveau déploiement Render ni test navigateur revendiqué.
- **Avancement du classeur :** inchangé ; aucune tâche clôturée ni aucun pourcentage supplémentaire revendiqué.
- **Prochaine action :** obtenir l'exécution effective de la campagne 50 ans, puis étudier l'IA de construction du potager, la recherche technologique et la dégradation/réparation.
- **Livrable :** [Livraison technique V241](LIVRAISON_BLOC1_V241_CONTROLE_POTAGER.md).

---

## Livraison technique V240 — 23 décembre 2026

- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé.
- **Potager :** effet moteur raccordé ; +10 % de production alimentaire par niveau. Le bonus saisonnier existant des Amazones est conservé. Le coefficient de 10 % est une nouvelle hypothèse d'équilibrage V240, pas un ancien paramètre validé.
- **Connaissances :** gain pratique commun aux trois factions : bâtisseurs effectifs × 0,25 par mois. Cela ne constitue pas encore un arbre technologique ni un bâtiment de recherche.
- **Interface :** fiche du potager mise à jour pour afficher le bonus réel.
- **Tests ajoutés :** `bloc1_garden_research_effects.test.js`, couvrant les niveaux de potager 0/1/2 sur les trois factions et la parité du gain de connaissances.
- **Commits :** moteur `5601ab71df32fc099fa2feeff8e3ae857c1d8765` ; interface `003c82e8ee35a095f9f861313b4e76ce45050cdf` ; tests `a1ad8d2c85f9d207382fd6274b7bf1c2e37aa118` ; rapport V240 `cd5aad731eb47a2fa6d2e5975b6fa8bf872d7c4f`.
- **Preuve :** les fichiers modifiés et le test ont été relus sur la branche. Aucun test Node n'a été exécuté dans cette session ; GitHub Actions n'a retourné aucun workflow pour le commit de test, statut combiné vide. Aucun déploiement Render ni test navigateur revendiqué.
- **Avancement classeur :** inchangé ; aucune tâche clôturée et aucun pourcentage supplémentaire revendiqué.
- **Prochaine action :** obtenir l'exécution effective des tests, puis simulation longue des trois factions avec ces changements. Ensuite seulement, définir la recherche technologique et la dégradation/réparation.
- **Livrable :** [Livraison technique V240](LIVRAISON_BLOC1_V240_POTAGER_RECHERCHE.md).

---

## Audit V239 — 23 décembre 2026

- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé.
- **Base auditée :** moteur du commit `1a7ec64543503dddac7294d86cbec3c1c3b2a4b8`, livraison V238 / classeur V92.
- **Constats :** le potager (`garden`) est facturé en entretien mais n'intervient pas dans la formule de production alimentaire, malgré sa description d'interface. La recherche incrémente `knowledge` uniquement pour les Bleus (`eff.builder × 0,25`). Les effets déjà codés sont détaillés pour cuisine, entrepôt, atelier, infirmerie et tour de guet dans `AUDIT_BATIMENTS_RECHERCHE_V239.md`.
- **Dégradation :** l'entretien de ressources existe, mais aucune boucle d'état/usure/réparation des bâtiments n'a été identifiée dans les fonctions auditées.
- **Livrable :** [Audit bâtiments et recherche V239](AUDIT_BATIMENTS_RECHERCHE_V239.md), commit `b1261898a733bd82bd2eb92d629d34650095bf41`.
- **Avancement du classeur :** inchangé à 80,84 % (336 terminées, 20 en cours, 72 à faire sur 428). L'audit ne clôture aucune tâche et n'ajoute aucun point.
- **Prochaine action :** définir et tester l'effet réel du potager, puis le modèle de recherche des trois factions. Aucun coefficient non validé n'est ajouté.
- **Tests / Render :** aucun test moteur exécuté et aucun nouveau déploiement Render revendiqué pour ce commit documentaire.

---

## État courant — V227 · 23 décembre 2026 — 08h08 (Europe/Paris)

- **Cumul pondéré : 79,56 %** — classeur V86, onglet « Avancement détaillé » : 331 terminées, 19 en cours, 78 à faire, 428 tâches ; calcul (331 + 19 × 0,5) / 428.
- **Delta de clôture : +0 point** — aucun statut du classeur modifié. La correction et les tests ne sont pas assimilés à une tâche de conception clôturée.
- **Barre cumulée :** 77,34 % réalisé (#00D65A) · 4,44 % en cours (#008CFF) · 18,22 % à faire (#FFE600). Difficulté #FF7900 ; critique #FF35A8. Aucun segment pointillé : aucun nouveau point de progression acquis.
- **Progression par bloc :** non calculable avec preuve, car le classeur ne relie pas explicitement les tâches aux blocs.
- **Chantier V227 :** correction de la réservation médicale déclenchée à tort par un résident malade/blessé mais absent en mission. Le besoin individuel ne réserve désormais un soigneur que pour un résident présent au village et non conflictuel ; les patients en mission restent exclus du soin mensuel comme auparavant.
- **Preuve rouge avant correction :** [run #196](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51272701170), assertion attendue 0 mais valeur observée 1.
- **CI après correction :** [Bloc 1 #197 — 138/138 PASS, 0 échec](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51272774993).
- **Commits :** test isolé `df36eef63e97e5e0017620ea1c908c8764b6f010` ; moteur `a47e16fd92c37d13b22db44e948152185052519a`.
- **Render :** commit exact **LIVE**, déploiement `dep-dcln6mm7bikc73b867a0`.
- **Classeur :** l'onglet « Tableau de bord » reste à 426 / 329 / 19 / 78 et 79,46 %, tandis que le détail affiche 428 / 331 / 19 / 78 et 79,56 %. Écart conservé sans transfert ni écrasement.
- **Limite :** accès indépendant au contenu HTTPS et test navigateur/iPhone non réalisés.
- **Prochaine action :** couvrir le retour d'un résident malade/blessé de mission, puis la reprise du soin et du travail en tenant compte de sa fatigue. Bloc 1 uniquement ; Bloc 2 fermé.

## État courant — V226 · 23 décembre 2026 — 08h02 (Europe/Paris)

- **Cumul pondéré : 79,56 %** — classeur V86, onglet « Avancement détaillé » : 331 terminées, 19 en cours, 78 à faire, 428 tâches.
- **Delta de clôture : +0 point** — aucun statut du classeur modifié ; le test ajouté ne clôture aucune tâche du référentiel.
- **Barre cumulée :** 77,34 % réalisé (#00D65A) · 4,44 % en cours (#008CFF) · 18,22 % à faire (#FFE600). Difficulté #FF7900 ; critique #FF35A8. Aucun delta pointillé.
- **Progression par bloc :** non calculable avec preuve, car les tâches du classeur ne sont pas explicitement rattachées à Bloc 1 / Bloc 2.
- **Chantier V226 :** test ajouté pour un village avec besoin médical et tous les habitants à 95 de fatigue. L'IA n'affecte aucun soigneur fictif, ne crée aucun travailleur actif et conserve l'intégrité des réservations.
- **CI Bloc 1 #66 :** **52/52 PASS**, 0 échec — [run 51271659074](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51271659074).
- **Commit test :** [2488019aac43a29d1ff4086b34586d94ec05c7bb](https://github.com/arnorafter/jeu-schtroumpfs/commit/2488019aac43a29d1ff4086b34586d94ec05c7bb).
- **Render :** commit exact **LIVE**, déploiement `dep-dcln3ljl550s73cn69bg`.
- **Classeur :** l'onglet « Tableau de bord » reste à 426 / 329 / 19 / 78 et 79,46 %, tandis que le détail affiche 428 / 331 / 19 / 78 et 79,56 %. Écart conservé sans transfert ni écrasement.
- **Prochaine action :** poursuivre la validation des soins quand plusieurs candidats sont simultanément indisponibles, puis vérifier leur retour à la production après récupération. Bloc 1 uniquement ; Bloc 2 fermé.

---
## État courant — V224 · 22 décembre 2026 — 22h44 (Europe/Paris)

- **Cumul pondéré : 79,56 %** — classeur de référence V86, onglet « Avancement détaillé » : 331 terminées, 19 en cours, 78 à faire, 428 tâches ; calcul (331 + 19 × 0,5) / 428.
- **Delta de clôture : +0 point** — aucune tâche du classeur n'a été clôturée. Le test et le correctif de son scénario ne sont pas assimilés à une tâche terminée.
- **Barre cumulée :** 77,34 % réalisé (#00D65A) · 4,44 % en cours (#008CFF) · 18,22 % à faire (#FFE600). Difficulté #FF7900 ; critique #FF35A8. Aucun segment pointillé : aucun nouveau point de progression acquis.
- **Progression par bloc :** non calculable avec preuve, car le classeur ne relie pas explicitement les tâches aux blocs.
- **Chantier V224 :** nouveau test de non-régression de la priorité médicale lorsqu'il ne reste qu'un poste disponible sous le plafond de 60 % : cinq résidents déjà en mission sur dix, un seul poste de village libre. Le soigneur prend ce poste avant les métiers secondaires ; six travailleurs actifs au total ; audit des réservations sans anomalie.
- **Règles :** aucun changement moteur, seuil, coefficient ou règle de jeu. Le test valide le comportement V223 sans modifier le gameplay.
- **CI Bloc 1 #193 :** 136/136 PASS, 0 échec — [run 51177214778](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51177214778).
- **Commits :** test initial 99073d3 ; workflow 7811027 ; fixture corrigée dc5b0a5 ; test final validé 2a877e5 ; livraison V224 0fe21b4.
- **Render :** commit de code/test 2a877e54c3529532980991f508849dd02dfa4fc0 confirmé LIVE, déploiement dep-dclet7ou01pc73dqp5p0. Le relevé détaillé et le tableau visuel V224 ont été publiés ensemble dans le commit a298e4e, confirmé LIVE à 22h43 (déploiement dep-dcleu1m7bikc73asphag).
- **Classeur :** l'onglet « Tableau de bord » affiche toujours 426 / 329 / 19 / 78 et 79,46 %, tandis que le détail affiche 428 / 331 / 19 / 78 et 79,56 %. Écart conservé et documenté ; aucun chiffre transféré ni statut modifié.
- **Limite :** accès indépendant au contenu HTTPS non obtenu pendant ce cycle ; aucun test navigateur/iPhone revendiqué.
- **Prochaine action :** poursuivre les scénarios d'allocation médicale sous contraintes combinées (missions, fatigue, indisponibilité, plafond), puis corriger uniquement une anomalie reproduite. Bloc 1 uniquement ; Bloc 2 fermé.

## État courant — V219 · 22 décembre 2026 — 17h32 (Europe/Paris)

- **Cumul pondéré : 79,56 %** — référence détaillée V86 : 331 terminées, 19 en cours, 78 à faire, 428 tâches. Le tableau de bord du classeur reste à 426 tâches / 329 terminées / 79,46 % ; écart non réconcilié.
- **Delta : +0 point** — aucun statut du classeur modifié. Barre : 77,34 % réalisé (#00D65A), 4,44 % en cours (#008CFF), 18,22 % à faire (#FFE600).
- **Travail V219 :** crise sanitaire de 60 mois pour les trois factions : six tours consécutifs en hiver avec nourriture initiale nulle, 25 habitants, un blessé et un malade, puis reprise sur calendrier saisonnier normal.
- **Résultats :** 9 mois avec pénurie alimentaire et 69 personnes-mois touchées par faction. Les deux affections sont résolues au mois 6 ; la nourriture atteint au moins la population au mois 14. La santé du village revient à 100. Santé individuelle finale : bleue 78,51 / 78,89 ; noire 79,29 / 79,90 ; Amazones 78,51 / 78,89. Les deux habitants peuvent reprendre un poste productif.
- **Constat à surveiller :** le soigneur n'est plus réservé après disparition des affections et remontée des patients au-dessus de 75 de santé ; leur santé individuelle reste sous 80 après cinq ans. Seuil actuel observé dans l'allocation IA : santé individuelle sous 75 ou affection active (ou santé village sous 85). Aucune règle ou seuil modifié.
- **CI :** [monthly identity #51110547157](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51110547157) = **51/51 PASS**, 0 échec. Commit final du test [d70afbb](https://github.com/arnorafter/jeu-schtroumpfs/commit/d70afbb4b0f735eee105c6c23fa85a54f093c9b2). Livraison : [V219](../LIVRAISON_BLOC1_V219_2026-12-22_1727.md).
- **Render :** commit exact 7a597a3c77ce0ccb1d4591c694d8e3940ee362d3 confirmé LIVE, déploiement dep-dclabtu7bikc73b5aaqg.
- **Prochaine action :** isoler la règle de réservation du soigneur et mesurer les options de rétablissement des patients entre 75 et 90, sans modifier le seuil existant sans validation. Bloc 1 uniquement ; Bloc 2 fermé.

- **Cumul pondéré : 79,56 %** — référence détaillée V86 : 331 terminées, 19 en cours, 78 à faire, 428 tâches. Le tableau de bord du classeur reste à 426 tâches / 329 terminées / 79,46 % ; écart non réconcilié.
- **Delta : +0 point** — aucun statut du classeur modifié. Barre : 77,34 % réalisé (#00D65A), 4,44 % en cours (#008CFF), 18,22 % à faire (#FFE600).
- **Travail V218 :** scénario complémentaire de 24 mois pour les trois factions, départ à 8 nourriture / 2 bois / 1 fibre / 0 médicament / 0 outil, deux compagnons, quatre tempêtes consécutives au départ puis deux tempêtes consécutives à chaque automne.
- **Résultats :** aucune pénurie alimentaire ni aucun mois sans soins animaux. Nourriture finale : bleue 62,15 ; noire 69,49 ; Amazones 68,44. Santé finale 100 pour les trois. Pertes cumulées dues aux tempêtes : bleue 20 bois / 12 fibres ; noire 23 / 15 ; Amazones 20 / 12. Les deux animaux de chaque faction terminent disponibles, santé et confiance à 100.
- **CI :** [monthly identity #51100772829](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51100772829) = **50/50 PASS**, 0 échec. Commit du test [826f5b2](https://github.com/arnorafter/jeu-schtroumpfs/commit/826f5b24f9c7a2f51714388f0e40c24121508a36). Livraison : [V218](../LIVRAISON_BLOC1_V218_2026-12-22_1652.md).
- **Render :** le commit documentaire [667d452](https://github.com/arnorafter/jeu-schtroumpfs/commit/667d452b1da50e587e8b2e539dcaac2f4e50539f) est LIVE ; il inclut le test V218 dans l'historique de la branche.
- **Prochaine action :** poursuivre avec une crise prolongée associant manque de nourriture, blessures et maladies simultanées, puis mesurer les transitions de guérison et le retour à la production. Aucun équilibrage sans validation explicite. Bloc 1 uniquement ; Bloc 2 fermé.

- **Cumul pondéré : 79,56 %** — référence détaillée V86 : 331 terminées, 19 en cours, 78 à faire, 428 tâches. Le tableau de bord du classeur reste à 426 tâches / 329 terminées / 79,46 % ; écart non réconcilié.
- **Delta : +0 point** — aucun statut du classeur modifié. Barre : 77,34 % réalisé (#00D65A), 4,44 % en cours (#008CFF), 18,22 % à faire (#FFE600).
- **Travail V217 :** scénario de crise de 48 mois pour les trois factions, départ à zéro en nourriture, bois, fibres, médicaments et outils, deux compagnons, un résident blessé et un malade ; trois tempêtes consécutives par an.
- **Résultats :** bleue : 0 mois de pénurie alimentaire, 0 mois de manque de soins animaux, nourriture finale 70,70, santé 100 ; noire : 0 / 0, nourriture 74,26, santé 100 ; Amazones : 0 / 0, nourriture 70,70, santé 100. Les stocks, santés, fatigues, réservations et plafonds sont restés dans les bornes testées.
- **CI :** [monthly identity #51100707438](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51100707438) = **49/49 PASS**, 0 échec. Commit scénario [7269235](https://github.com/arnorafter/jeu-schtroumpfs/commit/72692355615d32c44750d87f78cccad2c689612e).
- **Render :** commit exact `72692355615d32c44750d87f78cccad2c689612e` confirmé **LIVE**, déploiement `dep-dcl9nqu7bikc73b3to60`.
- **Livraison :** [V217](../LIVRAISON_BLOC1_V217_2026-12-22_1648.md).
- **Prochaine action :** poursuivre les tests de récupération avec pénurie alimentaire prolongée, blessures et maladies simultanées, puis vérifier les transitions de guérison et le retour à la production. Aucun équilibrage sans validation explicite. Bloc 1 uniquement ; Bloc 2 fermé.

---

## État courant — V216 · 22 décembre 2026 — 16h45 (Europe/Paris)

- **Cumul pondéré : 79,56 %** — classeur V86, onglet `Avancement détaillé` : 331 terminées, 19 en cours, 78 à faire, 428 tâches. Le tableau de bord du classeur reste à 426 tâches / 329 terminées / 79,46 % ; écart non réconcilié.
- **Delta : +0 point** — aucun statut du classeur modifié. Barre : 77,34 % réalisé (#00D65A), 4,44 % en cours (#008CFF), 18,22 % à faire (#FFE600) ; orange #FF7900 difficulté, rose #FF35A8 critique.
- **Travail V216 :** comparaison de l'économie sur 4 ans / 48 mois pour les trois factions avec mêmes réserves initiales basses, deux compagnons et tempêtes d'automne. L'allocation IA, l'économie mensuelle, les soins animaux et les contrôles d'intégrité sont exécutés chaque mois.
- **Résultats :** aucune pénurie alimentaire ni aucun mois sans nourrissage dans ce scénario. Stocks finaux nourriture : bleue 74,51 ; noire 74,34 ; Amazones 74,51. Bois final : bleue 34,61 ; noire 64,98 ; Amazones 34,61. Santé village : 100 pour les trois. L'écart de bois noir est cohérent avec son bonus actuel de production ; constat descriptif, pas une demande de changement de règle.
- **CI :** [monthly identity #51099898517](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51099898517) = **48/48 PASS**, 0 échec. Commit scénario [dfd8d49](https://github.com/arnorafter/jeu-schtroumpfs/commit/dfd8d498986de103adb12403a4c66d1efb002453). **Livraison :** [V216](../LIVRAISON_BLOC1_V216_2026-12-22_1645.md).
- **Render :** commit exact `dfd8d498986de103adb12403a4c66d1efb002453` confirmé **LIVE**, déploiement `dep-dcl9m5k9v7es73a98gr0`.
- **Prochaine action :** pousser le comparatif vers des réserves encore plus contraintes et des chocs météo successifs pour mesurer la récupération. Aucun équilibrage sans validation explicite. Bloc 1 uniquement ; Bloc 2 fermé.

## Relevé horaire V216 — 22 décembre 2026, 16h45 (Europe/Paris)

Scénario comparatif 4 ans / 48 mois pour les trois factions, départ à 20 nourriture, 5 bois, 3 fibres, deux compagnons et tempête à chaque automne. 0 pénurie alimentaire, 0 mois sans nourrissage, santé finale 100. Le bois noir termine à 64,98 contre 34,61 pour bleue/Amazones, cohérent avec son bonus de production. 48/48 PASS. Classeur inchangé : 79,56 %, delta +0. Commit `dfd8d49` LIVE. Détails : [livraison V216](../LIVRAISON_BLOC1_V216_2026-12-22_1645.md).


---

## Relevé horaire V213 — 22 décembre 2026, 14h59 (Europe/Paris)

Le cycle complet avec compagnon est testé : sauvegarde/reprise en mission, retour, réaffectation du résident et de l'animal dans une nouvelle mission, puis seconde sauvegarde/reprise. 42/42 et 129/129 tests PASS. Classeur inchangé : 79,56 %, delta +0. Commit de test `ecca9f1` LIVE sur Render. Détails : [livraison V213](../LIVRAISON_BLOC1_V213_2026-12-22_1459.md).

---


## État courant — V212 · 22 décembre 2026 — 14h58 (Europe/Paris)

- **Cumul pondéré : 79,56 %** — classeur V86, onglet `Avancement détaillé` : 331 terminées, 19 en cours, 78 à faire, 428 tâches ; calcul `(331 + 19 × 0,5) / 428`.
- **Delta horaire : +0 point** — aucun statut du classeur modifié. Aucun pointillé de delta : aucune nouvelle clôture de tâche n’est prouvée.
- **Barre cumulée :** 77,34 % réalisé (#00D65A) · 4,44 % en cours (#008CFF) · 18,22 % à faire (#FFE600). Orange #FF7900 = difficulté ; rose #FF35A8 = critique.
- **Ventilation par bloc :** non calculable avec preuve, car le classeur ne relie pas explicitement et sans ambiguïté les tâches aux blocs.
- **Chantier V212 :** ajout d’un test de non-régression pour une expédition IA avec compagnon animal dont l’identifiant vaut numériquement `0`. La sérialisation puis la restauration préservent le type et la valeur de l’identifiant, la réservation réciproque et l’indisponibilité ; le retour libère le compagnon et supprime la mission une seule fois. L’audit d’intégrité reste sans anomalie.
- **Résultat moteur :** comportement existant confirmé ; aucun correctif moteur nécessaire. Aucun coefficient, seuil ou règle validée modifié. Le test ne vaut pas clôture d’une tâche du classeur.
- **Commit test :** [56e1464](https://github.com/arnorafter/jeu-schtroumpfs/commit/56e1464f0d20d67be8d38b8ae24c58daeaa469a4). **Livraison :** [V212](../LIVRAISON_BLOC1_V212_2026-12-22_1458.md).
- **CI :** [régressions affectations et repos #51075727329](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51075727329) = **128/128 PASS** ; [monthly identity #51075727880](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51075727880) = **41/41 PASS** ; 0 échec, 0 annulé, 0 ignoré. Le nouveau test apparaît dans les deux journaux.
- **Render :** commit de test exact `56e1464f0d20d67be8d38b8ae24c58daeaa469a4` confirmé **LIVE**, déploiement `dep-dcl83p0n74is73cuuilg`. Les commits documentaires de V212 déclenchent un déploiement distinct, à confirmer.
- **Tâches :** 331 terminées / 19 en cours / 78 à faire ; aucun statut modifié ce cycle.
- **Prochaine action :** couvrir le parcours équivalent d’une expédition lancée par le joueur : réservation du compagnon, sauvegarde/reprise, retour et libération sans double affectation. Bloc 1 uniquement ; Bloc 2 fermé.

---

## Relevé horaire V212 — 22 décembre 2026, 14h58 (Europe/Paris)

Test de sauvegarde/reprise d’une mission avec compagnon animal d’identifiant numérique zéro ajouté et exécuté dans les deux suites CI. La restauration conserve l’identifiant `0` et les réservations ; le retour libère correctement le compagnon. 128/128 et 41/41 tests PASS. Classeur inchangé : 79,56 %, delta +0 point. Commit `56e1464` LIVE sur Render. Détails : [livraison V212](../LIVRAISON_BLOC1_V212_2026-12-22_1458.md).



## État courant — V211 · 22 décembre 2026 — 14h18 (Europe/Paris)

- **Cumul pondéré : 79,56 %** — détail du classeur V86 : 331 terminées, 19 en cours, 78 à faire, 428 tâches. Le tableau de bord du classeur reste à 426 tâches / 329 terminées / 79,46 % ; écart conservé et documenté.
- **Delta : +0 point** — aucun statut du classeur n'a été changé. Aucun pointillé de progression globale acquis.
- **Barre :** 77,34 % réalisé (#00D65A) · 4,44 % en cours (#008CFF) · 18,22 % à faire (#FFE600) ; orange #FF7900 difficulté, rose #FF35A8 critique.
- **Travail V211 :** ajout d'un test de cycle expédition → retour → réaffectation. Il vérifie la suppression de la réservation résident au retour, la suppression de la mission, la réaffectation manuelle comme jardinier, le comptage unique dans le plafond de 60 % et l'absence d'anomalie à l'audit avant/après.
- **Résultat :** comportement existant confirmé ; aucun défaut moteur observé sur ce scénario, aucun changement de règle ni de coefficient.
- **Commit test :** [9ad0863](https://github.com/arnorafter/jeu-schtroumpfs/commit/9ad0863279e9c1d45bd42dd3ebb829bd573b2caa). **Livraison :** [V211](LIVRAISON_BLOC1_V211_2026-12-22_1418.md).
- **CI :** [monthly identity #51067284282](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51067284282) = **40/40 PASS** ; [régressions affectations et repos #51067284120](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51067284120) = **127/127 PASS** ; 0 échec dans les deux suites.
- **Render :** commit de test exact `9ad0863279e9c1d45bd42dd3ebb829bd573b2caa` confirmé **LIVE**, déploiement `dep-dcl7gq142hec739gg1c0`. La livraison et le relevé visuel déclenchent un déploiement documentaire distinct, à confirmer.
- **Ventilation par bloc :** non calculable avec correspondance explicite et non ambiguë dans le classeur.
- **Prochaine action :** couvrir le même cycle avec compagnon animal et sauvegarde/restauration pendant mission. Bloc 1 uniquement ; Bloc 2 fermé.

---

## Relevé horaire V211 — 22 décembre 2026, 14h18 (Europe/Paris)

Cycle d'expédition, retour et réaffectation vérifié par un test automatisé dédié. 40/40 tests monthly identity et 127/127 régressions affectations/repos réussis. Aucun correctif moteur nécessaire sur ce scénario. Classeur inchangé : 79,56 %, delta +0. Commit de test `9ad0863` LIVE sur Render. Détails : [livraison V211](LIVRAISON_BLOC1_V211_2026-12-22_1418.md).
## État courant — V210 · 22 décembre 2026 — 14h10 (Europe/Paris)

- **Cumul pondéré : 79,56 %** — vérifié dans `Suivi_avancement_Projet_Schtroumpfs_maj86.xlsx`, onglet `Avancement détaillé`, lignes 2 à 429 : 331 `Terminé`, 19 `En cours`, 78 `À faire`, soit 428 tâches ; calcul `(331 + 19 × 0,5) / 428`.
- **Réconciliation :** le tableau de bord du même classeur reste à 426 tâches et 329 terminées / 79,46 %. L'écart de deux tâches et de deux clôtures est conservé comme anomalie du tableau de bord ; le détail des 428 lignes est la référence de ce relevé. Aucun chiffre n'est transféré entre les onglets.
- **Delta horaire : +0 point** — aucun statut du classeur n'a été changé. Aucun pointillé de delta : aucun nouvel achèvement de tâche globale n'est prouvé.
- **Barre cumulée :** 77,34 % réalisé (#00D65A) · 4,44 % en cours (#008CFF) · 18,22 % à faire (#FFE600). Orange #FF7900 = difficulté ; rose #FF35A8 = critique.
- **Progression par bloc :** non calculable avec preuve, car le classeur ne donne pas une correspondance explicite et non ambiguë des tâches vers les blocs.
- **Chantier réalisé :** correction de `assignPerson()` dans `engine.js`. Un résident avec `id: 0` est maintenant retrouvé lorsque le sélecteur d'interface transmet `"0"`. Le chemin d'index numérique reste inchangé et les identités qui entrent en collision après normalisation restent refusées sans mutation.
- **Tests ajoutés :** affectation réussie via l'identifiant texte `"0"`, mois d'affectation conservé ; refus d'une collision `0` / `"0"`.
- **Commits :** moteur [90e59b7](https://github.com/arnorafter/jeu-schtroumpfs/commit/90e59b71029fa451d773b4f567508ced6b9db4cc) · tests [c22293a](https://github.com/arnorafter/jeu-schtroumpfs/commit/c22293ac70d41f1c6a4123f61c6a22b6d9b5d3f3) · tableau visuel [750eaa9](https://github.com/arnorafter/jeu-schtroumpfs/commit/750eaa9cd8f033915865a22fa77519036264cdaf) · livraison [V210](../LIVRAISON_BLOC1_V210_2026-12-22_1410.md).
- **CI :** [monthly identity #51065377436](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51065377436) terminée SUCCESS ; journal Node consulté : **39/39 PASS, 0 échec, 0 annulé**.
- **Render :** Static Site `jeu-schtroumpfs`, auto-deploy sur `develop/bloc1-v136`. Correctif et test V210 confirmés **LIVE** sur `c22293ac70d41f1c6a4123f61c6a22b6d9b5d3f3`, déploiement `dep-dcl7ceajc0ss73erglh0`. La mise à jour documentaire du tableau visuel et de cette livraison déclenche le déploiement suivant ; il sera vérifié avant de déclarer le dashboard à jour.
- **Tâches :** 331 terminées, 19 en cours, 78 à faire, 428 au total. Aucun changement de statut.
- **Prochaine action :** tester le cycle affectation → expédition → retour → réaffectation, en vérifiant la libération des réservations, l'affectabilité au mois de retour et le plafond de main-d'œuvre sans double comptage. Bloc 1 uniquement ; Bloc 2 fermé.

---

## État courant — V209 · 22 décembre 2026 — 08h08 (Europe/Paris)

- **Cumul pondéré : 79,56 %** — détail V86 : 331 terminées, 19 en cours, 78 à faire, 428 tâches. Le tableau de bord du classeur reste à 426 tâches / 79,46 % ; écart non réconcilié.
- **Delta : +0 point** — aucun statut du classeur modifié.
- **Correctif V209 — sélection du compagnon :** l'interface transmet l'identifiant animal via un attribut HTML, donc sous forme de chaîne. La sélection comparait cet identifiant en égalité stricte à la valeur du modèle. Pour un animal dont l'identifiant est numérique (par exemple 0), le compagnon ne pouvait pas être retrouvé/sélectionné. Les comparaisons de sélection, d'affichage du bouton et de départ d'expédition normalisent maintenant `id` / `animalId` en chaîne.
- **Test ajouté :** contrat d'interface couvrant la normalisation des identifiants numériques dans la carte et au lancement.
- **Commits :** interface [6f706a6](https://github.com/arnorafter/jeu-schtroumpfs/commit/6f706a6ea9597f14e6867795ab6e953de9241f07) · test [6257eee](https://github.com/arnorafter/jeu-schtroumpfs/commit/6257eee487521171a568ac11d7642a227a64a28b).
- **CI V208 :** exécution Bloc 1 sur le commit de test précédent en cours au dernier relevé. **CI V209 :** en attente de déclenchement / visibilité ; aucun PASS revendiqué pour V209.
- **Render :** moteur et test V208 déployés ou en cours de propagation ; V209 non confirmé LIVE au relevé.
- **Tâches :** 331 / 19 / 78 sur 428 (détail V86). Progression par bloc non calculable avec correspondance explicite.
- **Prochaine action :** valider V208/V209 en CI et Render, puis vérifier les autres identifiants hérités dans les interactions joueur. Bloc 1 uniquement.

---

## État courant — V208 · 22 décembre 2026 — 08h03 (Europe/Paris)

- **Cumul pondéré : 79,56 %** — référence détaillée V86 : 331 terminées, 19 en cours, 78 à faire, 428 tâches. Le tableau de bord du classeur reste à 426 tâches / 79,46 % ; écart non réconcilié.
- **Delta : +0 point** — aucun statut du classeur modifié ; aucune clôture artificielle.
- **Correctif V208 — interface joueur :** le retour d'une expédition joueur utilisait encore `if(m.animalId)` avant de libérer l'animal. Un compagnon dont l'identifiant vaut numériquement zéro restait donc réservé après le retour. Le contrôle utilise maintenant `m.animalId != null`, comme le moteur IA corrigé en V207.
- **Test ajouté :** contrat d'interface vérifiant explicitement le cas d'identifiant zéro dans `finishMission(m)`.
- **Commits :** interface [281b754](https://github.com/arnorafter/jeu-schtroumpfs/commit/281b754bf46215afd41613d4a0f34e7d33a42c84) · test [754cbbf](https://github.com/arnorafter/jeu-schtroumpfs/commit/754cbbf10f0a4381d08e5c07634834139fdac224).
- **CI V208 :** workflows pas encore visibles dans le relevé Actions à 08h03 ; aucune validation PASS annoncée pour ce SHA.
- **Render :** déploiement moteur `281b754` en cours ; commit test `754cbbf` en file d'attente. Dernier tableau visuel LIVE vérifié : V207.
- **Tâches :** 331 / 19 / 78 sur 428 (détail V86). Progression par bloc non calculable avec correspondance explicite dans le classeur.
- **Prochaine action :** attendre la validation du test V208 et du déploiement ; poursuivre l'audit des autres chemins de réservation et de retour, Bloc 1 uniquement.

---

## État courant — V207 · 22 décembre 2026 — 07h56 (Europe/Paris)

- **Cumul pondéré : 79,56 %** — référence détaillée V86 : 331 terminées, 19 en cours, 78 à faire, 428 tâches ; calcul (331 + 19 × 0,5) / 428. Le tableau de bord du classeur reste à 426 tâches / 79,46 % ; écart non résolu.
- **Delta : +0 point** — aucun statut du classeur n'a été modifié. Pas de pointillé de progression.
- **Barre :** 77,34 % réalisées (#00D65A) · 4,44 % en cours (#008CFF) · 18,22 % à faire (#FFE600).
- **Correctif moteur V207 :** le retour d'une expédition IA appelait la libération de l'animal uniquement si `mission.animalId` était truthy. Un animal d'identifiant numérique `0` restait donc réservé après le retour : `missionId` non effacé, disponibilité non restaurée et fatigue non appliquée. Condition remplacée par `mission.animalId != null`, qui distingue l'absence de valeur du zéro valide.
- **Test de régression ajouté :** scénario d'expédition IA terminée avec animal `id: 0`. Vérifie la libération, la disponibilité, la fatigue de retour, la suppression de mission et l'audit sans anomalie.
- **Commits :** moteur [2ee887b](https://github.com/arnorafter/jeu-schtroumpfs/commit/2ee887ba170780f31f35c43e5132a7e00b7bcb2b) · test [419b6f4](https://github.com/arnorafter/jeu-schtroumpfs/commit/419b6f4be460cf54f30ef09b4721cfd88ee6d923).
- **CI :** les deux workflows sur le SHA exact du test sont **queued** au relevé : [Bloc 1 #?](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50994550273) · [monthly identity](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50994550246). Aucun PASS annoncé avant fin.
- **Render :** moteur V207 en déploiement `build_in_progress` sur `2ee887b` ; test `queued` sur `419b6f4`. Le tableau de bord V206 reste le dernier visuel LIVE vérifié ; ne pas le présenter comme V207.
- **Tâches :** 331 / 19 / 78 sur 428 (détail V86) ; aucune clôture liée au code.
- **Progression par bloc :** non calculable avec preuve, car le classeur ne relie pas les tâches à un bloc sans ambiguïté.
- **Prochaine action :** contrôler CI et Render V207 ; poursuivre l'audit des autres chemins de retour/réservation animale, puis valider le cycle complet mission → retour → soins → production. Bloc 1 uniquement ; Bloc 2 fermé.

---

## Confirmation de déploiement — V206 · 22 décembre 2026 — 07h52 (Europe/Paris)

- Render a confirmé le commit du tableau de bord visuel `34f675613120705852abb70231b6ac6b88c5d07e` **LIVE**, déploiement `dep-dcl1s5jbc2fs73alsqcg`.
- Ce déploiement contient le tableau V206 et le relevé détaillé V206 ; le code moteur/test correspondant reste identifié par le commit `5188d929577665d9a0dfb15cdb678c627243ad05`, déjà confirmé LIVE au cycle.
- L'URL HTTPS a répondu inaccessible au vérificateur indépendant ; le statut LIVE est établi par Render et non par un contrôle visuel navigateur.

---

## État courant — V206 · 22 décembre 2026 — 07h52 (Europe/Paris)

- **Cumul pondéré : 79,56 %** — référence détaillée V86 : 331 terminées, 19 en cours, 78 à faire, 428 tâches ; calcul (331 + 19 × 0,5) / 428. L'onglet « Tableau de bord » du même classeur reste à 426 tâches / 79,46 % ; écart de deux tâches conservé explicitement.
- **Delta horaire : +0 point** — aucun statut du classeur n'a été modifié. Les corrections de code et tests ne sont pas assimilés à des tâches globales clôturées ; aucun pointillé de delta.
- **Barre cumulée :** 77,34 % réalisé (#00D65A) · 4,44 % en cours (#008CFF) · 18,22 % à faire (#FFE600). Orange #FF7900 = difficulté ; rose #FF35A8 = critique.
- **Progression par bloc :** non calculable avec preuve, car le classeur ne relie pas explicitement et sans ambiguïté les tâches aux blocs.
- **Chantier livré :** correction de `migrateLegacyMissionReservations()` : quand seule la fiche animal portait `missionId`, un identifiant numérique (notamment `0`) était converti en chaîne lors de la restauration de `mission.animalId`. Le moteur conserve maintenant le type original de l'identifiant tout en gardant les comparaisons normalisées. Test de régression ajouté pour vérifier `animal.id === 0`, `mission.animalId === 0` (type number), la réservation, l'indisponibilité et l'audit sans anomalie. Aucun coefficient, seuil ou règle de jeu modifié.
- **Commits :** moteur [87639f5](https://github.com/arnorafter/jeu-schtroumpfs/commit/87639f5998a9a4853682333e572b68baf73119b7) · test [5188d92](https://github.com/arnorafter/jeu-schtroumpfs/commit/5188d929577665d9a0dfb15cdb678c627243ad05) · livraison [V206](../LIVRAISON_BLOC1_V206_2026-12-22_0750.md).
- **Tests :** [monthly-identity — success](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50994219817) et [legacy-rest-regressions — success](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50994219838), tous deux sur le SHA exact `5188d929577665d9a0dfb15cdb678c627243ad05`. Les jobs Node.js sont terminés sans échec ; aucun nombre de tests n'est annoncé sans journal détaillé.
- **Render :** Static Site `jeu-schtroumpfs`, auto-deploy actif sur `develop/bloc1-v136`. Render confirme **LIVE** sur le SHA exact `5188d929577665d9a0dfb15cdb678c627243ad05`, déploiement `dep-dcl1rigo1q8c738mnjlg`. Les commits documentaires de ce relevé déclenchent leurs propres déploiements ; leur SHA LIVE sera vérifié séparément. L'ouverture indépendante de l'URL HTTPS a échoué côté vérificateur ; aucun test navigateur/iPhone réel revendiqué.
- **Tâches :** 331 terminées / 19 en cours / 78 à faire (détail V86) ; +0 clôture ce cycle.
- **Prochaine action :** poursuivre l'audit des réservations/libérations d'animaux sur missions et sauvegardes joueur/IA, puis valider le cycle mission → retour → repos/soins → production sans double affectation. Bloc 1 uniquement ; Bloc 2 fermé.

---

## État courant — V205 · 22 décembre 2026 — 07h50 (Europe/Paris)

- **Cumul pondéré : 79,56 %** — référence détaillée V86 : 331 terminées, 19 en cours, 78 à faire, 428 tâches ; calcul (331 + 19 × 0,5) / 428. Le tableau de bord général du même classeur affiche encore 426 tâches / 79,46 % ; écart conservé explicitement.
- **Delta : +0 point** — aucun statut du classeur n'a été clôturé dans ce cycle. Les correctifs et tests ne sont pas assimilés à des tâches terminées.
- **Barre :** 77,34 % réalisé (#00D65A) · 4,44 % en cours (#008CFF) · 18,22 % à faire (#FFE600). Orange #FF7900 difficulté ; rose #FF35A8 critique. Aucun pointillé de delta.
- **Progression par bloc :** non calculable avec preuve, car le classeur ne relie pas explicitement et sans ambiguïté les tâches aux blocs.
- **Chantier livré dans le code :** normalisation des identifiants d'animaux dans les affectations et libérations de mission. Le moteur accepte désormais une identité numérique stockée (ex. 0) lorsqu'elle arrive sous forme de chaîne depuis l'interface, et conserve aussi les anciens enregistrements qui utilisent `animalId` au lieu de `id`. La réservation et sa libération utilisent la même identité canonique ; aucune règle de jeu, aucun coefficient ni seuil validé n'a changé.
- **Commits :** moteur [f5f23fd](https://github.com/arnorafter/jeu-schtroumpfs/commit/f5f23fd036c44491a349531544dc36f118574b17) ; tests [0d83793](https://github.com/arnorafter/jeu-schtroumpfs/commit/0d83793a6ecec703cf611f81c5dc4d3c738ed1da).
- **Tests :** workflow Bloc 1 [#159](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50994094577) déclenché sur le commit de tests exact ; au relevé, job en attente (queued), donc aucun PASS revendiqué.
- **Render :** auto-déploiement du moteur [f5f23fd] en build_in_progress ; déploiement des tests [0d83793] queued. Le SHA LIVE demeure le précédent jusqu'à confirmation du nouveau déploiement.
- **Tâches :** 331 terminées / 19 en cours / 78 à faire (détail V86) ; +0 clôture ce cycle.
- **Prochaine action :** attendre et vérifier CI et Render ; si les tests passent, étendre les tests de bout en bout au parcours joueur mission → retour → soins/production et rapprocher les tâches détaillées du classeur avant toute clôture. Bloc 1 uniquement ; Bloc 2 fermé.

---

## État courant — V204 · 21 décembre 2026, 21h02 (Europe/Paris)

- **Cumul pondéré vérifié : 79,56 %** — classeur V86, onglet `Avancement détaillé` : 331 terminées, 19 en cours, 78 à faire, 428 tâches ; calcul `(331 + 19 × 0,5) / 428`.
- **Réconciliation :** l'onglet `Tableau de bord` du même classeur conserve 426 tâches / 79,46 %. Le détail des 428 lignes de tâches est la base de ce relevé ; l'écart de deux tâches est signalé, pas masqué.
- **Delta horaire : +0 point** — aucun statut du classeur modifié. Pas de pointillé de delta : aucune nouvelle tâche clôturée.
- **Barre cumulée :** 77,34 % réalisé (#00D65A) · 4,44 % en cours (#008CFF) · 18,22 % à faire (#FFE600). Orange #FF7900 = difficulté ; rose #FF35A8 = critique.
- **Progression par bloc :** non calculable avec preuve, car les tâches du classeur ne possèdent pas de correspondance explicite et non ambiguë avec les blocs de pilotage.
- **Chantier réellement réalisé :** correction dans `engine.js` du retour de l'identifiant du résident soigné : `||` remplacé par `??` afin de préserver `id: 0`. Test ciblé ajouté dans `monthly_duplicate_identity.test.js` : un soigneur résident `id: 0` est traité et `treatedPersonId` conserve exactement la valeur numérique zéro. Aucun coefficient, règle ou seuil modifié.
- **Commits :** moteur [3b0bafa](https://github.com/arnorafter/jeu-schtroumpfs/commit/3b0bafa9abb91da9530a4e39e86f5263d161b70b) · test [3efd570](https://github.com/arnorafter/jeu-schtroumpfs/commit/3efd5707f5d77bae1cca5a5fb33fe284127bf322).
- **Tests :** workflow mensuel [#31 — 33/33 PASS](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50886990671) sur le commit test exact ; suite Bloc 1 [#157 — 120/120 PASS](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50886982044) ; workflow mensuel moteur [#30](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50886981813) terminé success. Aucun échec signalé.
- **Render :** Static Site `jeu-schtroumpfs`, auto-deploy actif sur `develop/bloc1-v136`. Le commit de code `3efd570` est LIVE ; après publication du tableau de bord et de la livraison V204, Render a confirmé le commit documentaire `7736a87839dfaf07d2245738bfbe4edde9e53b1f` LIVE (déploiement `dep-dckoc6nn63js73dcda60`). Lecture indépendante du HTML HTTPS inaccessible au vérificateur ; aucun test navigateur/iPhone réel revendiqué.
- **Livraison :** [V204](../LIVRAISON_BLOC1_V204_2026-12-21_2102.md).
- **Tâches :** 331 terminées, 19 en cours, 78 à faire, 428 au total. Aucun changement de statut ; aucun point acquis.
- **Prochaine action :** poursuivre l'audit des retours de soins et des identifiants zéro dans les autres parcours de sauvegarde/restauration, sans changer les règles validées. Bloc 1 uniquement ; Bloc 2 fermé.

---

## État courant — V203 · 21 décembre 2026, 20h59 (Europe/Paris)

- **Cumul officiel : 79,46 %** — classeur de référence V86, onglet « Tableau de bord » : 329 terminées, 19 en cours, 78 à faire, 426 tâches ; calcul pondéré (329 + 19 × 0,5) / 426.
- **Delta de clôture : +0 point** — aucun statut du classeur n'a été modifié.
- **Barre cumulée :** 77,23 % réalisé (#00D65A) · 4,46 % en cours (#008CFF) · 18,31 % à faire (#FFE600). Orange #FF7900 = difficulté ; rose #FF35A8 = critique. Aucun pointillé de delta.
- **Progression par bloc :** non calculable avec preuve, faute de correspondance explicite non ambiguë dans le classeur.
- **Chantier réellement réalisé :** ajout d'un scénario dans `monthly_duplicate_identity.test.js` couvrant la migration legacy d'une réservation d'animal `id: 0` au sein d'une faction IA. Le test vérifie la conservation de zéro, le rétablissement du lien mission, l'indisponibilité de l'animal et l'absence d'incohérence après migration. Aucun code moteur, coefficient ou règle validée modifié.
- **Commit test :** [c0cf85b](https://github.com/arnorafter/jeu-schtroumpfs/commit/c0cf85bc3ce72f7279351f3140b7f09144b1efaa).
- **CI :** [GitHub Actions #29](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50886346867) terminée success sur le commit exact ; journal Node : **32/32 PASS, 0 échec**.
- **Render :** Static Site `jeu-schtroumpfs`, auto-deploy actif sur `develop/bloc1-v136`. Le commit de suivi `50400d0` est LIVE ; le dernier commit visuel `17dcfd1` était en `build_in_progress` au contrôle de 20h59. Aucun test navigateur/iPhone revendiqué.
- **Livraison :** [V203](../LIVRAISON_BLOC1_V203_2026-12-21_2058.md).
- **Tâches du classeur :** 329 terminées, 19 en cours, 78 à faire, 426 au total. Aucun changement de statut ; aucun point de progression acquis.
- **Prochaine action :** confirmer le dernier SHA Render du tableau de bord, puis poursuivre les scénarios de sauvegarde/reprise des missions IA sans double affectation. Bloc 1 prioritaire ; Bloc 2 fermé.

---

## État courant — V203 · 21 décembre 2026, 20h58 (Europe/Paris)

- **Cumul officiel : 79,46 %** — classeur de référence V86, onglet « Tableau de bord » : 329 terminées, 19 en cours, 78 à faire, 426 tâches ; calcul pondéré (329 + 19 × 0,5) / 426.
- **Delta de clôture : +0 point** — aucun statut du classeur n'a été modifié.
- **Barre cumulée :** 77,23 % réalisé (#00D65A) · 4,46 % en cours (#008CFF) · 18,31 % à faire (#FFE600). Orange #FF7900 = difficulté ; rose #FF35A8 = critique. Aucun pointillé de delta.
- **Progression par bloc :** non calculable avec preuve, faute de correspondance explicite non ambiguë dans le classeur.
- **Chantier réellement réalisé :** ajout d'un scénario dans `monthly_duplicate_identity.test.js` couvrant la migration legacy d'une réservation d'animal `id: 0` au sein d'une faction IA. Le test vérifie la conservation de zéro, le rétablissement du lien mission, l'indisponibilité de l'animal et l'absence d'incohérence après migration. Aucun code moteur, coefficient ou règle validée modifié.
- **Commit test :** [c0cf85b](https://github.com/arnorafter/jeu-schtroumpfs/commit/c0cf85bc3ce72f7279351f3140b7f09144b1efaa).
- **CI :** [GitHub Actions #29](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50886346867) déclenchée sur le commit exact ; statut **queued** à 20h58. Aucun PASS revendiqué.
- **Render :** Static Site `jeu-schtroumpfs`, auto-deploy actif sur `develop/bloc1-v136`. Déploiement du commit `c0cf85b` en `build_in_progress` ; pas encore LIVE. Ne pas considérer le site à jour avant confirmation du SHA.
- **Livraison :** [V203](../LIVRAISON_BLOC1_V203_2026-12-21_2058.md).
- **Tâches du classeur :** 329 terminées, 19 en cours, 78 à faire, 426 au total. Aucun changement de statut ; aucun point de progression acquis.
- **Prochaine action :** contrôler le workflow #29 et le SHA Render LIVE, puis étendre les tests de migration et de réservation aux sauvegardes IA sans double affectation. Bloc 1 prioritaire ; Bloc 2 fermé.

---

## État courant — V202 · 21 décembre 2026, 14h40 (Europe/Paris)

- **Cumul officiel : 79,46 %** — classeur de référence V86, onglet « Tableau de bord » : 329 terminées, 19 en cours, 78 à faire, 426 tâches ; calcul pondéré (329 + 19 × 0,5) / 426.
- **Delta horaire : +0 point** — aucun statut du classeur n'a été modifié.
- **Barre cumulée :** 77,23 % réalisé (#00D65A) · 4,46 % en cours (#008CFF) · 18,31 % à faire (#FFE600). Orange #FF7900 = difficulté ; rose #FF35A8 = critique. Aucun pointillé de delta.
- **Progression par bloc :** non calculable avec preuve, faute de correspondance explicite non ambiguë dans le classeur.
- **Travail réellement livré :** correction ciblée des identifiants `0` dans l'audit et la migration des réservations d'animaux, les diagnostics de réservation orpheline et la création de résidents. Les sélections d'identifiants utilisent désormais la sémantique nullish ; une collision entre `0` et un identifiant déjà utilisé reçoit un suffixe.
- **Tests :** GitHub Actions mensuelle [#28](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50813788453), commit exact `9558d31`, **31/31 PASS, 0 échec**. Les quatre cas V202 et le complément moteur `11fd5c5` sont présents dans le checkout testé ; le journal Node confirme 31 tests, 31 pass, 0 fail.
- **Commits :** moteur [786cc03](https://github.com/arnorafter/jeu-schtroumpfs/commit/786cc03ecbf95844c289b9b9f5664e621bbea9f4) et [11fd5c5](https://github.com/arnorafter/jeu-schtroumpfs/commit/11fd5c57869ddf96e00026d9d52914f78d4c6177) ; tests [b6a018f](https://github.com/arnorafter/jeu-schtroumpfs/commit/b6a018f0d7909b7e4b1aba43c03b050665859c82) ; livraison [V202](../LIVRAISON_BLOC1_V202_2026-12-21_1440.md).
- **CI :** [exécution mensuelle #28](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50813788453) terminée success, **31/31 PASS, 0 échec**, checkout du commit exact `9558d31` ; le log confirme Node 31 tests / 31 pass / 0 fail. Le run complet Bloc 1 #154 (120/120) et l'ancienne suite identités #24 (27/27) restent des preuves distinctes antérieures.
- **Render :** Static Site `jeu-schtroumpfs`, auto-deploy actif sur `develop/bloc1-v136`. Dernier commit confirmé **LIVE** : `fc355fe00a3048a23f92cbd82ab6c409f0731738` (`dep-dckiqeqi4fis73888qsg`). Les derniers commits de suivi sont en auto-déploiement ; ne pas les considérer LIVE avant confirmation du SHA. La lecture HTTPS indépendante a échoué ; aucun test visuel navigateur/iPhone revendiqué.
- **Tâches du classeur :** 329 terminées, 19 en cours, 78 à faire, 426 au total. Aucun changement de statut ; aucun point de progression acquis.
- **Prochaine action :** vérifier le SHA Render après le dernier complément documentaire, puis continuer l'audit des réservations IA et du cycle mission → retour → repos/soins → production. Bloc 1 prioritaire ; Bloc 2 fermé.
- **Preuve détaillée :** [Livraison V202](../LIVRAISON_BLOC1_V202_2026-12-21_1440.md).

---



- **Cumul officiel : 79,46 %** — classeur de référence V86, onglet « Tableau de bord » : 329 terminées, 19 en cours, 78 à faire, 426 tâches ; calcul pondéré (329 + 19 × 0,5) / 426.
- **Delta horaire : +0 point** — aucun statut du classeur n'a été modifié.
- **Barre de statuts :** 77,23 % réalisé (#00D65A) · 4,46 % en cours (#008CFF) · 18,31 % à faire (#FFE600). Orange #FF7900 = difficulté ; rose #FF35A8 = critique. Aucun pointillé de delta.
- **Progression par bloc :** non calculable avec preuve, faute de correspondance explicite non ambiguë dans le classeur de référence.
- **Travail réellement livré :** correction de l'identité numérique zéro dans `engine.js`. Les contrôles `id || personId` / `if (!id)` perdaient `id: 0` ; ils utilisent désormais une vérification nullish afin de préserver zéro et de détecter la collision `0` / `"0"`. Deux tests déterministes couvrent l'affectation manuelle et la déduplication mensuelle.
- **Commits :** moteur [53192da](https://github.com/arnorafter/jeu-schtroumpfs/commit/53192da696f0f498772ccafb0064c3d381a68349) ; tests [7a63a80](https://github.com/arnorafter/jeu-schtroumpfs/commit/7a63a809752b66f4c4f552da6bfcbecd00feef74) ; note [V201](LIVRAISON_BLOC1_V201_2026-12-21_1340.md).
- **Tests terminés :** GitHub Actions Bloc 1 #154 : **120/120 PASS, 0 échec** ; identité mensuelle #24 : **27/27 PASS, 0 échec**. Les journaux de jobs confirment les totaux et les nouveaux sous-tests.
- **Render :** Static Site `jeu-schtroumpfs`, auto-deploy actif sur `develop/bloc1-v136`. Le commit de test `7a63a809752b66f4c4f552da6bfcbecd00feef74` est LIVE (déploiement `dep-dckhslpj1cos73fmgvgg`). Les commits de suivi et d'index doivent être vérifiés après publication.
- **Prochaine action :** poursuivre l'audit des identifiants zéro/chaînes dans les migrations de sauvegarde et les réservations de mission, puis tester le retour vers repos/soins/production sans double affectation. Bloc 1 prioritaire ; Bloc 2 fermé.
- **Limites :** aucun test navigateur/iPhone réel ni lecture indépendante du contenu HTTPS revendiqué. Le classeur n'a pas été modifié.

---

## État courant — V200 · 21 décembre 2026, 12h40 (Europe/Paris)

- **Cumul officiel : 79,46 %** — classeur de référence V86, onglet « Tableau de bord » : 329 terminées, 19 en cours, 78 à faire, 426 tâches ; calcul pondéré (329 + 19 × 0,5) / 426.
- **Delta horaire : +0 point** — aucun statut du classeur n'a été modifié.
- **Barre cumulée :** 77,23 % réalisé (#00D65A) · 4,46 % en cours (#008CFF) · 18,31 % à faire (#FFE600). Orange #FF7900 = difficulté ; rose #FF35A8 = critique. Aucun pointillé de delta.
- **Progression par bloc :** non calculable avec preuve, faute de correspondance explicite non ambiguë dans le classeur.
- **Travail livré :** correction de `assignPerson()` pour comparer les identifiants de résidents après normalisation et bloquer le doublon numérique/texte (7 / "7") lors d'une affectation manuelle. Test ajouté : refus `duplicate_identity`, métiers inchangés.
- **Commits :** moteur [5260b6c](https://github.com/arnorafter/jeu-schtroumpfs/commit/5260b6c02d81a33cc8dc6a109046cd2009e1f063) ; test [a0a97c4](https://github.com/arnorafter/jeu-schtroumpfs/commit/a0a97c41a2551ab338b3fe92567037943f668936) ; livraison [V200](LIVRAISON_BLOC1_V200_2026-12-21_1240.md).
- **Tests terminés :** GitHub Actions Bloc 1 #153 : **120/120 PASS, 0 échec** ; identité mensuelle #22 : **25/25 PASS, 0 échec**. Journaux des deux jobs consultés.
- **Render :** Static Site `jeu-schtroumpfs`, auto-deploy actif sur `develop/bloc1-v136`. Les déploiements du correctif et du test ont été remplacés par les commits de suivi. Le dernier commit visuel doit être confirmé LIVE après publication de ce relevé. Pas de test navigateur/iPhone ni de lecture indépendante HTTPS revendiqués.
- **Prochaine action :** contrôler le dernier SHA Render LIVE, puis étendre l'audit aux chemins de restauration et d'affectation de mission. Bloc 1 prioritaire ; Bloc 2 fermé.

---

## État courant — V199 · 21 décembre 2026, 12h40 (Europe/Paris)

- **Cumul officiel : 79,46 %** — classeur de référence V86, onglet « Tableau de bord » : 329 terminées, 19 en cours, 78 à faire, 426 tâches. Calcul pondéré : (329 + 19 × 0,5) / 426.
- **Delta horaire : +0 point** — aucun statut du classeur n'a été modifié. Le correctif et les tests ne sont pas assimilés à une clôture de tâche.
- **Barre cumulée :** 77,23 % réalisé (#00D65A) · 4,46 % en cours (#008CFF) · 18,31 % à faire (#FFE600). Orange #FF7900 = difficulté ; rose #FF35A8 = critique. Aucun pointillé de delta.
- **Progression par bloc :** non calculable avec preuve, car le classeur ne fournit pas de correspondance explicite non ambiguë vers les blocs.
- **Travail réellement livré :** correction de `assignPerson()` : comparaison normalisée des identifiants de résidents, pour empêcher qu'un doublon numérique/texte (7 / "7") contourne le garde-fou d'affectation manuelle. Test déterministe ajouté : affectation refusée, métiers inchangés.
- **Commits :** moteur [5260b6c](https://github.com/arnorafter/jeu-schtroumpfs/commit/5260b6c02d81a33cc8dc6a109046cd2009e1f063) ; test [a0a97c4](https://github.com/arnorafter/jeu-schtroumpfs/commit/a0a97c41a2551ab338b3fe92567037943f668936) ; note [V199](LIVRAISON_BLOC1_V199_2026-12-21_1240.md).
- **Tests :** Bloc 1 #153 [en cours](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50792687662) ; identité mensuelle #22 [en attente](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50792698466). Aucun PASS revendiqué avant achèvement.
- **Render :** commit moteur `5260b6c` LIVE (`dep-dckh0ggn74is73a4m2k0`) ; commit test `a0a97c4` en build (`dep-dckh0hlt4t2c7394l4p0`). Site configuré en auto-deploy sur `develop/bloc1-v136`. Lecture indépendante du contenu HTTPS et test navigateur/iPhone non réalisés.
- **Prochaine action :** confirmer les deux workflows et le déploiement du commit test, puis poursuivre les contrôles d'identité/réservation lors des affectations et restaurations. Bloc 1 prioritaire ; Bloc 2 fermé.

---

# La Forêt Schtroumpfante — tableau de bord

Dernier relevé : **21 décembre 2026 — 10h40 (Europe/Paris)**  
Branche : `develop/bloc1-v136`  
Projet : Bloc 1 — Personnages et économie. Bloc 2 fermé.

## État courant — V196

- **Cumul : 79,56 %** — registre détaillé V86 : 331 terminées, 19 en cours, 78 à faire, 428 lignes.
- **Delta horaire : +0 point** — aucun statut du classeur modifié.
- **Histogramme :** 77,34 % réalisé (#00D65A) · 4,44 % en cours (#008CFF) · 18,22 % à faire (#FFE600). Orange #FF7900 = difficulté ; rose #FF35A8 = critique. Aucun pointillé de delta.
- **Par bloc :** non calculable avec preuve, faute de correspondance explicite des tâches vers les blocs.
- **Chantier réellement livré :** assertion de non-régression dans `seasonal_stress_resilience.test.js` : les six stocks (nourriture, bois, fibres, pierre, médicaments, outils) sont identiques avant sauvegarde et après restauration, pour chaque faction et chaque graine.
- **Couverture :** 4 graines × 3 factions = 12 états sauvegardés ; 6 ressources comparées par état.
- **Commit :** test [2f5ad82](https://github.com/arnorafter/jeu-schtroumpfs/commit/2f5ad82dfdf79327c84cae32dd006ae4cf985374).
- **Tests :** GitHub Actions [#149](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50772279275) : **117/117 PASS, 0 échec**, checkout du commit test exact `2f5ad82` ; le journal confirme le nouveau scénario.
- **Render :** auto-deploy actif. Test `2f5ad82` LIVE (`dep-dckf86cs728c73crc5l0`), livraison `3cdbb94` LIVE (`dep-dckf8b0n74is73a27aog`). HEAD visuel `1208d1f` en `build_in_progress` (`dep-dckf8bst0k6s73ehofgg`) au dernier contrôle ; pas encore déclaré LIVE.
- **Preuve :** [Livraison V196](LIVRAISON_BLOC1_V196_2026-12-21_1040.md).
- **Prochaine action :** confirmer la CI, puis tester la conservation des réservations et des stocks lors d'une sauvegarde au milieu d'une mission et de sa reprise. Bloc 1 prioritaire ; Bloc 2 fermé.

---

Dernier relevé : **21 décembre 2026 — 09h44 (Europe/Paris)**  
Branche : `develop/bloc1-v136`  
Projet : Bloc 1 — Personnages et économie. Bloc 2 fermé.

## Relevé horaire V195 — 21 décembre 2026, 09h44 (Europe/Paris)

- **Cumul : 79,56 %** — registre détaillé V86 : 331 terminées, 19 en cours, 78 à faire, 428 lignes.
- **Delta horaire : +0 point** — aucun statut du classeur modifié. La ligne 105 reste « À faire ».
- **Histogramme :** 77,34 % réalisé (#00D65A) · 4,44 % en cours (#008CFF) · 18,22 % à faire (#FFE600). Orange #FF7900 difficulté ; rose #FF35A8 critique. Aucun pointillé de delta.
- **Par bloc :** non calculable avec preuve, faute de correspondance explicite des tâches vers les blocs.
- **Chantier réellement livré :** contrôle de la comptabilité mensuelle du bois et des fibres dans `seasonal_stress_resilience.test.js`. Chaque mois, pour chaque faction, le test compare le stock réel à stock initial + production − entretien, avec les plafonds existants.
- **Périmètre simulé :** 4 graines × 3 factions × 120 mois = 1 440 mois-village ; 720 mois de tempête.
- **Commit :** test [941b3ea](https://github.com/arnorafter/jeu-schtroumpfs/commit/941b3ea010f3a47c097349e1f9e570d0c6ac89f0).
- **Tests :** GitHub Actions [#148 — 117/117 PASS, 0 échec](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50762607504). Aucun changement moteur, coefficient ou règle validée.
- **Render :** LIVE sur le commit `941b3ea010f3a47c097349e1f9e570d0c6ac89f0`, déploiement `dep-dcked2gm7kps73am2l00`. Le contenu HTTPS n'a pas pu être relu indépendamment ; aucun test navigateur/iPhone revendiqué.
- **Prochaine action :** poursuivre les invariants de stocks et d'entretien sur plusieurs années, puis vérifier les effets sur la démographie et la production. Bloc 1 prioritaire ; Bloc 2 fermé.
- **Preuve :** [Livraison V195](LIVRAISON_BLOC1_V195_2026-12-21_0944.md).

## Rectification V194 — référence du classeur V86 (21 décembre 2026, 09h40 Europe/Paris)

- **Source vérifiée :** fichier original de la Bibliothèque `Suivi_avancement_Projet_Schtroumpfs_maj86.xlsx`, onglet `Avancement détaillé`, 428 lignes de tâches (lignes 2 à 429).
- **Comptage exact des statuts dans ces 428 lignes :** 331 « Terminé », 19 « En cours », 78 « À faire ». La ligne 105, « Tester sauvegarde, reprise et stabilité », est toujours **À faire** dans le classeur original.
- **Correction de V193 :** la clôture de la ligne 105 n'est pas répercutée dans le classeur de référence et ne peut donc pas être comptée. Le total 332/19/77 et les 79,79 % publiés dans V193 sont retirés de l'état courant ; le rapport V193 est conservé comme historique, sans écrasement.
- **Cumul recalculé depuis le registre détaillé :** `(331 + 19 × 0,5) / 428 = 79,56 %`. Répartition : 77,34 % réalisé (#00D65A), 4,44 % en cours (#008CFF), 18,22 % à faire (#FFE600). Orange #FF7900 = difficulté ; rose #FF35A8 = critique.
- **Delta horaire : +0 point** — aucune tâche du classeur n'a été changée pendant ce cycle. Le +0,10 point par rapport aux 79,46 % du tableau de bord V86 provient uniquement du recalage sur les 428 lignes détaillées au lieu des 426 agrégées ; ce n'est pas une nouvelle clôture.
- **Par bloc :** non calculable avec preuve, car les lignes du classeur ne fournissent pas de correspondance explicite et non ambiguë avec les blocs de pilotage.
- **Travail du cycle :** correction du tableau de bord de suivi pour qu'il reflète le registre réel, sans modifier le classeur original ni les règles du jeu. Aucun changement moteur ni test nouveau revendiqué.
- **GitHub :** branche `develop/bloc1-v136`. Avant ce relevé, le dernier commit était `a23494fb353e9490bffc51dabd8618b03116637b`.
- **CI :** la dernière preuve antérieure reste GitHub Actions #147, 117/117 PASS ; aucun nouveau workflow n'a été exécuté dans ce cycle.
- **Render :** Static Site `jeu-schtroumpfs`, auto-deploy actif. Avant ce relevé, Render confirmait LIVE sur `a23494fb353e9490bffc51dabd8618b03116637b`. Le nouveau commit de suivi doit être contrôlé après publication. L'ouverture HTTP indépendante du tableau de bord n'a pas été accessible ; aucun rendu navigateur/iPhone n'est revendiqué.
- **Prochaine action :** reprendre le chantier technique de robustesse des ressources et de l'entretien sur plusieurs années, avec un test déterministe reproductible avant toute modification moteur. Bloc 1 uniquement ; Bloc 2 fermé.

## Livraison V193 — clôture de la sauvegarde et reprise (21 décembre 2026, 09h00 Europe/Paris)

- **Tâche clôturée : ligne 105 — « Tester sauvegarde, reprise et stabilité ».** Elle passe de « À faire » à « Terminé » après raccordement des tests de stockage au vrai contrat du prototype web.
- Diagnostic : deux tests présents dans le dépôt attendaient une API `requestPersistentStorage` absente du moteur publié et un cache PWA v65, alors que le code réel utilise `writeSaveToStorage` / `readSaveFromStorage` et le cache v40. Ces tests obsolètes n'étaient pas dans le workflow principal.
- Correctif : tests réécrits sur le contrat actuel ; contrôle des écritures/lectures, état complet, sauvegarde précédente préservée en cas d'erreur, erreurs quota/sécurité, boutons Enregistrer/Charger et ressources PWA.
- Les contrôles existants de réservations d'habitants et d'animaux, missions, projets communs et cycles de mission restent dans la même suite.
- GitHub Actions [exécution #147](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50755806095) : **117/117 PASS, 0 échec**.
- Commits : test moteur `0e64c4a`, test interface `08c5d6f`, workflow `6ad6a08`.
- **Réconciliation du registre :** l'onglet « Avancement détaillé » du classeur V86 contient 428 lignes de tâches, alors que son tableau de bord n'en comptait que 426 et omettait deux tâches déjà terminées. Avant clôture : 331 terminées, 19 en cours, 78 à faire. Après clôture : **332 terminées, 19 en cours, 77 à faire sur 428**.
- Avancement pondéré corrigé : **79,79 %** = (332 + 19 × 0,5) / 428. Delta depuis le recomptage détaillé : **+0,23 point**, une tâche clôturée.
- Le rapport V134 annonçant 333/18/77 est conservé comme déclaration distincte, car son registre ligne par ligne n'est pas disponible pour justifier les changements.
- Les tests physiques iPhone/ordinateur restent ouverts ; aucun test navigateur ou appareil réel n'est revendiqué.
- Preuve : [LIVRAISON_BLOC1_V193_2026-12-21_0900.md](./LIVRAISON_BLOC1_V193_2026-12-21_0900.md).
- Prochaine priorité : réconcilier la source web V86 avec la livraison V134 sans fusion aveugle, puis traiter les tâches actives de développement une par une. Bloc 1 uniquement ; Bloc 2 fermé.

## Complément de validation V192 — 21 décembre 2026, 08h44 (Europe/Paris)

- GitHub Actions [#145](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50753392497) : **106/106 PASS, 0 échec** ; [#146](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50753402743) : **108/108 PASS, 0 échec**.
- Render : déploiement précédent `dep-dckdhc7e40os73f731kg` LIVE sur `c56802cc579709733cc3db1d5fdacc8ff055de25` au contrôle. Le nouveau relevé documentaire déclenche son propre auto-déploiement, à vérifier.
- Cumul V86 : **79,46 %** — 329 terminées, 19 en cours, 78 à faire sur 426 ; **delta +0 point**. Histogramme : 77,23 % vert, 4,46 % bleu, 18,31 % jaune. Aucun statut de tâche modifié ; ventilation par bloc non calculable.
- Aucun test navigateur/iPhone réel. L'ouverture HTTPS indépendante n'a pas abouti ; le statut Render et le SHA sont les preuves de déploiement disponibles.
- Prochaine action : étendre les simulations aux réserves, à l'entretien des bâtiments, au renouvellement des habitants et à la météo saisonnière. Bloc 1 uniquement ; Bloc 2 fermé.
- Preuve : [LIVRAISON_BLOC1_V192_2026-12-21_0844.md](./LIVRAISON_BLOC1_V192_2026-12-21_0844.md).


## Livraison V191 — simulation autonome des trois factions (21 décembre 2026, 08h42)

- **Simulation déterministe de 36 mois par faction** : bleue, noire et Amazones. La boucle teste l'affectation IA, l'économie mensuelle, les chantiers spécialisés et les contraintes de main-d'œuvre.
- **Résultat par faction :** 1 infirmerie, 1 atelier et 1 tour de guet construits ; 8 mois de chantier avancés ; aucune pénurie alimentaire ; aucun stock négatif ; respect du plafond de 60 % de travailleurs actifs.
- **Production d'outils après construction des ateliers :** 6,75 pour la faction bleue, 6,49 pour la noire et 6,47 pour les Amazones sur les 36 mois simulés.
- Deux tests complémentaires contrôlent la boucle mensuelle de l'interface : démarrage/avancement des bâtiments après l'économie, nombre réel de bâtisseurs, journalisation des pauses et achèvements.
- GitHub Actions [exécution #145](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50753392497) : **106/106 PASS, 0 échec**.
- Le commit de tests `e94a284d532924922546d33228cb63492e2b46ae` a été publié sur Render. Après publication des documents, le déploiement final `dep-dckdh2235qos73csfh4g` est confirmé **LIVE** sur le commit `1ef2229e9e6084a0dafd4dbe0c0e38187721477d`.
- Cumul officiel : **79,46 %**, 329 terminées, 19 en cours, 78 à faire sur 426 ; **delta +0 point**. Aucun paramètre validé modifié ; aucune tâche du classeur clôturée sans correspondance vérifiable.
- Preuve : [LIVRAISON_BLOC1_V191_2026-12-21_0842.md](./LIVRAISON_BLOC1_V191_2026-12-21_0842.md).
- Prochaine action : prolonger les simulations pour contrôler l'entretien des bâtiments, les réserves de bois/fibres/pierres, le renouvellement des habitants et la résilience aux saisons difficiles. Bloc 1 uniquement ; Bloc 2 fermé.

## Livraison V190 — développement autonome des bâtiments IA (21 décembre 2026, 08h31)

- Les villages IA savent désormais démarrer et terminer un atelier, une infirmerie, une tour de guet ou une maison selon leurs besoins et leurs ressources.
- Coûts et durées inchangés par rapport au joueur : atelier 8 bois/4 pierres, 3 mois, 1 bâtisseur ; infirmerie 7 bois/3 fibres, 3 mois, 1 bâtisseur ; tour de guet 6 bois/5 pierres, 2 mois, 1 bâtisseur ; maison 8 bois/4 fibres, 2 mois, 2 bâtisseurs.
- Les chantiers sont uniques, réservent les matériaux au lancement et s'arrêtent si le nombre de bâtisseurs actifs requis n'est pas atteint. Les ateliers IA affectent ensuite un artisan pour produire les outils avec les rendements déjà existants.
- La priorité de garde est conservée. Aucun coût, durée, seuil de travail ou coefficient validé n'a été changé.
- GitHub Actions [exécution #144 — 105/105 PASS, 0 échec](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50751838650). Workflow complémentaire [monthly identity #19 — success](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50751838213).
- Render LIVE sur le commit moteur `a1a8c749016a05a1d3ac005dd5f01ae6829510b0`, déploiement `dep-dckdb80473hc73dus7p0`.
- Cumul officiel : **79,46 %**, 329 terminées, 19 en cours, 78 à faire sur 426 ; **delta +0 point**. Pas de tâche du classeur clôturée sans correspondance vérifiable.
- Preuve : [LIVRAISON_BLOC1_V190_2026-12-21_0831.md](./LIVRAISON_BLOC1_V190_2026-12-21_0831.md).
- Prochaine action : simulation pluriannuelle des trois factions pour mesurer la construction autonome, l'entretien des bâtiments, les besoins médicaux, la sécurité, l'atelier et les réserves. Bloc 1 uniquement ; Bloc 2 fermé.

## Livraison V151 — cycle diplomatique (20 décembre 2026, 19h12)

- Nouveau test d'intégration : contacts réciproques, traités et expiration, troc, aide mutuelle, projet commun et pont partagé, sauvegarde/relecture de l'historique.
- GitHub Actions [exécution #23 — 32 tests réussis, 0 échec](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50661454744).
- Render LIVE sur le commit `46ad3c8a19a60bb2e3f34a33f4cd2d8f6800563d`.
- Cette livraison teste les mécanismes existants ; elle ne modifie pas les règles du moteur. La boucle diplomatique autonome reste à intégrer à la simulation multi-annuelle.
- Rapport : [LIVRAISON_BLOC1_V151_2026-12-20_1912.md](./LIVRAISON_BLOC1_V151_2026-12-20_1912.md).

## Avancement global

**79,56 % — registre détaillé V86, 428 tâches** — delta horaire : **+0 point**. Le recalage de +0,10 point par rapport au tableau de bord agrégé (426 tâches) vient des deux lignes supplémentaires du registre détaillé, pas d'une tâche nouvellement clôturée.

Barre segmentée par statut : **77,34 % réalisé** (#00D65A) · **4,44 % en cours** (#008CFF) · **18,22 % à faire** (#FFE600). Orange #FF7900 = difficulté · Rose #FF35A8 = critique. Le cumul pondéré compte les tâches en cours à 50 %.

| Registre de référence V86 — onglet Avancement détaillé | Nombre |
|---|---:|
| Tâches terminées | 331 |
| Tâches en cours | 19 |
| Tâches à faire | 78 |
| Total | 428 |

La ligne 105 (« Tester sauvegarde, reprise et stabilité ») reste « À faire » dans le classeur original. La clôture annoncée en V193 n'est donc pas intégrée au cumul courant. Les pourcentages par bloc ne sont pas publiés : la correspondance explicite des lignes vers les blocs n'est pas vérifiable.

## Dernière livraison technique

- **V170 : protection des réserves dans la progression mensuelle des projets communs.** Le contrôle commun protège 12 bois et 8 fibres pour chaque participant pendant la contribution initiale et les étapes en cours.
- Un projet qui ne peut plus financer une étape sans franchir ces réserves est mis en pause sans débit ni progression.
- GitHub Actions [exécution #103 — completed / success](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50677310141). Deux nouveaux tests déterministes couvrent les deux participants et les deux ressources.
- Correctif moteur : [d22716b](https://github.com/arnorafter/jeu-schtroumpfs/commit/d22716b7578b0b0f1b9424281c5caf03d4fab6ac) ; tests : [13bcbb6](https://github.com/arnorafter/jeu-schtroumpfs/commit/13bcbb66e8ba95cb7811f15d5ba9e025202897ee).
- Preuve : [Livraison V170](LIVRAISON_BLOC1_V170_2026-12-20_2140.md).
- Aucun seuil, coût, coefficient ou règle validée modifié.

## Chantier en cours

Audit des autres chemins de progression et de contribution des projets communs, puis vérification des réserves dans les flux joueur/IA. Bloc 1 reste prioritaire ; Bloc 2 reste fermé.

## Historique horaire

| Date/heure | Avancement | Delta | Livrable / preuve |
|---|---:|---:|---|
| 20/12/2026 13h45 | 79,56 % | +0 pt | V142, 6/6 tests, [commit](https://github.com/arnorafter/jeu-schtroumpfs/commit/530b43cac37320cfb777f456225cb2ea799f659b) |
| 20/12/2026 14h40 | 79,56 %* | +0 pt | Audit moteur et contrôles d'accès GitHub/Render ; aucune tâche du classeur clôturée |

Les relevés suivants doivent être ajoutés à la fin de ce tableau sans supprimer les entrées historiques.


## Relevé horaire — 20 décembre 2026, 14h40

- **Cumul :** 79,56 %* (dernier chiffre de V87, conservé sans recalcul).
- **Delta :** +0 point ; aucune tâche du classeur n'a été validée comme terminée pendant ce cycle.
- **Tâches :** 331 terminées, 19 en cours, 78 à faire — chiffres du registre V87, non revalidés par une nouvelle version du classeur.
- **Par bloc :** non publié ; la ventilation réelle par bloc n'est pas disponible dans les éléments vérifiés.
- **Chantier commencé :** audit des affectations individuelles et de la production mensuelle dans `engine.js`. Le contrôle du code confirme la normalisation des anciens métiers, le filtrage des personnes en mission et la détection des identités dupliquées ; aucune correction sûre n'a été isolée sans les tests sources.
- **Tests :** les 6/6 de V142 restent une preuve historique, pas un test exécuté dans ce cycle.
- **Render :** non vérifiable dans ce cycle : l'intégration Render n'a retourné aucun service et l'ouverture HTTP du site n'a pas fourni de réponse exploitable. Aucun statut LIVE ni commit déployé n'est revendiqué.
- **Prochaine action :** retrouver le classeur de référence et le jeu de tests exacts dans la branche, puis exécuter une régression ciblée avant toute modification du moteur.

\* Le 79,56 % est un chiffre historique du classeur V87 fourni dans la conversation ; il n'est pas une mesure recalculée depuis un classeur publié dans GitHub.


## Relevé horaire — 20 décembre 2026, 15h40 (Europe/Paris)

- **Cumul : 79,56 %** — calculé depuis les 428 lignes de la feuille `Avancement détaillé` du classeur V87 présent dans la conversation : (331 terminées + 19 × 0,5) / 428.
- **Delta : +0 point** — aucune tâche nouvellement clôturée ; aucun pointillé de delta.
- **Histogramme par statut :** 331/428 = 77,34 % terminées (vert #00D65A) ; 19/428 = 4,44 % en cours (bleu #008CFF) ; 78/428 = 18,22 % à faire (jaune #FFE600). Les couleurs orange #FF7900 et rose #FF35A8 restent réservées aux difficultés et alertes critiques.
- **Tâches :** 331 terminées, 19 en cours, 78 à faire, 428 au total. Le tableau secondaire du classeur V87 indique encore 329 terminées ; le registre détaillé comporte bien 331 lignes « Terminé ». Aucun statut n'a été changé.
- **Par bloc :** non calculable de façon fiable : le registre ne porte pas de correspondance explicite entre ses lignes et les blocs de pilotage. Aucun pourcentage de Bloc 1 ou Bloc 2 n'est inventé.
- **Chantier commencé :** réconciliation des sources et vérification de la chaîne de livraison. Le classeur V87 de la conversation est plus récent que le V76 présent dans la Bibliothèque ; V87 n'est pas encore synchronisé dans GitHub.
- **GitHub :** HEAD au début du cycle `b22436f3b36a991e569304a46aff1a242048bb45`. Livraisons documentaires V143 : [commit initial b138626](https://github.com/arnorafter/jeu-schtroumpfs/commit/b1386264d138d66367457785836ea05c6f89cc82), puis [actualisation visuelle 30d467f](https://github.com/arnorafter/jeu-schtroumpfs/commit/30d467fd33d539e16cb68252a876791277d6c2cf).
- **Tests :** aucun test exécuté pendant ce cycle. Les 6/6 de V142 restent une preuve historique. Le checkout local a échoué car l'environnement ne résout pas `github.com`; aucun correctif moteur n'a été livré sans exécution reproductible.
- **Render :** service Static Site `jeu-schtroumpfs`, auto-deploy actif. Après publication du tableau de bord, Render confirme le déploiement `dep-dcjuiq8m7kps73a3ur50`, commit `30d467fd33d539e16cb68252a876791277d6c2cf`, statut `live`, identique au HEAD de branche. Le rendu HTTP HTTPS n'a pas été lisible par le vérificateur web ; la preuve LIVE et le SHA proviennent de l'API Render.
- **Prochaine action :** faire exécuter les tests sur un checkout exact du commit courant, puis poursuivre les corrections ciblées des affectations, missions et sauvegardes. Bloc 2 reste fermé.
- **Preuve détaillée :** [Livraison V143](LIVRAISON_BLOC1_V143_2026-12-20_1540.md).


## Relevé horaire — 20 décembre 2026, 16h40 (Europe/Paris)

- **Cumul : 79,46 %** — recalé sur le dernier classeur effectivement retrouvé dans la Bibliothèque, `Suivi_avancement_Projet_Schtroumpfs_maj86.xlsx` (426 tâches).
- **Delta : +0 point** — aucun statut de tâche du classeur n'a été changé. Le correctif moteur et son test ne valent pas clôture de tâche.
- **Histogramme par statut :** 329/426 = 77,23 % terminées (vert #00D65A) ; 19/426 = 4,46 % en cours (bleu #008CFF) ; 78/426 = 18,31 % à faire (jaune #FFE600). Aucun nouveau pointillé de delta.
- **Tâches :** 329 terminées, 19 en cours, 78 à faire, 426 au total. Les tâches 381 et 382 restent en cours ; les tâches 243, 244, 247, 308, 309, 313, 314 et 302 restent à faire selon le registre V86.
- **Par bloc :** non calculé. Le classeur classe les tâches par phases, sans table de correspondance explicite et non ambiguë avec les blocs de pilotage.
- **Réconciliation du classeur :** V86 est le fichier le plus récent retrouvé dans la Bibliothèque (17/12/2026 14h17 UTC). V87, cité dans les relevés précédents, n'a pas été retrouvé dans la Bibliothèque ni dans la branche GitHub. Les valeurs 331/19/78 et 79,56 % sont donc conservées comme historique mais ne constituent plus la base courante. Le classeur V69 du dépôt est plus ancien que V86.
- **Chantier réellement réalisé :** correction dans `engine.js` : après résolution d'un doublon dans le roster, un `identityConflict` dérivé devenu obsolète ne bloque plus définitivement l'affectation. Le contrôle continue de refuser les identifiants réellement dupliqués.
- **Commits :** test [a3b045c](https://github.com/arnorafter/jeu-schtroumpfs/commit/a3b045c02ffe59bbba1f7287750e114399d702ee) ; moteur [169cb16](https://github.com/arnorafter/jeu-schtroumpfs/commit/169cb1675a96935471a24da4b5d291e9dbeaceea).
- **Tests :** workflow Bloc 1 lancé sur le commit moteur, encore `in_progress` au moment du relevé ; aucun PASS n'est revendiqué. Aucun test navigateur/iPhone réel.
- **Render :** service Static Site, branche `develop/bloc1-v136`, auto-deploy sur commit. Le déploiement du commit moteur était `build_in_progress` lors du contrôle ; vérification finale du commit LIVE à faire après publication de ce relevé.
- **Prochaine action :** contrôler le résultat CI, puis poursuivre les tests de réservation de main-d'œuvre et de sauvegarde. Bloc 2 reste fermé.
- **Livraison :** [V144 — correction du conflit d'identité obsolète](LIVRAISON_BLOC1_V144_2026-12-20_1640.md).



### Complément de vérification — 20 décembre 2026, 16h42

- Le workflow GitHub Actions `Bloc 1 — régressions affectations et repos` s'est terminé avec succès sur le commit moteur `169cb1675a96935471a24da4b5d291e9dbeaceea`. Le job `legacy-rest-regressions` et son étape `Run focused Bloc 1 regression tests` sont `completed / success` : [exécution #3](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50645327326).
- Le dernier commit de la branche au moment de ce complément est `41f0c8826b1aec9b46de65a115d177f10bf25649`. Render a bien reçu ce commit, mais son déploiement est encore `build_in_progress` au contrôle. Le statut LIVE du nouveau HEAD reste donc à confirmer après le prochain contrôle API.
- Le test de régression est ainsi exécuté dans le workflow sur le commit moteur ; aucune tâche du classeur n'est pour autant clôturée. Le cumul reste 79,46 % et le delta reste +0 point.


## Relevé horaire — 20 décembre 2026, 17h40 (Europe/Paris)

- **Cumul : 79,46 %** — calculé exclusivement depuis le dernier classeur retrouvé, `Suivi_avancement_Projet_Schtroumpfs_maj86.xlsx` : (329 tâches terminées + 19 × 0,5) / 426.
- **Delta : +0 point** — aucun statut du classeur n'a été changé. Le correctif technique de sauvegarde et l'ajout d'un test ne constituent pas une clôture de tâche.
- **Histogramme par statut :** 329/426 = 77,23 % réalisé (vert #00D65A) ; 19/426 = 4,46 % en cours (bleu #008CFF) ; 78/426 = 18,31 % à faire (jaune #FFE600). Aucun pointillé : aucun nouveau point de progression pondérée n'est prouvé. Orange #FF7900 = difficulté ; rose #FF35A8 = critique.
- **Tâches :** 329 terminées, 19 en cours, 78 à faire, 426 au total. **Par bloc :** non calculable avec preuve, car le classeur V86 ne relie pas explicitement les lignes aux blocs de pilotage.
- **Chantier commencé et livré dans le code :** ajout de `auditWorkforceIntegrity` ; validation des doubles affectations, y compris un résident répété dans une seule équipe, identités dupliquées, réservations orphelines et doubles réservations d'animaux. Le parseur et le sérialiseur refusent désormais les sauvegardes incohérentes avant chargement ou écrasement. Aucun coefficient ni règle validée modifié.
- **GitHub :** moteur [80b01e7](https://github.com/arnorafter/jeu-schtroumpfs/commit/80b01e7e918707c4dbd6897586d52f08a146625d) ; workflow [93867c5](https://github.com/arnorafter/jeu-schtroumpfs/commit/93867c578bbc05c68d1968ca0f276e79cede1d40) ; livraison [V145](LIVRAISON_BLOC1_V145_2026-12-20_1740.md).
- **Tests :** l'exécution GitHub Actions [#5](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50651801645) est terminée avec succès ; l'exécution [#6](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50651930253), qui inclut maintenant `save_workforce_reservation_integrity.test.js`, était en attente au dernier contrôle pour la régression supplémentaire de doublon dans une même équipe. Aucun PASS n'est revendiqué pour cette extension avant la fin de #6.
- **Render :** auto-déploiement actif sur `develop/bloc1-v136`. Le commit 80b01e7 a été confirmé LIVE, puis Render a commencé le déploiement du commit workflow 93867c5 ; le dernier HEAD n'est donc pas encore déclaré LIVE. Le site HTTPS n'a pas pu être lu par le vérificateur externe. Aucun test navigateur/iPhone réel n'est revendiqué.
- **Prochaine action :** contrôler l'exécution #4, corriger toute régression, puis confirmer le statut LIVE du HEAD final Render. Bloc 2 reste fermé.
- **Preuve détaillée :** [Livraison V145](LIVRAISON_BLOC1_V145_2026-12-20_1740.md).



### Complément de validation V145 — 17h44

- **Tests :** GitHub Actions [exécution #8](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50652033962), commit `8301f950bdf4d371b25fe5654d79234a9c5a0373`, terminée avec succès. Le job `legacy-rest-regressions` et l'étape `Run focused Bloc 1 regression tests` sont `completed / success`. Le jeu de tests inclut désormais `save_workforce_reservation_integrity.test.js`, dont les cas couvrent aussi les doublons d'identifiants de mission et les répétitions d'un résident dans une même équipe.
- **Render :** déploiement `dep-dck0bf4amepc73fuhtpg` confirmé `live` sur le commit `8301f950bdf4d371b25fe5654d79234a9c5a0373`, identique au HEAD de `develop/bloc1-v136` au contrôle final. L'URL HTTPS reste accessible via le service, mais son contenu n'a pas pu être lu par le vérificateur web ; aucun test de rendu navigateur/iPhone n'est revendiqué.
- **Cumul et delta inchangés :** 79,46 %, +0 point ; aucune tâche du classeur n'est clôturée par ces tests seuls.


## Relevé horaire — 20 décembre 2026, 18h17 (Europe/Paris)

- **Cumul : 79,46 %** — référence V86 : (329 terminées + 19 × 0,5) / 426.
- **Delta : +0 point** — aucun statut du classeur n'a été modifié ; le correctif et ses tests ne clôturent pas automatiquement une tâche.
- **Tâches :** 329 terminées, 19 en cours, 78 à faire, 426 au total. Barre des statuts : 77,23 % vert #00D65A ; 4,46 % bleu #008CFF ; 18,31 % jaune #FFE600. Orange #FF7900 difficulté ; rose #FF35A8 critique. Aucun pointillé de delta.
- **Par bloc :** non calculé ; aucune correspondance explicite et vérifiable des lignes V86 vers les blocs n'est disponible.
- **Chantier livré :** V146 renforce auditWorkforceIntegrity pour détecter les identifiants animaux dupliqués, les références animales absentes, les désaccords mission.animalId / animal.missionId et les réservations animales orphelines. Les sauvegardes historiques sans réservation animale restent compatibles. Aucun coefficient ni règle validée modifié.
- **Commits :** moteur 2bca5272b7dab6960ae3be08cdc33ce7e1415ded ; tests 9d3dbe6a4b8071a221c229c1ce0753ccbe68c9c6 ; workflow 506317a0e24e0a164569798b66604f6110784a84.
- **Tests :** 5 tests dédiés ajoutés et inclus dans le workflow GitHub Actions Bloc 1. Résultat du workflow sur le HEAD courant en attente au moment de ce relevé ; aucun PASS revendiqué.
- **Render :** auto-deploy configuré sur develop/bloc1-v136. Le dernier déploiement LIVE précédemment vérifié était b8aba2f ; le déploiement des commits V146 est à confirmer après cette publication.
- **Prochaine action :** vérifier CI et Render sur le HEAD publié, puis couvrir la libération/retour d'animaux à la fin des missions.
- **Preuve :** [Livraison V146](LIVRAISON_BLOC1_V146_2026-12-20_1817.md).


## Relevé horaire — 20 décembre 2026, 18h41 (Europe/Paris)

- **Cumul : 79,46 %** — classeur de référence V86 : (329 terminées + 19 × 0,5) / 426.
- **Delta : +0 point** — aucun statut du classeur n'a été modifié ; aucune tâche n'est clôturée par le seul ajout d'un correctif ou de tests. Aucun segment pointillé de delta n'est donc ajouté.
- **Tâches :** 329 terminées, 19 en cours, 78 à faire, 426 au total. Barre des statuts : 77,23 % vert #00D65A ; 4,46 % bleu #008CFF ; 18,31 % jaune #FFE600. Orange #FF7900 = difficulté ; rose #FF35A8 = critique.
- **Par bloc :** non calculé. Le classeur V86 ne permet pas une ventilation vérifiable des lignes de tâches par bloc.
- **Chantier livré :** V148 sécurise le lancement d'expédition joueur : la route est validée avant débit des provisions ; une réservation animale refusée annule la mission, libère les éclaireurs et rembourse les rations.
- **Commits :** code UI `c6c381f5e7b4a158733dc00a178a28e78f2a852a` ; test `b0c9804c1c5f6e27f98de492fde348223bc9da13` ; workflow `fdef9a6da9dfa571da4f702175bc255ece55bada`.
- **Tests :** GitHub Actions [exécution #13](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50658136806), terminée avec succès ; l'étape de tests ciblés est réussie. La régression V147 est également validée par [l'exécution #12](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50656639307).
- **Render :** déploiement `dep-dck168qi4fis73ftrahg` confirmé **LIVE** sur le commit `fdef9a6da9dfa571da4f702175bc255ece55bada`. L'ouverture HTTP externe du tableau de bord a échoué ; le statut LIVE et le commit déployé sont établis par l'API Render, mais le contenu servi n'a pas été vérifié par lecture HTTP. Aucun test navigateur/iPhone n'est revendiqué.
- **Prochaine action :** poursuivre l'audit du retour de mission et des sauvegardes joueur/IA, sans changer les règles validées. Bloc 2 reste fermé.
- **Preuve détaillée :** [Livraison V148](LIVRAISON_BLOC1_V148_2026-12-20_1841.md).


## Relevé horaire — 20 décembre 2026, 19h04 (Europe/Paris)

- **Cumul : 79,46 %** — référence V86 : (329 tâches terminées + 19 × 0,5) / 426.
- **Delta : +0 point** — aucun statut du classeur n'a été changé. Le test d'intégration confirme le raccordement technique mais ne clôture pas à lui seul une tâche du registre.
- **Histogramme :** 329/426 = 77,23 % réalisé (vert #00D65A) ; 19/426 = 4,46 % en cours (bleu #008CFF) ; 78/426 = 18,31 % à faire (jaune #FFE600). Orange #FF7900 = difficulté ; rose #FF35A8 = critique. Aucun pointillé de delta.
- **Tâches :** 329 terminées, 19 en cours, 78 à faire, 426 au total. Ventilation par bloc non publiée, faute de correspondance vérifiable dans le classeur.
- **Chantier réellement livré :** test d'intégration couvrant l'absence d'un membre en mission sur la production alimentaire réelle, la suspension d'un chantier lorsque moins de deux bâtisseurs restent actifs, sa reprise au retour du bâtisseur, et le raccordement des boucles joueur/IA au résultat mensuel.
- **Commits :** test `51cb85f28a764fce69874d0b05f8306e4f2e5e46` ; workflow `ab44bffe49fc1569a1cd71c535e6848b22021d5c`.
- **Tests :** GitHub Actions [exécution #14](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50660542042) terminée avec succès : **30/30 PASS, 0 échec**. Les trois nouveaux tests d'intégration sont les tests 12, 13 et 14. Aucun test navigateur/iPhone réel.
- **Render :** Static Site `jeu-schtroumpfs`, auto-deploy sur `develop/bloc1-v136`. Déploiement `dep-dck1gs6nj1oc73ftl7k0` confirmé **LIVE** sur `ab44bffe49fc1569a1cd71c535e6848b22021d5c`, identique au HEAD de branche. La lecture HTTP du contenu servi n'a pas été confirmée.
- **Prochaine action :** poursuivre la validation multi-cycle du retour de mission et des effets santé/fatigue/soins/animaux, sans modifier les règles validées. Bloc 2 reste fermé.
- **Preuve détaillée :** [Livraison V149](LIVRAISON_BLOC1_V149_2026-12-20_1904.md).


## Relevé horaire — 20 décembre 2026, 19h09 (Europe/Paris)

- **Cumul : 79,46 %** — référence V86 : (329 tâches terminées + 19 × 0,5) / 426.
- **Delta : +0 point** — aucun statut du classeur n'a été changé. Le scénario décennal est une validation technique et ne clôture pas à lui seul une tâche du registre.
- **Histogramme :** 329/426 = 77,23 % réalisé (vert #00D65A) ; 19/426 = 4,46 % en cours (bleu #008CFF) ; 78/426 = 18,31 % à faire (jaune #FFE600). Orange #FF7900 = difficulté ; rose #FF35A8 = critique.
- **Tâches :** 329 terminées, 19 en cours, 78 à faire, 426 au total. Ventilation par bloc non publiée, faute de correspondance vérifiable dans le classeur.
- **Chantier livré :** simulation déterministe de dix années sur chacune des trois civilisations, avec production, consommation, météo, fatigue, santé, soins, animaux, constructions, missions, découvertes partagées, croissance conditionnelle et sauvegardes annuelles.
- **Résultats :** bleus 27 missions lancées/27 retours, 4 soins, 12 mois de chantier avancés ; noirs 27/27, 6 soins, 12 mois de chantier ; village des filles 27/27, 7 soins, 12 mois de chantier. **0 pénurie alimentaire** pour chacune des trois civilisations sur les 120 mois. 10 sauvegardes annuelles sérialisées et relues par civilisation (30 au total).
- **Tests :** GitHub Actions [exécution #18](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50661064148) : **31/31 PASS, 0 échec**, scénario décennal explicitement PASS. Exécution #19 [succès](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50661072487) après correction du libellé de métriques.
- **Render :** Static Site `jeu-schtroumpfs`, auto-deploy sur `develop/bloc1-v136`. Déploiements de test et de suivi déclenchés automatiquement ; statut final du dernier commit à recontrôler après publication du présent tableau de bord.
- **Prochaine action :** analyser démographie, équilibre saisonnier des ressources, blessures/maladies, adoption/indisponibilité des animaux, diplomatie et événements différés. Ne modifier le moteur que si un défaut reproductible est démontré. Bloc 2 reste fermé.
- **Preuve détaillée :** [Livraison V150](LIVRAISON_BLOC1_V150_2026-12-20_1909.md).


## Relevé horaire — 20 décembre 2026, 19h32 (Europe/Paris) — V153

- **Cumul : 79,46 %** — référence V86 : 329 tâches terminées, 19 en cours, 78 à faire, 426 au total.
- **Delta : +0 point** — aucun statut du classeur n'a été modifié.
- **Chantier livré :** test multi-graines de la diplomatie autonome sur 12 graines déterministes et 36 relations bilatérales suivies sur dix ans chacune. Résultats : 96 traités de coopération signés, 85 étapes de projets communs, 24 projets achevés ; le scénario ciblé d'aide alimentaire autonome passe également.
- **Code moteur :** aucun changement dans `engine.js`. Les probabilités et règles diplomatiques validées sont conservées ; les résultats montrent que l'absence de coopération en V152 était propre à cette graine et non un blocage du moteur.
- **Tests :** GitHub Actions [exécution #26](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50663649727), **35/35 PASS, 0 échec**.
- **Render :** déploiement `dep-dck1u74t0k6s73ea2g20` confirmé **LIVE** sur le commit `2088505012de5f2384e6d5d6e541440eeb586237`. Le commit documentaire V153 est postérieur à ce déploiement et son déploiement Render reste à confirmer.
- **Prochaine action :** mesurer la coopération et l'aide dans une simulation économique complète, avec évolution naturelle des réserves et des pénuries, sans modifier les règles validées.
- **Preuve détaillée :** [Livraison V153](LIVRAISON_BLOC1_V153_2026-12-20_1932.md).


## Relevé horaire — 20 décembre 2026, 19h42 (Europe/Paris) — V154

- **Cumul officiel : 79,46 %** — classeur de référence V86 : 329 tâches terminées, 19 en cours, 78 à faire, 426 au total. Pondération : (329 + 19 × 0,5) / 426.
- **Delta : +0 point** — aucun statut du classeur n'a été changé. Les tests et le nouveau fichier de test ne constituent pas une clôture de tâche.
- **Histogramme :** 329/426 = 77,23 % réalisé (vert #00D65A) ; 19/426 = 4,46 % en cours (bleu #008CFF) ; 78/426 = 18,31 % à faire (jaune #FFE600). Orange #FF7900 = difficulté ; rose #FF35A8 = critique. Aucun pointillé de delta acquis.
- **Ventilation par bloc :** non calculable depuis les statuts du tableau de bord V86 ; aucune répartition par bloc n'est inventée.
- **Chantier livré :** test d'intégration économique/diplomatique multi-graines. Huit graines × trois factions × 120 mois = 2 880 mois-village, avec production/consommation réelles, météo, missions, chantiers, soins, diplomatie et aller-retour de sauvegarde.
- **Résultats :** 2 460 contacts bilatéraux cumulés ; 599 missions lancées, 596 revenues ; 49 traitements ; 5 traités de coopération ; 2 étapes de projets communs, 0 projet achevé ; 0 aide alimentaire ; 0 mois de pénurie alimentaire signalée ; 7 mois-village à stock de bois nul ; 0 mois à stock de fibres nul. Aucun stock négatif ni incohérence d'affectation. Les compteurs du test ont été corrigés pour ne pas additionner plusieurs fois les totaux cumulés.
- **Code moteur :** aucune règle de gameplay ni coefficient modifié. Les sept mois à bois nul constituent un signal à isoler, pas une preuve suffisante pour modifier le rendement. La matrice montre que la coopération est moins fréquente dans une économie vivante que dans le scénario diplomatique isolé V153.
- **Commits :** test intégré `2e7e2eb86c823f3325d2563916524ac03aadea47` ; compteurs corrigés `9ffe14257bc27b9c2582185821d33e9925730d02` ; rapport V154 `b0b31d9ad39b39e8c136ced985ba262a8989d406`.
- **Tests :** GitHub Actions [exécution #28](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50664724964), **36/36 PASS, 0 échec**.
- **Render :** déploiement `dep-dck22ue0tbcc7396f3i0` confirmé LIVE sur le commit testé `9ffe14257bc27b9c2582185821d33e9925730d02`. Les commits documentaires V154 qui suivent ce commit doivent encore être déployés et vérifiés. La lecture HTTP externe du site n'a pas abouti ; aucun contrôle navigateur/iPhone n'est revendiqué.
- **Prochaine action :** lancer une comparaison appariée, mêmes graines et mêmes flux, avec diplomatie activée/désactivée, puis ventiler les sept mois de bois nul par faction et par cause (production, entretien, missions, météo, projet). Aucun coefficient ne sera modifié sans cause reproductible et règle validée.
- **Preuve détaillée :** [Livraison V154](LIVRAISON_BLOC1_V154_2026-12-20_1942.md). Bloc 1 reste en cours ; Bloc 2 reste fermé.


## Relevé horaire — 20 décembre 2026, 19h55 (Europe/Paris) — V155

- **Cumul officiel : 79,46 %** — référence V86 : 329 tâches terminées, 19 en cours, 78 à faire, 426 au total.
- **Delta : +0 point** — aucun statut du classeur n'a été modifié.
- **Anomalie reproduite :** dans les échanges autonomes, le moteur protégeait la réserve du village proposant la première ressource, mais pas celle du partenaire fournissant la contrepartie. Une civilisation à 12 unités de bois pouvait ainsi tomber à 8 après un troc.
- **Correctif moteur livré :** `aiTradeBetween` vérifie maintenant la réserve après débit pour les deux civilisations et pour la ressource réellement fournie par chacune. Seuils inchangés : nourriture `pop × 1,25`, bois 12, fibres 8, pierre 5, plantes médicinales 2. Aucun coefficient ou règle économique modifié.
- **Comparaison appariée après correction :** 8 graines × 3 factions × 120 mois, diplomatie activée/désactivée. Dans les deux modes : 2 880 mois-village, 0 mois avec nourriture à zéro, 0 mois avec bois à zéro, 0 mois avec fibres à zéro. Avant correction, le mode diplomatique comptait 7 mois-village à bois nul ; ils disparaissent après correction.
- **Activité diplomatique après correction :** 4 traités de coopération et 2 étapes de projets communs sur cette matrice. Aucune aide alimentaire, car aucune pénurie n'a été observée.
- **Tests :** GitHub Actions [exécution #34](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50666091846), **39/39 PASS, 0 échec**. Le test ciblé couvre les cinq réserves de ressources et confirme qu'un échange reste possible quand les deux réserves sont préservées.
- **Render :** déploiement `dep-dck291m0tbcc7396m9dg` confirmé **LIVE** sur le commit testé `532249defbaa7ff8d64b82e6032cd32408aace24`. Le rapport V155 ci-dessous est documentaire et son déploiement Render reste à confirmer.
- **Preuve détaillée :** [Livraison V155](LIVRAISON_BLOC1_V155_2026-12-20_1955.md).
- **Prochaine action :** poursuivre les tests de transfert de ressources et de projets communs sous réserves variables, puis tester des scénarios saisonniers plus sévères. Bloc 2 reste fermé.


## Relevé horaire — 20 décembre 2026, 20h12 (Europe/Paris) — V156

- **Cumul officiel : 79,46 %** — référence V86 : 329 tâches terminées, 19 en cours, 78 à faire, 426 au total.
- **Delta : +0 point** — aucun statut du classeur n'a été modifié.
- **Défaut reproduit :** `resolveJointProject` acceptait une contribution de 2 bois + 1 fibre même lorsque le stock restant passait sous les réserves minimales. Le test pré-correctif a échoué comme attendu sur un village à 13 bois (le débit était accepté et le stock tombait à 11).
- **Correctif livré :** chaque village doit conserver au moins 12 bois et 8 fibres après contribution. Le contrôle porte sur les deux participants avant tout débit ; un refus ne modifie ni les stocks ni la progression.
- **Règles préservées :** coût inchangé de 2 bois + 1 fibre par civilisation et par étape. Aucun seuil, rendement, coefficient, coût de construction ou règle diplomatique validée n'a été modifié.
- **Tests ciblés :** quatre cas de refus (bois/fibres, premier/second village), stocks inchangés après refus, et un cas de réussite avec 14 bois / 9 fibres au départ, laissant exactement 12 bois / 8 fibres.
- **Simulation multi-graines :** elle ne réclame plus artificiellement qu'une graine aléatoire finance un projet au-dessus des réserves. La progression financée est testée séparément de façon déterministe.
- **Tests CI :** GitHub Actions [exécution #37](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50667987481), **41/41 PASS, 0 échec**. [Exécution #36](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50667965148) également verte sur le commit moteur.
- **Render :** correctif moteur confirmé LIVE sur `f974533ed96bbf92cfe341f98c7a2ffcb5947c4c`; HEAD de suivi `05ef0e7a3c0202ecd4124e5fbac8826a53628d87` également confirmé LIVE après le commit de workflow.
- **Preuve détaillée :** [Livraison V156](./LIVRAISON_BLOC1_V156_2026-12-20_2012.md).
- **Prochaine action :** lancer des simulations saisonnières plus difficiles et analyser les pénuries naturelles par ressource et par civilisation. Bloc 2 reste fermé.


## Relevé horaire — 20 décembre 2026, 20h15 (Europe/Paris) — V157

- **Cumul officiel : 79,46 %** — référence V86 : 329 tâches terminées, 19 en cours, 78 à faire, 426 au total.
- **Delta : +0 point** — aucun statut du classeur n'a été modifié.
- **Simulation de résistance :** 4 graines × 3 civilisations × 120 mois = 1 440 mois-village, avec tempêtes un mois sur deux (720 tempêtes), pluie hors hiver et neige en hiver.
- **Résultats :** 0 mois de pénurie alimentaire, 0 mois à nourriture nulle, 0 mois à fibres nulles ; 187 mois-village à bois nul. Pertes météo : 1 364 bois et 660 fibres. 157 expéditions lancées, 153 revenues. Stock minimal nourriture 14,47 ; fibres 20,40.
- **Bois par civilisation :** bleus 92 mois à zéro (premier constat graine 1, mois 71, hiver) ; noirs 0 ; filles 95 (premier constat graine 1, mois 63, printemps). Par saison : printemps 59, été 31, automne 62, hiver 35.
- **Analyse :** le scénario est volontairement extrême (une tempête tous les deux mois). Le bonus de récolte déjà présent pour les villages noirs explique une partie de leur meilleure résistance. Les stocks des bleus et des filles sont fragilisés lorsque les pertes répétées s'ajoutent à l'entretien et aux constructions. Aucun coefficient ni règle n'a été modifié.
- **Tests :** GitHub Actions [exécution #41](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50668228905), **42/42 PASS, 0 échec**.
- **Render :** simulation confirmée LIVE sur le commit `54f6b086a4c6496a8a1a6120739cfffbefd243b2`.
- **Preuve détaillée :** [Livraison V157](./LIVRAISON_BLOC1_V157_2026-12-20_2015.md).
- **Prochaine action :** comparer plusieurs fréquences de tempêtes et isoler production, entretien, météo, constructions et expéditions par civilisation. Bloc 2 reste fermé.


## Relevé horaire — 20 décembre 2026, 20h17 (Europe/Paris) — V158

- **Cumul officiel : 79,46 %** — référence V86 : 329 tâches terminées, 19 en cours, 78 à faire, 426 au total.
- **Delta : +0 point** — aucun statut du classeur n'a été modifié.
- **Comparaison appariée :** mêmes 4 graines, 3 civilisations et 120 mois ; économie, météo et constructions isolées des missions et de la diplomatie.
- **Tempêtes tous les 2 mois :** 720 tempêtes, 62 mois-village à bois nul (bleus 28, noirs 0, filles 34), 0 pénurie alimentaire.
- **Tempêtes tous les 4 mois :** 360 tempêtes, 0 mois-village à bois nul dans les trois civilisations, 0 pénurie alimentaire.
- **Stocks finaux agrégés (extrême → modéré) :** bleus 0,71 → 127,77 ; noirs 335,54 → 555,43 ; filles 0,54 → 137,55. Les pertes de bois dues aux tempêtes sont presque divisées par deux dans le profil modéré.
- **Interprétation :** la fréquence des tempêtes suffit à créer des ruptures de bois dans le profil extrême, même sans missions ni diplomatie. Les 187 mois à bois nul de V157 appartiennent à une simulation intégrée différente ; la prochaine étape isolera l'effet additionnel des missions et de la diplomatie. Aucun coefficient ni règle n'a été modifié.
- **Tests :** GitHub Actions [exécution #42](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50668403781), **43/43 PASS, 0 échec**.
- **Render :** déploiement confirmé LIVE sur `cf69b1832f97311cf1c4644e05c8330ede521476`.
- **Preuve détaillée :** [Livraison V158](./LIVRAISON_BLOC1_V158_2026-12-20_2017.md).
- **Prochaine action :** comparaison factorielle économie seule / avec missions / avec missions et diplomatie, sous tempêtes extrêmes, mêmes graines. Bloc 2 reste fermé.


## Relevé horaire — 20 décembre 2026, 20h18 (Europe/Paris) — V159

- **Cumul officiel : 79,46 %** — référence V86 : 329 tâches terminées, 19 en cours, 78 à faire, 426 au total.
- **Delta : +0 point** — aucun statut du classeur n'a été modifié.
- **Comparaison factorielle appariée :** mêmes 4 graines, 3 civilisations, 120 mois et tempêtes un mois sur deux. Trois modes : économie seule ; économie + missions ; économie + missions + diplomatie. Chaque mode représente 1 440 mois-village et 720 tempêtes.
- **Mois à bois nul :** économie seule 62 ; avec missions 115 ; avec missions et diplomatie 164. Aucune pénurie alimentaire dans les trois modes.
- **Flux mesurés :** 194 expéditions lancées / 191 revenues avec missions seules ; 177 / 173 avec diplomatie. Le mode complet a donné 68 bois en troc et reçu 100 ; bilan agrégé positif, mais des ruptures ponctuelles subsistent.
- **Analyse :** missions +53 mois de rupture par rapport à l'économie seule ; ajout de la diplomatie +49. Les flux globaux ne suffisent pas à expliquer les ruptures dans le temps. Aucun seuil, rendement, coût ou coefficient n'a été modifié.
- **Tests :** GitHub Actions [exécution #43](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50668573372), **44/44 PASS, 0 échec**.
- **Render :** déploiement confirmé LIVE sur `3f7b13804051b63c3035a19fca3b4f0182d07977`.
- **Preuve détaillée :** [Livraison V159](./LIVRAISON_BLOC1_V159_2026-12-20_2018.md).
- **Prochaine action :** ventiler les 164 mois à bois nul par civilisation et par période, puis examiner le calendrier des expéditions, des pertes météo, des constructions et des échanges. Bloc 2 reste fermé.


## Relevé horaire — 20 décembre 2026, 20h20 (Europe/Paris) — V160

- **Cumul officiel : 79,46 %** — référence V86 : 329 tâches terminées, 19 en cours, 78 à faire, 426 au total.
- **Delta : +0 point** — aucun statut du classeur n'a été modifié.
- **Ventilation des 164 mois à bois nul du mode complet V159 :** bleus 66, noirs 0, filles 98. En économie seule : bleus 28, noirs 0, filles 34. Avec missions seules : bleus 54, noirs 0, filles 61.
- **Par saison dans le mode complet :** printemps 50, été 27, automne 58, hiver 29. L'automne concentre le plus de ruptures dans les trois modes.
- **Premiers constats graine 1 :** économie seule, bleus mois 101 / filles 107 ; missions, bleus 91 / filles 103 ; missions + diplomatie, bleus 97 / filles 53.
- **Analyse :** la fragilité est concentrée chez les bleus et les filles, avec une sensibilité accrue chez les filles lorsque la diplomatie est activée. Le bonus de production des noirs reste un avantage existant. Aucun coefficient, seuil ou règle n'a été modifié.
- **Tests :** GitHub Actions [exécution #45](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50668769685), **44/44 PASS, 0 échec**.
- **Render :** ventilation confirmée LIVE sur le commit `b558f92a4a8b4cfbccfd5a8d06d7d00cec32da8b`.
- **Preuve détaillée :** [Livraison V160](./LIVRAISON_BLOC1_V160_2026-12-20_2020.md).
- **Prochaine action :** examiner les journaux mensuels des expéditions, retours, constructions et échanges chez les bleus et les filles, surtout en automne. Bloc 2 reste fermé.


## Relevé horaire — 20 décembre 2026, 20h32 (Europe/Paris) — V161

- **Cumul officiel : 79,46 %** — référence V86 : 329 tâches terminées, 19 en cours, 78 à faire, 426 au total.
- **Delta : +0 point** — aucun statut du classeur n'a été modifié.
- **Diagnostic par étape du mois (économie seule / + missions / + missions et diplomatie) :** 0 / 3 / 11 ruptures après économie ; 62 / 117 / 166 après météo ; 62 / 117 / 166 après construction ; 62 / 115 / 165 après missions ; 62 / 115 / 164 après diplomatie.
- **Conclusion intermédiaire :** la tempête est le déclencheur immédiat dans la plupart des cas. Les missions diminuent la production locale et la couverture de garde ; les retours de missions en résorbent certains. Les échanges ne sont pas la cause directe et résorbent une rupture supplémentaire dans le scénario complet.
- **Couverture des 720 tempêtes :** économie seule 174 protégées / 546 non protégées ; missions 94 / 626 ; missions + diplomatie 88 / 632.
- **Expérimentation écartée :** une priorité accrue aux bâtisseurs a augmenté les ruptures à 135 avec missions et 192 avec diplomatie (au lieu de 115 et 164). Le changement moteur a été annulé ; l'allocation antérieure est restaurée et le test expérimental retiré.
- **Règles préservées :** aucun seuil, coefficient, coût, rendement ou règle de gameplay modifié.
- **Tests :** GitHub Actions [exécution #57](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50669967305), **44/44 PASS, 0 échec**.
- **Render :** commit `b515a8b552969223032e6aceaf80de637e52d807` confirmé LIVE.
- **Preuve détaillée :** [Livraison V161](./LIVRAISON_BLOC1_V161_2026-12-20_2032.md).
- **Prochaine action :** mesurer en simulation dédiée le compromis entre protection des gardes, production de bois, nourriture et fibres, sans modifier l'allocation actuelle. Bloc 2 reste fermé.


## Relevé horaire — 20 décembre 2026, 20h35 (Europe/Paris) — V162

- **Cumul officiel : 79,46 %** — référence V86 : 329 tâches terminées, 19 en cours, 78 à faire, 426 au total.
- **Delta : +0 point** — aucun statut du classeur n'a été modifié.
- **Comparaison de garde sous météo appariée :** allocation actuelle 164 mois à bois nul ; réaffectation d'un récolteur vers la garde uniquement lors d'un mois de tempête et lorsque le bois est inférieur à 37,5 : 49 ; garde réaffectée tous les mois à stock faible : 180.
- **Variante ciblée (prévision parfaite) :** 375 tempêtes protégées sur 720, pertes météo 1 061 bois et 472 fibres, contre 1 348 bois et 662 fibres en référence. 0 pénurie alimentaire et 0 mois à fibres nulles.
- **Limite :** le cycle réel affecte les habitants via `allocateAI` / `monthlyEconomy` avant de tirer `aiWeather`. L'IA ne connaît donc pas la tempête à l'avance. Le résultat de 49 est une borne expérimentale non applicable telle quelle au moteur actuel.
- **Décision :** aucune modification moteur ni règle adoptée. La garde permanente à stock faible est rejetée (180 mois à bois nul). Les règles, seuils et coefficients restent inchangés.
- **Tests :** GitHub Actions [exécution #61](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50670325160), **45/45 PASS, 0 échec**.
- **Preuve détaillée :** [Livraison V162](./LIVRAISON_BLOC1_V162_2026-12-20_2035.md).
- **Prochaine action :** étudier une éventuelle prévision météo séparément, ou poursuivre les optimisations utilisant uniquement les informations connues avant l'affectation. Bloc 2 reste fermé.


## Relevé horaire — 20 décembre 2026, 20h42 (Europe/Paris) — V163

- **Cumul officiel : 79,46 %** — référence V86 : 329 tâches terminées, 19 en cours, 78 à faire, 426 au total.
- **Delta : +0 point** — aucun statut du classeur n'a été modifié.
- **Correctif IA :** en automne, si le bois des villages bleus ou des filles est sous le seuil de sécurité existant, si la nourriture reste au-dessus de son seuil de sécurité et si la sécurité du village est inférieure à 75, un récolteur disponible est réaffecté à la garde. Aucun tirage météo anticipé n'est utilisé.
- **Comparaison appariée sur 12 graines :** 4 320 mois-village, 2 160 tempêtes. Mois à bois nul : 478 avant → **425 après**. Bleus 178 → 155 ; noirs 0 → 0 ; filles 300 → 270.
- **Effets mesurés :** 588 tempêtes protégées contre 269 auparavant ; pertes météo 3 734 bois / 1 774 fibres contre 4 053 / 1 986 ; production de bois 8 022,84 contre 8 168,34. 0 pénurie alimentaire et 0 mois à fibres nulles.
- **Vérification complémentaire :** simulation intégrée extrême sur 4 graines 187 → 170 mois à bois nul ; profil économique extrême 62 → 44 ; profil modéré reste à 0.
- **Règles préservées :** aucun seuil, coefficient, coût, rendement ou capacité de mission modifié. Seule l'allocation saisonnière de l'IA est adaptée ; le joueur garde ses affectations manuelles.
- **Tests :** GitHub Actions [exécution #78](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50671020943), **50/50 PASS, 0 échec**.
- **Preuve détaillée :** [Livraison V163](./LIVRAISON_BLOC1_V163_2026-12-20_2042.md).
- **Prochaine action :** poursuivre les simulations saisonnières sur davantage de graines et surveiller les compromis garde / bois / nourriture / fibres. Bloc 2 reste fermé.


## Relevé horaire — 20 décembre 2026, 20h43 (Europe/Paris) — V164

- **Cumul officiel : 79,46 %** — classeur de référence V86 : 329 terminées, 19 en cours, 78 à faire, 426 au total.
- **Delta : +0 point** — aucun statut du classeur n'a été changé ; aucun pointillé de delta n'est ajouté.
- **Histogramme par statut :** 329/426 = 77,23 % réalisé (vert #00D65A) ; 19/426 = 4,46 % en cours (bleu #008CFF) ; 78/426 = 18,31 % à faire (jaune #FFE600). Orange #FF7900 = difficulté ; rose #FF35A8 = critique.
- **Par bloc :** non calculable avec preuve depuis les champs du classeur V86 ; aucune ventilation inventée.
- **Chantier livré :** restauration de la couverture de non-régression de la garde automnale IA. Le fichier de test conserve les assertions d'affectation bleue/filles, de capacité de travail, de garde-fous, de l'avantage des noirs et de protection météo réelle après affectation. Aucun changement moteur ni paramètre de gameplay.
- **Commit :** [41e4058](https://github.com/arnorafter/jeu-schtroumpfs/commit/41e405871fca4b1282de9fd9842e26595f779422).
- **Tests :** GitHub Actions [exécution #82](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50671176511) en cours ; aucun PASS revendiqué avant la fin.
- **Render :** déploiement `dep-dck2v86o40vs7385o3i0` **LIVE**, commit `41e405871fca4b1282de9fd9842e26595f779422`, identique au commit de cette livraison. Le statut LIVE et le SHA sont vérifiés par l'API Render ; le contenu HTTP servi n'est pas validé par lecture navigateur.
- **Prochaine action :** vérifier l'exécution #82 puis analyser les reports de missions lorsque le bois est sous la réserve de sécurité. Bloc 2 reste fermé.
- **Preuve détaillée :** [Livraison V164](./LIVRAISON_BLOC1_V164_2026-12-20_2043.md).


### Complément de validation V164 — 20 décembre 2026, 20h43 (Europe/Paris)

- GitHub Actions [exécution #82](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50671176511) terminée avec succès : **51/51 tests PASS, 0 échec**.
- Le test de garde automnale et de protection météo réelle est inclus dans ces 51 tests ; le test comparatif de report des expéditions à faible réserve de bois est également exécuté.
- Le commit testé est `41e405871fca4b1282de9fd9842e26595f779422`. La validation technique ne clôture aucune tâche du classeur : cumul 79,46 %, delta +0 point.


### Complément de validation — 20 décembre 2026, 20h44 (Europe/Paris)

- GitHub Actions [exécution #86](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50671330211) : **56/56 tests PASS, 0 échec**, sur le HEAD `0d22a645514d703f37a6e9ac8941564ea49ac7d7`.
- Les tests incluent les réserves de bois avant lancement des missions IA, en complément des tests d'affectation automnale et de protection météo.
- Render : `dep-dck302samepc73803e5g` confirmé **LIVE** sur le même SHA que le HEAD de branche.
- Cumul officiel 79,46 %, delta +0 point ; aucune tâche du classeur n'est clôturée par ces tests.


## Relevé horaire — 20 décembre 2026, 20h45 (Europe/Paris) — V165

- **Cumul officiel : 79,46 %** — classeur de référence V86 : 329 terminées, 19 en cours, 78 à faire, 426 au total.
- **Delta : +0 point** — aucun statut du classeur n'a été modifié.
- **Correctif IA :** report du lancement de nouvelles expéditions sous la réserve de bois déjà utilisée pour l'allocation locale : bleus/filles `max(30, population × 2,5)` (37,5 pour 15 habitants), noirs `max(18, population × 1,2)` (18 pour 15 habitants). La réserve de fibres, les coûts et les missions déjà en cours restent inchangés.
- **Comparaison appariée :** 12 graines × 3 civilisations × 120 mois = 4 320 mois-village, 2 160 tempêtes, diplomatie active.
- **Mois à bois nul :** 421 avant → **317 après** (-104, soit -24,7 %). Bleus 119 → 73 ; noirs 0 → 0 ; filles 302 → 244.
- **Expéditions :** lancées 555 → 439 ; revenues 545 → 430 ; mois-habitants en expédition 4 912 → 4 016. L'IA continue à lancer des missions lorsque le stock repasse au-dessus du seuil.
- **Économie :** production de bois 8 030,08 → 8 325,42 (+295,34) ; entretien identique 7 035,96 ; pertes météo 3 743 → 3 741 ; constructions 288 dans les deux modes. 0 pénurie alimentaire et 0 mois à fibres nulles.
- **Analyse :** le report conserve davantage de capacité de travail locale chez les bleus et les filles pendant les périodes de faible bois. La baisse des ruptures vient surtout de la production locale accrue, pas d'une modification des pertes météo. Le résultat reste limité au scénario extrême apparié ; 317 mois à bois nul subsistent.
- **Tests :** GitHub Actions [exécution #86](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50671330211), **56/56 PASS, 0 échec**.
- **Correctif moteur :** `5602dec9348271ced053211fa21c894d8fb524ab`; tests ciblés et comparaison inclus dans le HEAD `0d22a645514d703f37a6e9ac8941564ea49ac7d7`.
- **Preuve détaillée :** [Livraison V165](./LIVRAISON_BLOC1_V165_2026-12-20_2045.md).
- **Prochaine action :** comparer le report des expéditions sous météo moins extrême et mesurer le compromis exploration / construction / réserves. Bloc 2 reste fermé.



## Relevé horaire — 20 décembre 2026, 20h48 (Europe/Paris) — V166

- **Cumul officiel : 79,46 %** — référence V86 : 329 tâches terminées, 19 en cours, 78 à faire, 426 au total.
- **Delta : +0 point** — aucun statut du classeur n'a été modifié.
- **Simulation météo modérée :** 12 graines × 3 civilisations × 120 mois = 4 320 mois-village, 1 080 tempêtes (une tous les quatre mois), économie, missions, diplomatie et découvertes du monde actives.
- **Résultats :** 0 mois à bois nul, 0 mois à fibres nulles, 0 pénurie alimentaire. 595 expéditions lancées, 586 revenues, 5 070 mois-habitants en expédition.
- **Exploration :** 180 découvertes supplémentaires de nœuds connus cumulées et 72 contacts diplomatiques cumulés (24 par civilisation). Bleus 216 expéditions, noirs 276, filles 103.
- **Ressources :** production de bois 8 027,41 ; entretien 7 037,64 ; pertes météo 1 835 ; bois donné en troc 164, reçu 460.
- **Analyse :** sous météo modérée, le report des expéditions sous la réserve de bois n'étouffe pas l'exploration et aucune rupture de stock n'apparaît dans les 4 320 mois-village. Le résultat reste limité au scénario testé.
- **Tests :** GitHub Actions [exécution #87](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50671618916), **57/57 PASS, 0 échec**.
- **Render :** tableau de bord confirmé LIVE sur le HEAD documentaire `1232d31f5c3edee5b06fa2c4c7b0a0ceaaf34f3e`, incluant le moteur V165 et les tests.
- **Preuve détaillée :** [Livraison V166](./LIVRAISON_BLOC1_V166_2026-12-20_2048.md).
- **Prochaine action :** poursuivre avec d'autres graines et une météo intermédiaire, puis mesurer l'effet des reports sur les découvertes de carte et les projets communs. Bloc 2 reste fermé.


## Relevé horaire — 20 décembre 2026, 20h50 (Europe/Paris) — V167

- **Cumul officiel : 79,46 %** — référence V86 : 329 tâches terminées, 19 en cours, 78 à faire, 426 au total.
- **Delta : +0 point** — aucun statut du classeur n'a été modifié.
- **Simulation météo intermédiaire :** 12 graines × 3 civilisations × 120 mois = 4 320 mois-village, 1 440 tempêtes (une tous les trois mois), report des expéditions V165 et garde automnale actifs.
- **Résultats :** 41 mois-village à bois nul (bleus 3, noirs 0, filles 38), 0 mois à fibres nulles, 0 pénurie alimentaire.
- **Expéditions et exploration :** 539 lancées, 530 revenues, 4 466 mois-habitants en expédition, 180 découvertes supplémentaires de nœuds connus et 72 contacts diplomatiques cumulés.
- **Ressources :** production de bois 8 241,26 ; entretien 7 039,92 ; pertes météo 2 548 ; bois donné en troc 212, reçu 428.
- **Comparaison des fréquences :** une tempête tous les 4 mois (V166) : 0 rupture de bois ; tous les 3 mois (V167) : 41 ; tous les 2 mois (V165) : 317 après report. La fragilité reste surtout chez les filles, puis les bleus.
- **Analyse :** le report conserve l'exploration sous météo intermédiaire, sans pénurie alimentaire ni de fibres. Les ruptures de bois restent limitées dans ce scénario, mais ne sont pas totalement supprimées. Aucun seuil, coût ou coefficient n'a été modifié.
- **Tests :** GitHub Actions [exécution #88](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50671788065), **58/58 PASS, 0 échec**.
- **Preuve détaillée :** [Livraison V167](./LIVRAISON_BLOC1_V167_2026-12-20_2050.md).
- **Prochaine action :** poursuivre l'analyse des ruptures par saison et suivre construction, découvertes de carte et échanges sur d'autres graines. Bloc 2 reste fermé.


## Relevé horaire — 20 décembre 2026, 20h51 (Europe/Paris) — V168

- **Cumul officiel : 79,46 %** — référence V86 : 329 tâches terminées, 19 en cours, 78 à faire, 426 au total.
- **Delta : +0 point** — aucun statut du classeur n'a été modifié.
- **Simulation intermédiaire étendue :** 24 graines × 3 civilisations × 120 mois = 8 640 mois-village, 2 880 tempêtes (une tous les trois mois), report des expéditions V165 et garde automnale V163 actifs.
- **Résultats :** 116 mois à bois nul (1,34 % des mois-village), 0 mois à fibres nulles, 0 pénurie alimentaire. Bleus 3, noirs 0, filles 113.
- **Saisons :** printemps 16, été 21, automne 47, hiver 32. Les ruptures restantes se concentrent chez les filles et davantage en automne/hiver.
- **Exploration :** 1 053 expéditions lancées, 1 035 revenues, 8 854 mois-habitants en expédition, 360 découvertes supplémentaires de nœuds connus et 144 contacts diplomatiques cumulés.
- **Ressources :** production de bois 16 497,58 ; entretien 14 079,12 ; pertes météo 5 104 ; bois donné en troc 480, reçu 824.
- **Analyse :** le report des départs conserve une activité d'exploration élevée sous météo intermédiaire. Les pénuries alimentaires et de fibres restent absentes. Le point de fragilité restant est le bois des filles en automne/hiver ; aucun seuil ni coefficient n'a été modifié.
- **Tests :** GitHub Actions [exécution #89](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50671971733), **59/59 PASS, 0 échec**.
- **Render :** déploiement confirmé LIVE sur `fa892e8aa5c0cc1232cd6c3bc1ad8ae25446e478`.
- **Preuve détaillée :** [Livraison V168](./LIVRAISON_BLOC1_V168_2026-12-20_2051.md).
- **Prochaine action :** analyser la production, les pertes météo, les constructions et les retours d'expédition des filles en automne/hiver. Bloc 2 reste fermé.


## Relevé horaire — 20 décembre 2026, 21h00 (Europe/Paris) — V169

- **Cumul officiel : 79,46 %** — référence V86 : 329 tâches terminées, 19 en cours, 78 à faire, 426 au total.
- **Delta : +0 point** — aucun statut du classeur n'a été modifié.
- **Correctif IA diplomatique :** un troc ne peut plus faire descendre le stock de bois d'un participant sous son seuil opérationnel de civilisation : bleus/filles 37,5 pour 15 habitants ; noirs 18. Le plancher historique de 12 bois et les réserves des autres ressources restent inchangés.
- **Reproduction avant correctif :** filles à 20 bois pouvaient céder 4 bois et tomber à 16 ; noirs à 15 pouvaient céder 4 et tomber à 11. Après correctif, le sens du troc peut s'inverser afin d'alimenter le village qui manque de bois.
- **Scénario extrême apparié, 12 graines :** mois à bois nul 421 avant les améliorations, 317 après report des expéditions V165, puis **117 après protection diplomatique V169**. Répartition finale : bleus 14, noirs 0, filles 103. 0 pénurie alimentaire et 0 mois à fibres nulles ; 469 expéditions lancées, 460 revenues.
- **Scénario intermédiaire, 24 graines :** 8 640 mois-village, 2 880 tempêtes ; 0 mois à bois nul, 0 pénurie alimentaire, 0 mois à fibres nulles. 1 048 expéditions lancées, 1 029 revenues, 360 découvertes supplémentaires, 144 contacts.
- **Scénario extrême, 24 graines :** 8 640 mois-village, 4 320 tempêtes ; 211 mois à bois nul (bleus 35, filles 176, noirs 0), 0 pénurie alimentaire et 0 mois à fibres nulles. 911 expéditions lancées, 892 revenues, 358 découvertes et 143 contacts.
- **Échanges de bois en météo extrême, 24 graines :** bleus 156 donnés / 760 reçus ; noirs 988 / 224 ; filles 212 / 372. Les filles sont désormais importatrices nettes (+160) au lieu d'exporter massivement leur bois.
- **Garde automnale :** comparaison appariée sur 24 graines extrêmes : 211 mois à bois nul avec la garde contre 265 sans elle (54 de moins, −20,4 %). La garde est conservée ; aucune prévision parfaite de la météo future n'est utilisée.
- **Correction des métriques de troc :** V166 624 unités transférées dans chaque sens ; V167 640 ; V168 1 304. Les anciens champs « donné/reçu » séparaient les rôles du proposant et du partenaire et ne représentaient pas chacun un total global. Cette correction est une correction de mesure, sans effet sur le moteur.
- **Tests :** GitHub Actions [exécution #102](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50672927126), **64/64 PASS, 0 échec**.
- **Render :** tableau de bord confirmé LIVE sur `bc5885eb9bc8fc6b0b96cdf533edc703a43526b9`.
- **Preuve détaillée :** [Livraison V169](./LIVRAISON_BLOC1_V169_2026-12-20_2100.md).
- **Prochaine action :** analyser les 211 ruptures restantes en scénario extrême, surtout chez les filles, en séparant pertes météo, production, entretien et constructions. Bloc 2 reste fermé.


## Relevé horaire — 20 décembre 2026, 21h40 (Europe/Paris) — V170

- **Cumul officiel : 79,46 %** — classeur V86 vérifié : 329 tâches terminées, 19 en cours, 78 à faire, 426 au total.
- **Delta : +0 point** — aucune tâche du classeur n'a été clôturée par ce correctif. Aucun segment pointillé de delta n'est ajouté.
- **Barre par statut :** 329/426 = 77,23 % réalisé (#00D65A) ; 19/426 = 4,46 % en cours (#008CFF) ; 78/426 = 18,31 % à faire (#FFE600). Orange #FF7900 = difficulté ; rose #FF35A8 = critique. Le cumul pondéré compte les tâches en cours à 50 %.
- **Par bloc :** non calculable de façon fiable depuis le classeur V86 ; les lignes sont classées par phases sans correspondance explicite et vérifiée avec Bloc 1 / Bloc 2.
- **Chantier livré :** V170 corrige le contournement des réserves dans `advanceSharedProjects`. Les étapes mensuelles d'un projet commun ne peuvent plus débiter le bois ou les fibres au-dessous des réserves existantes de 12 bois et 8 fibres. Si l'un des participants ne peut pas contribuer, le projet est mis en pause sans débit ni progression.
- **Commits :** moteur `d22716b7578b0b0f1b9424281c5caf03d4fab6ac` ; tests `13bcbb66e8ba95cb7811f15d5ba9e025202897ee` ; workflow `ea6e0adbdd192d24d41b3f1d783447b9ce919c60`.
- **Tests :** GitHub Actions [exécution #103](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50677310141) terminée avec succès. Deux nouveaux tests couvrent les deux côtés du projet et les deux ressources ; la sortie détaillée n'étant pas disponible dans la réponse API, aucun total global de tests n'est inventé.
- **Render :** déploiement `dep-dck3qrq35qos73cmufkg` confirmé LIVE sur le HEAD `ea6e0adbdd192d24d41b3f1d783447b9ce919c60`. La lecture HTTP indépendante du contenu HTTPS a échoué sur une résolution DNS ; le SHA et le statut Render sont confirmés, mais pas la lecture du contenu de page.
- **Prochaine action :** contrôler les autres chemins de progression et de contribution des projets communs pour assurer une protection identique des réserves dans toute la boucle joueur/IA. Bloc 2 reste fermé.
- **Preuve détaillée :** [Livraison V170](./LIVRAISON_BLOC1_V170_2026-12-20_2140.md).


## Relevé horaire — 20 décembre 2026, 22h31 (Europe/Paris) — V171

- **Cumul officiel : 79,46 %** — classeur de référence V86 : 329 terminées, 19 en cours, 78 à faire, 426 tâches.
- **Delta : +0 point** — aucun statut du classeur n'a été modifié. Les tests ajoutés ne sont pas assimilés à des tâches clôturées.
- **Barre par statut :** 329/426 = 77,23 % réalisé (#00D65A) ; 19/426 = 4,46 % en cours (#008CFF) ; 78/426 = 18,31 % à faire (#FFE600). Orange #FF7900 = difficulté ; rose #FF35A8 = critique. Cumul pondéré : 79,46 %.
- **Par bloc :** non calculable de façon fiable depuis V86, faute de correspondance explicite et vérifiée des tâches vers Bloc 1 / Bloc 2.
- **Chantier commencé et tests ajoutés :** couverture de la reprise d'un projet commun après pause de réserve et de l'idempotence d'une étape dans le même mois. Le moteur V170 n'est pas modifié.
- **Commit tests :** `eccf81ddb86296ebeba18c9283a42836bfe7690d`.
- **CI :** GitHub Actions [exécution #105](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50682745283) — statut **queued** à 22h31 ; résultat non encore disponible, aucun PASS revendiqué.
- **Render :** service `jeu-schtroumpfs`, static site, auto-deploy actif sur `develop/bloc1-v136`. Dernier déploiement observé avant la mise à jour de ce tableau : LIVE sur `062fedc266b688ee98883d2932d1f82c618f0e70`. Le déploiement du nouveau tableau de bord doit être contrôlé après son commit.
- **Prochaine action :** contrôler CI #105, puis auditer la persistance et la reprise des projets en pause dans les sauvegardes. Bloc 2 reste fermé.
- **Preuve détaillée :** [Livraison V171](./LIVRAISON_BLOC1_V171_2026-12-20_2231.md).


### Vérification complémentaire V171 — 22h33

- **CI #105 :** [completed / success](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50682745283), **68/68 PASS, 0 échec**. Les deux tests ajoutés (reprise après pause de réserve et absence de double débit dans le même mois) passent ; les cas de pause et de progression normale existants passent également.
- **Render :** tableau de bord V171 confirmé LIVE, déploiement `dep-dck4ivlt4t2c738ta01g`, commit `6ad0bfee257100eb9dd79489d7193fae29672f9d`.
- **Cumul :** 79,46 % ; **delta : +0 point** ; aucune tâche du classeur n'est clôturée par ces tests.


## Relevé horaire — 20 décembre 2026, 22h40 (Europe/Paris) — V172

- **Cumul officiel : 79,46 %** — classeur de référence V86 : 329 terminées, 19 en cours, 78 à faire, 426 tâches.
- **Delta : +0 point** — aucun statut du classeur n'a été modifié. Les tests de sauvegarde/rechargement ne sont pas assimilés à des tâches clôturées.
- **Barre par statut :** 329/426 = 77,23 % réalisé (#00D65A) ; 19/426 = 4,46 % en cours (#008CFF) ; 78/426 = 18,31 % à faire (#FFE600). Orange #FF7900 = difficulté ; rose #FF35A8 = critique. Cumul pondéré : 79,46 %.
- **Par bloc :** non calculable de façon fiable depuis V86, faute de correspondance explicite et vérifiée des tâches vers Bloc 1 / Bloc 2.
- **Chantier réalisé :** trois tests couvrent la persistance des projets actifs, en pause et terminés via serializeSaveState/parseSaveState, la reprise après rechargement sans double débit mensuel et l'inertie des projets terminés. Aucun changement moteur ni coefficient.
- **Commits :** tests `405051dff5a653568278b8edcf117471b6ce20ff` ; workflow `57a2e471cb10306de991a49db32129b06d5c1cef`.
- **CI :** l'exécution déclenchée par les commits V172 n'est pas encore remontée par l'API au moment du relevé. Aucun résultat PASS n'est revendiqué. Dernière preuve complète : V171, 68/68 PASS, 0 échec.
- **Render :** service `jeu-schtroumpfs` auto-deploy sur `develop/bloc1-v136`. Dernier déploiement vérifié avant V172 : LIVE sur `760dfa176e7be4395ff3127e00361a48f67970f8`. Le dashboard V172 sera contrôlé après publication.
- **Prochaine action :** contrôler CI V172, puis vérifier les identifiants dupliqués et la cohérence des infrastructures lors du chargement. Bloc 2 reste fermé.
- **Preuve détaillée :** [Livraison V172](./LIVRAISON_BLOC1_V172_2026-12-20_2240.md).


### Vérification complémentaire V172 — 22h42

- **CI :** l'exécution #106 a échoué avant les tests à cause d'un échappement de retour à la ligne mal formé dans le workflow. Correction commit `7b8beb501c22e7b884c3cd980d8be1beadd869a3` ; chemins de tests vérifiés sur deux lignes YAML distinctes. Nouvelle exécution [#112](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50683649097) créée, statut **queued**. Aucun PASS V172 revendiqué.
- **Render :** dashboard V172 LIVE sur `3486232ded18b425da3f32b890ab26956528e372`, déploiement `dep-dck4mo5flo6c73b72r40`. Les commits correctifs du workflow n'affectent pas le contenu statique.
- **Cumul :** 79,46 % ; **delta : +0 point** ; aucune tâche du classeur n'est clôturée.


### Résultat final V172 — 22h43

- **CI #112 :** [completed / success](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50683649097), **71/71 PASS, 0 échec**. Les trois nouveaux tests de sauvegarde/rechargement des projets communs passent.
- **Cumul :** 79,46 % ; **delta : +0 point** ; aucune tâche du classeur n'est clôturée par cette livraison.


## Relevé horaire — 20 décembre 2026, 22h48 (Europe/Paris) — V173

- **Cumul officiel : 79,46 %** — classeur de référence V86 : 329 terminées, 19 en cours, 78 à faire, 426 tâches.
- **Delta : +0 point** — aucun statut du classeur n'a été modifié. Les tests et le correctif de validation ne clôturent pas une tâche de suivi à eux seuls.
- **Histogramme par statut :** 329/426 = 77,23 % réalisé (#00D65A) ; 19/426 = 4,46 % en cours (#008CFF) ; 78/426 = 18,31 % à faire (#FFE600). Orange #FF7900 = difficulté ; rose #FF35A8 = critique. Cumul pondéré : 79,46 %. Aucun segment pointillé de delta.
- **Par bloc :** non calculable de façon fiable depuis V86, faute de correspondance explicite et vérifiée des tâches vers Bloc 1 / Bloc 2.
- **Chantier livré dans le code :** ajout de `auditSharedProjectIntegrity` dans `engine.js`, branché sur `serializeSaveState` et `parseSaveState`. Les sauvegardes contrôlent maintenant les identifiants dupliqués, les statuts/progressions incohérents, les doublons logiques d'infrastructure et la correspondance projet terminé/infrastructure. Six tests déterministes ajoutés ; fixture V172 corrigée pour représenter un état terminé cohérent.
- **Commits :** moteur `3cd2befa972771e7bbe7b3a0d6cb76a7c430b01f` ; fixture `92cad91cf8467eaff0027464be1cb25b77410c46` ; tests `80f1177ade6e0cce6fe0a31297029724f9ca8317` ; workflow `0eef176c4e88658030a5c87435c8a205bfb9bd58` ; correction test `0b72c0ee1fa59788d4f96747646368f6e3b3b521`.
- **Tests :** CI #113 a échoué sur deux fixtures V172 incohérentes avec la nouvelle règle ; CI #115 a échoué sur une assertion de doublon logique, corrigée dans le dernier test. CI #117 sur le commit de correction est encore en cours ; aucun PASS V173 n'est revendiqué.
- **Render :** service static site auto-deploy sur `develop/bloc1-v136`. Dernier déploiement vérifié avant ce cycle : LIVE sur `06e958682b201f28c34121c0f70c897f8d941e95`. Les fichiers moteur/tests ne sont pas servis par Render ; le dashboard V173 sera contrôlé après son commit.
- **Prochaine action :** attendre CI #117 ; corriger toute régression, puis poursuivre les tests de compatibilité des sauvegardes anciennes et des participants absents. Bloc 2 reste fermé.
- **Preuve détaillée :** [Livraison V173](./LIVRAISON_BLOC1_V173_2026-12-20_2248.md).


### Résultat final V173 — 22h50

- **CI #117 :** [completed / success](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50684508865), **77/77 PASS, 0 échec**. Les six tests V173 passent : projet terminé avec infrastructure cohérente, IDs projets dupliqués, IDs infrastructures dupliqués, doublon logique de route, projet terminé sans infrastructure et progression incompatible avec le statut.
- Les échecs intermédiaires #113 et #115 ont été corrigés dans les fixtures et assertions avant la réussite #117.
- **Cumul :** 79,46 % ; **delta : +0 point** ; aucune tâche du classeur n'est clôturée par ces tests.


## Relevé horaire — 20 décembre 2026, 23h40 (Europe/Paris) — V174

- **Cumul officiel : 79,46 %** — classeur V86 : 329 terminées, 19 en cours, 78 à faire, 426 tâches ; calcul pondéré `(329 + 19 × 0,5) / 426`.
- **Delta : +0 point** — aucun statut du classeur n'a été modifié. Le correctif et son test ne constituent pas une clôture de tâche.
- **Histogramme par statut :** 329/426 = 77,23 % réalisé (#00D65A) ; 19/426 = 4,46 % en cours (#008CFF) ; 78/426 = 18,31 % à faire (#FFE600). Orange #FF7900 = difficulté ; rose #FF35A8 = critique. Aucun pointillé de delta.
- **Par bloc :** non calculable de façon fiable depuis V86, faute de correspondance explicite et vérifiée des tâches vers Bloc 1 / Bloc 2.
- **Chantier livré dans le code :** reprise des projets communs après absence d'un participant. Un projet suspendu avec `pauseReason='participant_missing'` repasse actif lorsque les deux villages sont présents ; les projets suspendus pour réserves et les projets terminés ne sont pas modifiés.
- **Commits :** moteur [db68889](https://github.com/arnorafter/jeu-schtroumpfs/commit/db6888992016087694ea61ca4d0edb3495453680) ; test [9ffc30e](https://github.com/arnorafter/jeu-schtroumpfs/commit/9ffc30ec6cec9627e8d1a8d098d5a9e40f382a23).
- **Tests :** GitHub Actions [exécution #119](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50689978543) — **completed / success, 78/78 PASS, 0 échec**. Le test ajouté couvre l'absence, le retour du participant, la reprise et l'idempotence du débit mensuel.
- **Render :** tableau de bord V174 confirmé **LIVE** par l'API Render sur le commit `a17f958fae9051574473bd4679233a8abf676e58`, déploiement `dep-dck5jgqi4fis7380d8q0`. La lecture HTTPS indépendante a échoué ; le statut LIVE et le SHA sont confirmés par l'API Render. Aucun test navigateur/iPhone réel.
- **Prochaine action :** poursuivre la compatibilité des anciennes sauvegardes et le cycle de vie des projets partagés en cas d'absence, de retour ou de réinitialisation d'un participant. Bloc 2 reste fermé.
- **Preuve détaillée :** [Livraison V174](./LIVRAISON_BLOC1_V174_2026-12-20_2340.md).



## Relevé horaire — 21 décembre 2026, 00h40 (Europe/Paris) — V175

- **Cumul officiel : 79,46 %** — classeur V86 : 329 terminées, 19 en cours, 78 à faire, 426 tâches ; calcul pondéré `(329 + 19 × 0,5) / 426`.
- **Delta : +0 point** — aucun statut du classeur n'a été modifié. Le correctif et les tests n'entraînent aucune clôture automatique.
- **Histogramme :** 329/426 = 77,23 % réalisé (#00D65A) ; 19/426 = 4,46 % en cours (#008CFF) ; 78/426 = 18,31 % à faire (#FFE600). Orange #FF7900 = difficulté ; rose #FF35A8 = critique. Aucun pointillé de delta.
- **Par bloc :** non calculable de façon fiable depuis V86, faute de correspondance explicite et vérifiée des tâches vers Bloc 1 / Bloc 2.
- **Chantier livré dans le code :** l'audit des projets partagés refuse désormais les sauvegardes dont la faction du joueur ou du partenaire est inconnue, ainsi que les paires où les deux participants désignent la même faction. Cela évite les projets qui resteraient bloqués indéfiniment avec une faction que le moteur ne peut pas retrouver.
- **Commits :** moteur [30be7fc](https://github.com/arnorafter/jeu-schtroumpfs/commit/30be7fc09a62b0c198286ab9d3a02048c4577e84) ; test [b8518bc](https://github.com/arnorafter/jeu-schtroumpfs/commit/b8518bc30357f7ba4d6c6e627ce78d5e35ae4a9c) ; workflow [dabe0fb](https://github.com/arnorafter/jeu-schtroumpfs/commit/dabe0fb0a7e09958ca10a258c33c084d0f07111e).
- **Tests :** GitHub Actions [exécution #121](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50696079316) déclenchée sur le commit workflow ; résultat en cours au moment de ce relevé. Aucun PASS n'est revendiqué avant la fin du job.
- **Render :** le déploiement du commit workflow `dabe0fb0a7e09958ca10a258c33c084d0f07111e` est en cours de construction au contrôle. Le dernier commit LIVE sera revérifié après cette publication. Aucun test navigateur/iPhone réel.
- **Prochaine action :** confirmer CI et Render sur le dernier commit, puis poursuivre l'audit des sauvegardes et du cycle de vie des projets partagés. Bloc 2 reste fermé.
- **Preuve détaillée :** [Livraison V175](./LIVRAISON_BLOC1_V175_2026-12-21_0040.md).


### Complément de validation V175 — 21 décembre 2026, 00h42

- GitHub Actions [exécution #121](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50696079316) : **completed / success — 80 tests, 80 PASS, 0 échec**. Le journal confirme `# tests 80`, `# pass 80`, `# fail 0`.
- Le test de validation des factions des projets partagés est exécuté avec le lot complet de régressions Bloc 1.
- Le déploiement du dernier commit de tableau de bord est toujours en cours au contrôle ; le statut LIVE du HEAD final sera vérifié via l'API Render. L'ouverture externe de l'URL HTTPS n'a pas renvoyé le contenu, aucun test navigateur/iPhone n'est revendiqué.


## Relevé horaire — 21 décembre 2026, 01h42 (Europe/Paris) — V176

- **Cumul officiel : 79,46 %** — classeur V86 : 329 terminées, 19 en cours, 78 à faire, 426 tâches ; calcul pondéré `(329 + 19 × 0,5) / 426`.
- **Delta : +0 point** — aucun statut du classeur n'a été modifié. La correction moteur et son test ne constituent pas une clôture de tâche.
- **Histogramme :** 329/426 = 77,23 % réalisé (#00D65A) ; 19/426 = 4,46 % en cours (#008CFF) ; 78/426 = 18,31 % à faire (#FFE600). Orange #FF7900 = difficulté ; rose #FF35A8 = critique. Aucun pointillé de delta, aucun nouveau point de tâche acquis.
- **Par bloc :** non calculable de façon fiable depuis V86 : les tâches du registre n'ont pas d'affectation explicite et vérifiable à Bloc 1 / Bloc 2.
- **Chantier livré dans le code :** protection contre les doublons d'acteurs portant la même faction dans `advanceSharedProjects`. Le projet partagé est mis en pause avec `participant_ambiguous` sans débit ni progression ; il reprend lorsque chaque faction participante est représentée de façon unique. Réserves, coûts et coefficients inchangés.
- **Commits :** moteur [1418829](https://github.com/arnorafter/jeu-schtroumpfs/commit/1418829896e1ecb1a799e248b5f9eb7621075109) ; test [f475542](https://github.com/arnorafter/jeu-schtroumpfs/commit/f475542b28c39891979634a8c89806952a2c8490).
- **Tests :** GitHub Actions [exécution #123](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50702476373) — **completed / success, 81/81 PASS, 0 échec**. Le journal du job confirme `# tests 81`, `# pass 81`, `# fail 0`.
- **Render :** déploiement `dep-dck7b97rm9kc739pgnn0` confirmé **LIVE** sur le commit `f475542b28c39891979634a8c89806952a2c8490`. L'ouverture indépendante du contenu HTTPS n'a pas abouti ; aucun test navigateur/iPhone réel n'est revendiqué.
- **Prochaine action :** poursuivre les scénarios de réinitialisation et de retour d'un village, la compatibilité des sauvegardes historiques et l'absence de double réservation entre missions, affectations mensuelles et projets partagés. Bloc 2 reste fermé.
- **Preuve détaillée :** [Livraison V176](./LIVRAISON_BLOC1_V176_2026-12-21_0142.md).


## Relevé horaire — 21 décembre 2026, 02h40 (Europe/Paris) — V177

- **Cumul officiel : 79,46 %** — référence V86 : 329 tâches terminées, 19 en cours, 78 à faire, 426 au total ; calcul pondéré (329 + 19 × 0,5) / 426.
- **Delta : +0 point** — aucun statut du classeur n'a été modifié. Aucun pointillé de delta n'est ajouté.
- **Histogramme :** 77,23 % réalisé (vert #00D65A) ; 4,46 % en cours (bleu #008CFF) ; 18,31 % à faire (jaune #FFE600). Orange #FF7900 réservé aux difficultés ; rose #FF35A8 aux critiques.
- **Tâches :** 329 terminées, 19 en cours, 78 à faire, 426 au total. **Par bloc :** non calculable de façon vérifiable depuis V86, faute de correspondance explicite des lignes vers les blocs.
- **Chantier de ce cycle :** synchronisation append-only du relevé détaillé et du tableau de bord visuel ; note de livraison V177 ajoutée. Aucun correctif moteur livré pendant ce cycle et aucune tâche du classeur clôturée.
- **GitHub :** branche `develop/bloc1-v136`. Dernier commit attesté par le déploiement Render : `d5eb34b562bb7a232a2058cf240a8e56ca5787dc`.
- **Tests :** GitHub Actions #123 sur le commit V176 `f475542b28c39891979634a8c89806952a2c8490` : `completed / success`. Aucun nouveau test moteur exécuté pendant ce cycle.
- **Render :** Static Site `jeu-schtroumpfs`, auto-deploy sur commit actif. Déploiement `dep-dck7bvfgffes739ofsfg` confirmé `live` sur `d5eb34b562bb7a232a2058cf240a8e56ca5787dc`. Lecture indépendante du contenu HTTPS non obtenue ; aucun test navigateur/iPhone revendiqué.
- **Prochaine action :** isoler dans les tests existants le scénario de réinitialisation/restauration d'un village participant, puis corriger et exécuter la non-régression avant une nouvelle livraison moteur. Bloc 2 reste fermé.
- **Preuve :** [Livraison V177](./LIVRAISON_BLOC1_V177_2026-12-21_0240.md).


## Relevé horaire — 21 décembre 2026, 03h40 (Europe/Paris) — V178

- **Cumul officiel : 79,46 %** — classeur V86 : 329 terminées, 19 en cours, 78 à faire, 426 tâches ; calcul pondéré `(329 + 19 × 0,5) / 426`.
- **Delta : +0 point** — aucun statut du classeur n'a été modifié. Le nouveau test ne clôture pas de tâche.
- **Histogramme :** 329/426 = 77,23 % réalisé (#00D65A) ; 19/426 = 4,46 % en cours (#008CFF) ; 78/426 = 18,31 % à faire (#FFE600). Orange #FF7900 = difficulté ; rose #FF35A8 = critique. Aucun pointillé de delta.
- **Par bloc :** non calculable de façon fiable depuis V86, faute de correspondance explicite et vérifiée des tâches vers Bloc 1 / Bloc 2.
- **Chantier réalisé :** ajout d'un test déterministe dans `save_shared_project_lifecycle.test.js` : un projet mis en pause pour participant absent conserve son motif après sérialisation/relecture, reprend au retour du village, ne débite qu'une étape et ne progresse pas deux fois au même mois. Le moteur n'a pas été modifié.
- **Commit :** test [8dd0798](https://github.com/arnorafter/jeu-schtroumpfs/commit/8dd0798e7754a1a3c1a80806fb87ffeed2908f60).
- **Tests :** aucune nouvelle exécution Actions n'est visible pour le commit V178 au moment du relevé. Dernière preuve antérieure : [workflow #123 — 81/81 PASS](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50702476373), sur le commit précédent. Le nouveau test reste à exécuter ; aucun résultat n'est extrapolé.
- **Render :** Static Site `jeu-schtroumpfs`, auto-deploy actif. Le déploiement `dep-dck93de0tbcc739edaj0` du commit V178 était `build_in_progress` au contrôle. Vérification du statut LIVE et du SHA final à effectuer après les commits de suivi. Aucun test navigateur/iPhone revendiqué.
- **Prochaine action :** obtenir l'exécution CI du nouveau scénario, puis contrôler le statut LIVE du dernier HEAD et poursuivre la restauration/réinitialisation des villages. Bloc 2 reste fermé.
- **Preuve détaillée :** [Livraison V178](./LIVRAISON_BLOC1_V178_2026-12-21_0340.md).


### Complément de validation V178 — 21 décembre 2026, 03h42

- GitHub Actions [exécution #124](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50715940115) : **completed / success — 82/82 PASS, 0 échec**. Le journal du job confirme `# tests 82`, `# pass 82`, `# fail 0`. Le nouveau scénario de pause `participant_missing` après sauvegarde/relecture est donc exécuté dans le lot complet Bloc 1.
- Le déploiement Render du commit de test `8dd0798e7754a1a3c1a80806fb87ffeed2908f60` a été effectué, puis remplacé par le dernier commit de suivi. Le dernier commit GitHub de cette livraison, `da6cb07cb36296d848cb98d33fc98892055f1fed`, est confirmé **LIVE** par Render : `dep-dck93juo40vs73895qi0`.
- La tentative de lecture indépendante de `https://jeu-schtroumpfs.onrender.com/SUIVI/` a échoué côté résolution DNS de l'environnement de vérification. Le statut LIVE et le SHA sont prouvés par l'API Render ; le contenu HTML servi n'est pas confirmé indépendamment.
- Le cumul reste 79,46 %, delta +0 point, 329/19/78 tâches. Aucun statut du classeur n'a été changé. Aucun test navigateur/iPhone réel.


## Relevé horaire — V179 · 04h40 (Europe/Paris)

- **Cumul : 79,46 %** — référence V86 : 329 tâches terminées, 19 en cours, 78 à faire, 426 au total ; calcul `(329 + 19 × 0,5) / 426`.
- **Delta : +0 point** — aucun statut du classeur n'a été modifié. Le test ajouté ne vaut pas clôture de tâche.
- **Histogramme cumulatif :** 77,23 % réalisé (#00D65A) ; 4,46 % en cours (#008CFF) ; 18,31 % à faire (#FFE600). Orange #FF7900 = difficulté ; rose #FF35A8 = critique. Aucun pointillé de delta.
- **Tâches :** 329 terminées, 19 en cours, 78 à faire. **Par bloc :** non calculable avec preuve, faute de correspondance explicite entre lignes du classeur et blocs de pilotage.
- **Chantier commencé :** test déterministe `monthly_duplicate_identity.test.js` : deux personnes portant le même identifiant et affectées au jardinage ne doivent compter qu'une fois dans la production mensuelle ; vérification de `activeJobCounts`, production alimentaire, drapeau `identityConflict` et gain d'expérience.
- **GitHub :** test [e076973](https://github.com/arnorafter/jeu-schtroumpfs/commit/e0769736cfc4dcce06bf564443bb3fed10aa8025) ; note de livraison [V179](LIVRAISON_BLOC1_V179_2026-12-21_0440.md) publiée par [37b3746](https://github.com/arnorafter/jeu-schtroumpfs/commit/37b3746874ce3bc8ddaddc85d08f625a84873d9e).
- **Tests :** aucune exécution GitHub Actions n'était encore associée au commit de test au moment du premier contrôle ; V179 n'est donc pas déclaré PASS. Dernière preuve antérieure : [V178, #124 — 82/82 PASS](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50715940115).
- **Render :** service Static Site `jeu-schtroumpfs`, auto-deploy actif sur `develop/bloc1-v136`. Le commit de test `e0769736cfc4dcce06bf564443bb3fed10aa8025` a été détecté, déploiement `dep-dck9velbedkc73c1m1tg` en `build_in_progress` au contrôle. Dernier LIVE confirmé avant V179 : `0efcadb0c1d4f4cbc839f5a3109c2f83aecbbcae`, déploiement `dep-dck93t1nl9ls739nmgng`. Pas de nouveau SHA LIVE revendiqué avant vérification terminale ; contenu HTTPS non relu indépendamment.
- **Prochaine action :** contrôler la CI et le déploiement V179, puis couvrir les interactions mensuelles entre missions, fatigue/repos et production. Bloc 1 uniquement ; Bloc 2 reste fermé.


## Relevé horaire — 21 décembre 2026, 05h40 (Europe/Paris)

- **Cumul pondéré : 79,46 %** — classeur V86 retrouvé dans la Bibliothèque, 426 tâches.
- **Répartition :** 329 terminées (77,23 %, vert #00D65A), 19 en cours (4,46 %, bleu #008CFF), 78 à faire (18,31 %, jaune #FFE600). Difficulté #FF7900 ; critique #FF35A8.
- **Delta : +0 point.** Aucun statut de tâche modifié ; aucun pointillé de delta.
- **Par bloc :** non calculable de façon fiable sans correspondance explicite des lignes du classeur vers les blocs.
- **Chantier réalisé :** ajout du workflow ciblé `.github/workflows/monthly-identity.yml` (Node.js 20) pour exécuter `node --test monthly_duplicate_identity.test.js` sur les changements moteur/test/workflow et sur demande manuelle.
- **Commit workflow :** [c55f1da](https://github.com/arnorafter/jeu-schtroumpfs/commit/c55f1da4380e6450fb47165dc934cb577f0725fc). Le test source existe à la racine du dépôt. Aucune exécution Actions n'a été retournée pour ce SHA à 05h40 : aucun PASS revendiqué.
- **Render :** service Static Site auto-déployé ; LIVE confirmé sur le commit précédent `2d1d952da9f22e9e07ac80f083d02e3db98c8c3a`, déploiement `dep-dck9vkne40os73f4vvig`. Le nouveau commit n'est pas encore confirmé LIVE. Contenu HTTPS non relu indépendamment.
- **Prochaine action :** confirmer l'exécution du workflow ciblé, puis poursuivre les contrôles de production/affectations individuelles.
- **Preuve :** [Livraison V180](LIVRAISON_BLOC1_V180_2026-12-21_0540.md).


## Relevé horaire — 21 décembre 2026, 05h41 (Europe/Paris)

- **Cumul pondéré : 79,46 %** — classeur V86, 426 tâches : 329 terminées, 19 en cours, 78 à faire.
- **Répartition :** 77,23 % réalisé (#00D65A), 4,46 % en cours (#008CFF), 18,31 % à faire (#FFE600) ; difficulté #FF7900 ; critique #FF35A8.
- **Delta : +0 point.** Aucune tâche du classeur clôturée ; aucun pointillé de delta.
- **Par bloc :** non calculable de façon fiable sans correspondance explicite des lignes vers les blocs.
- **Chantier réalisé :** le workflow V180 a exposé une assertion de test erronée (5 attendu, 4,25 réel). Le moteur applique le facteur de compétence 0,85 au résident sans compétence spécialisée ; le test a été corrigé pour attendre 4,25, sans toucher aux règles ni coefficients du moteur.
- **Commit correctif :** [cab97b2](https://github.com/arnorafter/jeu-schtroumpfs/commit/cab97b2b197174db2d7b34a6d4357b366e0bde69).
- **Tests :** première exécution [#1](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50729767873) en échec sur l'assertion de rendement. À 05h41, aucune exécution associée au correctif n'est encore remontée ; aucun PASS revendiqué.
- **Render :** commit précédent du tableau de bord `0d827646cb3b1109ac0b0f9804157d10530b6810` confirmé LIVE (`dep-dckarn4t0k6s73ef2esg`). Le correctif `cab97b2` est en build_in_progress ; pas encore LIVE confirmé.
- **Prochaine action :** confirmer CI et Render après le correctif, puis continuer les scénarios d'affectation mensuelle.
- **Preuve :** [Livraison V181](LIVRAISON_BLOC1_V181_2026-12-21_0541.md).


### Complément de vérification V181 — 05h42

- Le correctif `cab97b2` a déclenché GitHub Actions [exécution #2](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50729831525), terminée avec succès : **1/1 PASS, 0 échec**. Le journal confirme `node --test monthly_duplicate_identity.test.js` et le scénario de production mensuelle avec identité dupliquée.
- Le déploiement Render du commit correctif `cab97b2` est confirmé **LIVE** : `dep-dckarqqi4fis7383aod0`. Le tableau de bord V181 est ensuite en cours de déploiement ; son dernier SHA n'est pas encore confirmé LIVE à cet instant.
- Cette validation corrige le statut du test uniquement ; le delta du classeur reste +0 point.


## Relevé horaire — 21 décembre 2026, 06h40 (Europe/Paris)

- **Cumul : 79,46 %** — référence V86 : (329 tâches terminées + 19 × 0,5) / 426.
- **Delta : +0 point** — aucun statut du classeur n'a été changé. Le nouveau test ne clôture pas automatiquement une tâche.
- **Histogramme :** 329/426 = 77,23 % réalisé (vert #00D65A) ; 19/426 = 4,46 % en cours (bleu #008CFF) ; 78/426 = 18,31 % à faire (jaune #FFE600). Orange #FF7900 = difficulté ; rose #FF35A8 = critique. Aucun pointillé de delta.
- **Tâches :** 329 terminées, 19 en cours, 78 à faire, 426 au total. Progression par bloc non calculable avec les correspondances actuellement vérifiables.
- **Chantier réalisé :** ajout d'un scénario à `monthly_duplicate_identity.test.js` : un résident déjà en mission ne peut pas être remplacé dans la production mensuelle par une deuxième fiche portant le même identifiant. Le test exige zéro jardinier actif et zéro production alimentaire, et vérifie le marquage du doublon. Aucun changement de moteur, règle ou coefficient.
- **Commit test :** [574ad3a](https://github.com/arnorafter/jeu-schtroumpfs/commit/574ad3a781f9fc9695f4ad966afd6a8db0dd22cf). **Livraison :** [V182](LIVRAISON_BLOC1_V182_2026-12-21_0640.md).
- **Tests :** le workflow ciblé est configuré pour se déclencher sur le push. Aucun run n'est encore remonté pour ce commit au relevé ; résultat en attente, aucun PASS revendiqué.
- **Render :** Static Site `jeu-schtroumpfs`, branche `develop/bloc1-v136`, auto-deploy sur commit. Le nouveau SHA LIVE est à confirmer après les commits de suivi. Dernier LIVE confirmé avant V182 : `fef42ee7658722333c7e180972e68166db59ebc1`. Contenu HTTPS non revendiqué comme vérifié.
- **Prochaine action :** contrôler le workflow CI puis vérifier le commit LIVE Render ; poursuivre les scénarios mission/production et sauvegarde. Bloc 2 reste fermé.



### Complément de validation V182 — 21 décembre 2026, 06h42

- GitHub Actions [exécution #3 — 50737066224](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50737066224) : `completed / success`. Les deux tests de `monthly_duplicate_identity.test.js` passent, y compris le scénario d'un résident canonique en mission et d'une fiche dupliquée exclue de la production.
- Render : commit du test `574ad3a781f9fc9695f4ad966afd6a8db0dd22cf` confirmé LIVE (déploiement `dep-dckbnnm7bikc73fvcdu0`) ; commit du relevé `6c0e915fe475d724ef7dee0e7ee5312fdf8ca949` confirmé LIVE (`dep-dckbns5flo6c73bb1m30`). Le dernier commit visuel `61dbd3bed4c7c9ed511510ae67c07697789665a4` était encore `build_in_progress` au contrôle.
- Cumul 79,46 %, delta +0 point, 329 terminées, 19 en cours, 78 à faire sur 426 tâches V86. Aucun statut de tâche modifié ; ventilation par bloc non calculable avec preuve.
- Preuve : [Livraison V183](LIVRAISON_BLOC1_V183_2026-12-21_0642.md). Aucun test navigateur/iPhone revendiqué ; lecture HTTPS indépendante non obtenue.



## Relevé horaire — 21 décembre 2026, 07h40 (Europe/Paris)

- **Cumul : 79,46 %** — classeur de référence retrouvé dans la Bibliothèque : `Suivi_avancement_Projet_Schtroumpfs_maj86.xlsx`, 426 tâches.
- **Delta : +0 point** — aucune tâche du classeur n'a été reclassée pendant ce cycle. Le correctif et les tests ne sont pas assimilés à une clôture de tâche.
- **Histogramme :** 329/426 = 77,23 % réalisé (vert #00D65A) ; 19/426 = 4,46 % en cours (bleu #008CFF) ; 78/426 = 18,31 % à faire (jaune #FFE600). Orange #FF7900 = difficulté ; rose #FF35A8 = critique. Aucun pointillé : aucun nouveau point de progression pondérée n'est acquis.
- **Tâches :** 329 terminées, 19 en cours, 78 à faire, 426 au total. **Par bloc :** non calculable avec preuve, car le classeur ne relie pas explicitement toutes les lignes aux blocs de pilotage.
- **Chantier réellement réalisé :** correction de `monthly()` : si des fiches de même identifiant sont dupliquées et qu'au moins une porte un `missionId`, toutes les copies sont mises en conflit et exclues de la main-d'œuvre. Les doublons non liés à une mission conservent le comportement canonique précédent (première fiche conservée). Cela ferme l'asymétrie où l'ordre des fiches pouvait laisser la copie active contourner une réservation de mission.
- **Commits :** moteur [51445a1](https://github.com/arnorafter/jeu-schtroumpfs/commit/51445a142cfa973f2a62dd1a7ba81eeb651a1c62) ; test ordre inversé [669a731](https://github.com/arnorafter/jeu-schtroumpfs/commit/669a7319972c07853d29b5a36833c15a07b257f5) ; livraison [V184](LIVRAISON_BLOC1_V184_2026-12-21_0740.md).
- **Tests :** workflow ciblé [#5](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50744940046) en cours ; suite Bloc 1 [#125](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50744929227) en cours. Aucun PASS revendiqué avant leur conclusion.
- **Render :** Static Site `jeu-schtroumpfs`, branche `develop/bloc1-v136`, auto-deploy actif. Au contrôle, déploiement moteur `51445a1` = `build_in_progress`, déploiement test `669a731` = `queued`. Dernier LIVE confirmé avant ces changements : `5d1de605142a4c0a040cc9d4f2bc1558474dc3f5`. Le nouveau HEAD n'est pas déclaré LIVE. Lecture indépendante du contenu HTTPS non établie.
- **Prochaine action :** contrôler les deux workflows et les déploiements Render, puis poursuivre les scénarios de réservation, retour de mission et affectations mensuelles. Bloc 1 prioritaire ; Bloc 2 fermé.


### Complément de validation V185 — contrôle 07h42

- GitHub Actions [exécution #5](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50744940046), commit `669a7319972c07853d29b5a36833c15a07b257f5` : `monthly-identity` completed / success. Les trois scénarios de `monthly_duplicate_identity.test.js` passent (3/3).
- Suite Bloc 1 [exécution #125](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50744929227), commit moteur `51445a142cfa973f2a62dd1a7ba81eeb651a1c62` : job `legacy-rest-regressions` completed / success. Le workflow confirme le succès de l'étape de régression ciblée ; aucun nombre de tests n'est inféré.
- Render : commit de relevé `158ccdf5db92a0dee42431519aae1baacf8fb97e` confirmé LIVE ; commit visuel `649dbce45a0f0363c27230f365bdd4e91e939abc` encore `build_in_progress` au contrôle. Le HEAD visuel n'est pas déclaré LIVE. Ouverture HTTPS indépendante non accessible au vérificateur.
- Cumul 79,46 %, delta +0 point, 329 terminées, 19 en cours, 78 à faire sur 426 tâches V86. Aucun statut modifié. Progression par bloc non calculable avec preuve.
- Preuve : [Complément V185](LIVRAISON_BLOC1_V185_2026-12-21_0742.md).


## Relevé horaire — 21 décembre 2026, 07h46 (Europe/Paris) — V186

- **Cumul officiel : 79,46 %** — classeur de référence V86 retrouvé dans la Bibliothèque : 329 tâches terminées, 19 en cours, 78 à faire, 426 au total ; pondération (329 + 19 × 0,5) / 426.
- **Delta : +0 point** — aucun statut du classeur n'a été modifié. Les tests de cohérence ne clôturent pas automatiquement une tâche.
- **Histogramme :** 329/426 = 77,23 % réalisé (#00D65A) ; 19/426 = 4,46 % en cours (#008CFF) ; 78/426 = 18,31 % à faire (#FFE600). #FF7900 = difficulté ; #FF35A8 = critique. Aucun pointillé de delta acquis, car delta nul.
- **Tâches :** 329 terminées, 19 en cours, 78 à faire. Progression par bloc non calculable : aucune correspondance explicite et vérifiable des tâches vers les blocs n'est disponible dans V86.
- **Chantier réellement livré :** idempotence des équipes de mission. Une équipe runtime contenant deux fois le même index d'habitant ne doit plus appliquer deux fois les effets d'une décision ni le bonus de retour. Le helper `missionTeamIndexes` déduplique les indices entiers valides dans `resolveExpeditionDecision` et `advanceAIMissions`. Le contrôle de sauvegarde existant continue de refuser les équipes persistées malformées.
- **Commits :** tests `92e97ae5e5cce26cb321f6625f358fce1a41b6d2` ; moteur `1e107b1e46ad65902405d2fc9b3e5bccc9d9cb40` ; workflow ciblé `7b1e3737c74f6e511236188b6960ba646acd2a95` ; rapport V186 `a32f41f44ac1834154aa8efcd18ca2c4ef15fd21`.
- **Tests :** GitHub Actions [exécution #127](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50745478960) terminée `success` : **84/84 PASS, 0 échec**. Les deux tests nouveaux sont #14 (effet de décision une seule fois) et #15 (bonus de retour une seule fois). Le workflow ciblé [#7](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50745552800) est terminé avec succès : **10/10 PASS, 0 échec** (7 tests de mission/animaux et 3 tests d'identité mensuelle).
- **Render :** Static Site `jeu-schtroumpfs`, auto-deploy actif sur `develop/bloc1-v136`. Le commit moteur `1e107b1` et le tableau de bord `3079287` ont été confirmés **LIVE** avant cette correction finale. Le commit résultant de la présente mise à jour déclenche un nouveau déploiement Render, à vérifier après publication. Lecture indépendante du contenu HTTPS non confirmée ; aucun test navigateur/iPhone revendiqué.
- **Prochaine action :** poursuivre l'intégrité de la restauration de mission : réservations habitants/animaux, retour, fatigue, disponibilité mensuelle et compatibilité des anciennes sauvegardes. Bloc 1 reste prioritaire ; Bloc 2 reste fermé.
- **Preuve détaillée :** [Livraison V186](LIVRAISON_BLOC1_V186_2026-12-21_0746.md).


## Relevé horaire — 21 décembre 2026, 08h08 (Europe/Paris) — V187

- **Cumul officiel : 79,46 %** — référence V86 : 329 tâches terminées, 19 en cours, 78 à faire, 426 au total ; pondération (329 + 19 × 0,5) / 426.
- **Delta : +0 point** — aucun statut du classeur n'a été modifié. Les tests de migration et de cohérence ne clôturent pas automatiquement une tâche.
- **Histogramme :** 329/426 = 77,23 % réalisé (#00D65A) ; 19/426 = 4,46 % en cours (#008CFF) ; 78/426 = 18,31 % à faire (#FFE600). #FF7900 = difficulté ; #FF35A8 = critique. Aucun pointillé de delta acquis.
- **Ventilation par bloc :** non calculable depuis le classeur V86 avec une correspondance explicite et vérifiable des tâches vers les blocs.
- **Défaut corrigé :** les anciennes sauvegardes pouvaient conserver une réservation de mission sur un seul côté du lien (équipe sans `person.missionId`, habitant avec `missionId` absent de `mission.team`, mission avec `animalId` sans `animal.missionId`, ou l'inverse). L'audit strict vérifie désormais la concordance dans les deux sens, détecte un animal réservé mais marqué disponible, et rejette une mission qui référence un animal absent.
- **Migration compatible :** `parseSaveState` répare uniquement les liens unilatéraux non ambigus, pour le village joueur comme pour chaque faction IA. Les conflits, identifiants de mission dupliqués, animaux ambigus ou réservations contradictoires restent refusés. `serializeSaveState` reste strict et n'enregistre pas d'état incohérent.
- **Test de cycle réel :** une expédition active avec habitant et écureuil compagnon est sérialisée, rechargée, puis menée à son retour. Le test confirme la conservation des deux réservations, leur libération une seule fois, le calcul de fatigue du compagnon et l'absence de réservation résiduelle.
- **Commits moteur :** migration principale `138c2642853026c4c4c3d138cd68ddbbba28c7be` ; migration des factions IA `fbc6b5cc17471c32697ec81c4885135e7dcf42ca` ; rejet des références d'animal absentes `1cc810400ed9b5182aeeb74c80c00a5dac0d5170`.
- **Commits de tests :** cas de migration `e935781a35c2d2aa0c1fcef878844d2d07c64280` ; cas IA `a96f80823c4681ec7e708084e8fbf44c41d22881` ; collection animale absente `13fa42aac7c647d2e45866b9b88964adaa206627` ; aller-retour sauvegarde/mission/animal `3224d96133da6cd6a9012c5ed07864d4af7a808a`.
- **Tests :** GitHub Actions [exécution #134](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50748423486) terminée `success` : **96/96 PASS, 0 échec**. Workflow ciblé [#13](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50748423623) terminé `success` : **22/22 PASS, 0 échec**, incluant le test de cycle sauvegarde/rechargement/retour.
- **Render :** Static Site `jeu-schtroumpfs`, auto-deploy actif sur `develop/bloc1-v136`. Le commit HEAD `3224d96133da6cd6a9012c5ed07864d4af7a808a` est confirmé **LIVE** (déploiement `dep-dckd00on74is739vgcr0`). La lecture indépendante du contenu HTTPS n'est pas revendiquée ; aucun test navigateur/iPhone n'a été effectué.
- **Prochaine action :** poursuivre la validation multi-cycle de la santé, fatigue, repos, soins et production après retour de mission, puis tester la reprise des missions joueur et IA après plusieurs sauvegardes. Bloc 1 reste prioritaire ; Bloc 2 reste fermé.
- **Preuve détaillée :** [Livraison V187](LIVRAISON_BLOC1_V187_2026-12-21_0808.md).


## Relevé horaire — 21 décembre 2026, 08h10 (Europe/Paris) — V188

- **Cumul officiel : 79,46 %** — référence V86 : 329 tâches terminées, 19 en cours, 78 à faire, 426 au total ; pondération (329 + 19 × 0,5) / 426.
- **Delta : +0 point** — aucun statut du classeur n'a été modifié. V188 est une validation d'intégration et ne clôture pas de tâche du registre.
- **Histogramme :** 329/426 = 77,23 % réalisé (#00D65A) ; 19/426 = 4,46 % en cours (#008CFF) ; 78/426 = 18,31 % à faire (#FFE600). #FF7900 = difficulté ; #FF35A8 = critique.
- **Chantier validé :** cycle santé/fatigue/soins/animaux/production autour du retour d'expédition. Pendant l'absence, l'habitant n'est pas traité par l'infirmerie ; son état de blessure continue son évolution mensuelle et sa fatigue de mission progresse. Au retour, le lien de mission est libéré et la fatigue de retour appliquée une seule fois.
- **Après le retour :** l'animal compagnon redevient éligible aux soins ; le test vérifie l'alimentation, la confiance et la baisse de fatigue. L'habitant blessé redevient éligible à l'infirmerie au mois suivant. La guérison mesurée est proportionnelle à la couverture réelle du service (`1,5 × services.infirmary`), et non à une couverture supposée de 100 %. Au cycle suivant, l'habitant reprend son poste de jardinier et produit de la nourriture.
- **Aucun changement moteur :** V188 est un test d'intégration déterministe. Aucun coût, seuil, coefficient, rendement, durée de guérison ou règle de repos n'a été modifié.
- **Tests :** GitHub Actions [exécution #136](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50748854056) terminée `success` : **97/97 PASS, 0 échec**. Workflow ciblé [#15](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50748854133) terminé `success` : **23/23 PASS, 0 échec**. Le nouveau test apparaît comme test 17 dans la suite générale et test 9 dans la suite ciblée.
- **Commit de test :** `c8167d3cbd3a33b37a13337334a33ea1cac3b073`.
- **Render :** Static Site `jeu-schtroumpfs`, auto-deploy actif sur `develop/bloc1-v136`. Le commit de test `c8167d3` est confirmé LIVE. Le rapport et le tableau de bord V188 seront publiés dans un commit documentaire distinct puis leur déploiement sera vérifié.
- **Progression par bloc :** non calculable depuis V86, faute de correspondance explicite et vérifiable des tâches vers les blocs.
- **Prochaine action :** poursuivre les scénarios multi-mois après mission, notamment fatigue élevée, blessure persistante, soins différés, animaux indisponibles et sauvegarde intermédiaire avant retour. Bloc 1 reste prioritaire ; Bloc 2 reste fermé.
- **Preuve détaillée :** [Livraison V188](LIVRAISON_BLOC1_V188_2026-12-21_0810.md).


## Relevé horaire — 21 décembre 2026, 08h12 (Europe/Paris) — V189

- **Cumul officiel : 79,46 %** — référence V86 : 329 tâches terminées, 19 en cours, 78 à faire, 426 au total ; pondération (329 + 19 × 0,5) / 426.
- **Delta : +0 point** — aucun statut du classeur n'a été modifié. V189 est une validation d'intégration et ne clôture pas de tâche du registre.
- **Histogramme :** 329/426 = 77,23 % réalisé (#00D65A) ; 19/426 = 4,46 % en cours (#008CFF) ; 78/426 = 18,31 % à faire (#FFE600). #FF7900 = difficulté ; #FF35A8 = critique.
- **Chantier validé :** sauvegarde intermédiaire au milieu d'une mission, puis retour avec un compagnon animal épuisé. Le mois passé en mission n'alimente ni ne soigne le compagnon et ne débite pas la nourriture du village pour lui.
- **Sauvegarde/rechargement :** l'état de blessure et de fatigue de l'habitant, ainsi que l'identité et la réservation de l'animal, sont conservés sans double réservation.
- **Retour :** l'animal reçoit la fatigue de retour prévue et reste indisponible lorsqu'il dépasse le seuil ; les soins du village le ramènent ensuite sous le seuil et rétablissent sa disponibilité. L'habitant blessé est traité après son retour et reprend la production après la récupération requise.
- **Aucun changement moteur :** V189 est un test d'intégration déterministe. Aucun coût, seuil, coefficient, durée de soin, règle de fatigue ou règle de disponibilité n'a été modifié.
- **Tests :** GitHub Actions [exécution #137](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50749121890) terminée `success` : **98/98 PASS, 0 échec**. Workflow ciblé [#16](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50749121924) terminé `success` : **24/24 PASS, 0 échec**.
- **Commit de test :** `6b97502e147bdca1894ce198f42cc0d4f3549e09`.
- **Render :** Static Site `jeu-schtroumpfs`, auto-deploy actif sur `develop/bloc1-v136`. Le commit de test `6b97502` est confirmé LIVE. Le rapport et le tableau de bord V189 seront publiés dans un commit documentaire distinct puis leur déploiement sera vérifié.
- **Progression par bloc :** non calculable depuis V86, faute de correspondance explicite et vérifiable des tâches vers les blocs.
- **Prochaine action :** poursuivre la validation des missions joueur et IA après plusieurs sauvegardes, avec blessures longues, fatigue proche du seuil et animaux qui restent indisponibles après les soins. Bloc 1 reste prioritaire ; Bloc 2 reste fermé.
- **Preuve détaillée :** [Livraison V189](LIVRAISON_BLOC1_V189_2026-12-21_0812.md).


## Relevé horaire complémentaire — 21 décembre 2026, 08h44 (Europe/Paris)

- **Cumul : 79,46 %** — référence V86 : (329 + 19 × 0,5) / 426.
- **Delta : +0 point** — aucun statut de tâche modifié.
- **Histogramme :** 77,23 % réalisé (#00D65A) · 4,46 % en cours (#008CFF) · 18,31 % à faire (#FFE600). Aucun nouveau pointillé ; orange #FF7900 difficulté ; rose #FF35A8 critique.
- **Tâches :** 329 terminées, 19 en cours, 78 à faire, 426 au total. **Par bloc :** non calculable depuis V86.
- **Travail livré :** simulation de 36 mois sur trois factions, plus deux tests de contrat de raccordement de la boucle mensuelle de construction IA. Chaque faction a construit une infirmerie, un atelier et une tour de guet ; huit mois de chantier avancés par faction ; aucune pénurie alimentaire ni stock négatif dans ce scénario. Production d'outils observée : bleus 6,75 ; noirs 6,49 ; Amazones 6,47.
- **Tests reproductibles :** GitHub Actions #145 = 106/106 PASS ; #146 = 108/108 PASS ; 0 échec dans les deux workflows.
- **Commits :** simulation [2cf19f0](https://github.com/arnorafter/jeu-schtroumpfs/commit/2cf19f098b081680d83114551e10ad2aa193ccfb), workflow simulation [6d20076](https://github.com/arnorafter/jeu-schtroumpfs/commit/6d20076a8ffa6e2e1b02804198aa24881ad8b0a2), test boucle UI [9fff47f](https://github.com/arnorafter/jeu-schtroumpfs/commit/9fff47f780eaa2b07aa818d1b3a93558d5b398ba), workflow [e94a284](https://github.com/arnorafter/jeu-schtroumpfs/commit/e94a284d532924922546d33228cb63492e2b46ae).
- **Render :** Static Site `jeu-schtroumpfs`, auto-deploy actif ; dernier commit contrôlé avant ce relevé `c56802c` LIVE. Le déploiement du présent relevé doit être vérifié après publication.
- **Prochaine action :** poursuivre la simulation longue sur réserves, entretien, population et météo, puis traiter les éventuelles régressions. Bloc 2 fermé.


## Rectification V194 — référence du classeur V86 (21 décembre 2026, 09h40 Europe/Paris)

- **Source vérifiée :** fichier original de la Bibliothèque `Suivi_avancement_Projet_Schtroumpfs_maj86.xlsx`, onglet `Avancement détaillé`, 428 lignes de tâches (lignes 2 à 429).
- **Comptage exact des statuts dans ces 428 lignes :** 331 « Terminé », 19 « En cours », 78 « À faire ». La ligne 105, « Tester sauvegarde, reprise et stabilité », est toujours **À faire** dans le classeur original.
- **Correction de V193 :** la clôture de la ligne 105 n'est pas répercutée dans le classeur de référence et ne peut donc pas être comptée. Le total 332/19/77 et les 79,79 % publiés dans V193 sont retirés de l'état courant ; le rapport V193 est conservé comme historique, sans écrasement.
- **Cumul recalculé depuis le registre détaillé :** `(331 + 19 × 0,5) / 428 = 79,56 %`. Répartition : 77,34 % réalisé (#00D65A), 4,44 % en cours (#008CFF), 18,22 % à faire (#FFE600). Orange #FF7900 = difficulté ; rose #FF35A8 = critique.
- **Delta horaire : +0 point** — aucune tâche du classeur n'a été changée pendant ce cycle. Le +0,10 point par rapport aux 79,46 % du tableau de bord V86 provient uniquement du recalage sur les 428 lignes détaillées au lieu des 426 agrégées ; ce n'est pas une nouvelle clôture.
- **Par bloc :** non calculable avec preuve, car les lignes du classeur ne fournissent pas de correspondance explicite et non ambiguë avec les blocs de pilotage.
- **Travail du cycle :** correction du tableau de bord de suivi pour qu'il reflète le registre réel, sans modifier le classeur original ni les règles du jeu. Aucun changement moteur ni test nouveau revendiqué.
- **GitHub :** branche `develop/bloc1-v136`. Avant ce relevé, le dernier commit était `a23494fb353e9490bffc51dabd8618b03116637b`.
- **CI :** la dernière preuve antérieure reste GitHub Actions #147, 117/117 PASS ; aucun nouveau workflow n'a été exécuté dans ce cycle.
- **Render :** Static Site `jeu-schtroumpfs`, auto-deploy actif. Avant ce relevé, Render confirmait LIVE sur `a23494fb353e9490bffc51dabd8618b03116637b`. Le nouveau commit de suivi doit être contrôlé après publication. L'ouverture HTTP indépendante du tableau de bord n'a pas été accessible ; aucun rendu navigateur/iPhone n'est revendiqué.
- **Prochaine action :** reprendre le chantier technique de robustesse des ressources et de l'entretien sur plusieurs années, avec un test déterministe reproductible avant toute modification moteur. Bloc 1 uniquement ; Bloc 2 fermé.



## Relevé horaire V195 — 21 décembre 2026, 09h44 (Europe/Paris)

- **Cumul : 79,56 %** — registre détaillé V86 : 331 terminées, 19 en cours, 78 à faire, 428 lignes.
- **Delta horaire : +0 point** — aucun statut du classeur modifié. La ligne 105 reste « À faire ».
- **Histogramme :** 77,34 % réalisé (#00D65A) · 4,44 % en cours (#008CFF) · 18,22 % à faire (#FFE600). Orange #FF7900 difficulté ; rose #FF35A8 critique. Aucun pointillé de delta.
- **Par bloc :** non calculable avec preuve, faute de correspondance explicite des tâches vers les blocs.
- **Chantier réellement livré :** contrôle de la comptabilité mensuelle du bois et des fibres dans `seasonal_stress_resilience.test.js`. Chaque mois, pour chaque faction, le test compare le stock réel à stock initial + production − entretien, avec les plafonds existants.
- **Périmètre simulé :** 4 graines × 3 factions × 120 mois = 1 440 mois-village ; 720 mois de tempête.
- **Commit :** test [941b3ea](https://github.com/arnorafter/jeu-schtroumpfs/commit/941b3ea010f3a47c097349e1f9e570d0c6ac89f0).
- **Tests :** GitHub Actions [#148 — 117/117 PASS, 0 échec](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50762607504). Aucun changement moteur, coefficient ou règle validée.
- **Render :** LIVE sur le commit `941b3ea010f3a47c097349e1f9e570d0c6ac89f0`, déploiement `dep-dcked2gm7kps73am2l00`. Le contenu HTTPS n'a pas pu être relu indépendamment ; aucun test navigateur/iPhone revendiqué.
- **Prochaine action :** poursuivre les invariants de stocks et d'entretien sur plusieurs années, puis vérifier les effets sur la démographie et la production. Bloc 1 prioritaire ; Bloc 2 fermé.
- **Preuve :** [Livraison V195](LIVRAISON_BLOC1_V195_2026-12-21_0944.md).



## Complément V196 — validation CI (21 décembre 2026, 10h40 Europe/Paris)

- GitHub Actions [#149](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50772279275) : **117 tests, 117 PASS, 0 échec**. Le job a bien checkouté le SHA `2f5ad82dfdf79327c84cae32dd006ae4cf985374` et exécuté la suite complète Bloc 1.
- Le scénario saisonnier existant rapporte 1 440 mois-village, 720 mois de tempête, 0 mois de pénurie alimentaire et 14 mois à stock de bois nul sur ce profil extrême ; ces valeurs sont des mesures de simulation, pas des tâches clôturées.
- La nouvelle assertion vérifie la conservation des six stocks après restauration pour les 12 états sauvegardés (4 graines × 3 factions). Aucun changement moteur, coefficient ou règle validée.
- Cumul 79,56 % ; delta +0 point ; 331 terminées, 19 en cours, 78 à faire sur 428 tâches V86. Aucun statut du classeur modifié ; ventilation par bloc non calculable avec preuve.
- Render : commit test `2f5ad82` LIVE ; commit de livraison `3cdbb94` LIVE ; HEAD visuel `1208d1f` en build au contrôle. Vérifier le déploiement final après publication du présent complément.
- Preuve : [Livraison V196](LIVRAISON_BLOC1_V196_2026-12-21_1040.md). Bloc 1 prioritaire ; Bloc 2 fermé.


## Relevé horaire V197 — 21 décembre 2026, 11h40 (Europe/Paris)

- **Référence du classeur :** `Suivi_avancement_Projet_Schtroumpfs_maj86.xlsx`, onglet `Tableau de bord` : **426 tâches**, 329 terminées, 19 en cours, 78 à faire ; avancement pondéré **79,46 %**. Cette valeur provient du tableau de bord du fichier V86 consulté dans la Bibliothèque. Les 428 / 331 / 19 / 78 et 79,56 % repris dans les relevés V194–V196 ne correspondent pas aux totaux affichés par le classeur de référence ; ils ne sont pas retenus pour l'état courant. Les relevés antérieurs restent conservés comme historique.
- **Calcul :** (329 + 19 × 0,5) / 426 = 79,46 %. Répartition brute : 77,23 % réalisé (#00D65A), 4,46 % en cours (#008CFF), 18,31 % à faire (#FFE600). #FF7900 difficulté ; #FF35A8 critique.
- **Delta horaire : +0 point.** Aucune tâche du classeur n'a été changée. Le code et les tests ne sont pas assimilés à une clôture de tâche.
- **Par bloc :** non calculable avec preuve : le tableau de bord V86 ne fournit pas de correspondance explicite entre ses 426 tâches et le découpage opérationnel Bloc 1 / Bloc 2. Aucun pourcentage par bloc n'est inventé.
- **Chantier réalisé :** durcissement de l'identité persistée des habitants et animaux. `auditWorkforceIntegrity` normalise les identifiants en chaînes avant détection de doublons ; `addResident` applique la même normalisation lors de la génération d'un nouvel identifiant. Cela empêche que l'identifiant numérique `7` et l'identifiant texte `"7"` soient acceptés comme deux personnes distinctes (idem pour les animaux). Aucun seuil, coefficient ou règle de gameplay modifié.
- **Tests ajoutés :** deux cas ciblés dans `save_workforce_reservation_integrity.test.js` couvrant les collisions nombre/chaîne pour habitants et animaux. GitHub Actions #151 (workflow Bloc 1) est en cours au moment de ce relevé ; aucun résultat PASS n'est revendiqué tant que l'exécution n'est pas terminée.
- **Commits :** moteur `e4db60505247ff4298d328cca3fac8a746d6fb52` ; tests `4a753043ecbb82f8120ea1bd64bd675d1bafd035`.
- **Render :** Static Site `jeu-schtroumpfs`, branche `develop/bloc1-v136`, auto-deploy actif. Le déploiement `dep-dckg4jhnl9ls739rs8e0` est `live` sur le commit `4a753043ecbb82f8120ea1bd64bd675d1bafd035`. L'ouverture HTTPS indépendante de `/SUIVI/` a échoué dans l'outil de consultation ; aucun rendu navigateur/iPhone n'est revendiqué.
- **Tâches :** 329 terminées, 19 en cours, 78 à faire, 426 au total. Aucune clôture de tâche et aucune modification du classeur.
- **Prochaine action :** attendre le résultat du workflow #151, puis vérifier les sauvegardes IA et les migrations d'identité sur les trois factions avant tout nouveau correctif. Bloc 1 uniquement ; Bloc 2 fermé.
- **Preuve :** [Livraison V197](LIVRAISON_BLOC1_V197_2026-12-21_1140.md).


## Complément V197 — résultat CI (21 décembre 2026, 11h40 Europe/Paris)

- GitHub Actions [#151](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50782656905) : **119 tests, 119 PASS, 0 échec**, exécution terminée avec succès. Le workflow a inclus les deux nouveaux cas d'identifiants mixtes ainsi que la suite ciblée Bloc 1.
- Le résultat de test ne clôt aucune tâche du classeur : cumul toujours 79,46 % ; delta +0 point ; 329 terminées, 19 en cours, 78 à faire sur 426.
- Le code testé est au commit `4a753043ecbb82f8120ea1bd64bd675d1bafd035`. Render a confirmé LIVE sur ce commit de code (déploiement `dep-dckg4jhnl9ls739rs8e0`).
- Le commit documentaire qui met à jour ce relevé et le tableau de bord visuel déclenche un nouveau déploiement Render ; celui-ci sera vérifié séparément après publication.


## Relevé horaire V198 — 21 décembre 2026, 11h43 (Europe/Paris)

- **Cumul officiel V86 : 79,46 %** — 426 tâches, 329 terminées, 19 en cours, 78 à faire. Calcul pondéré : (329 + 19 × 0,5) / 426. Répartition brute : 77,23 % réalisé (#00D65A), 4,46 % en cours (#008CFF), 18,31 % à faire (#FFE600) ; difficulté #FF7900 ; critique #FF35A8.
- **Delta : +0 point** — aucun statut du classeur n'a été modifié. Les tests ajoutés ne sont pas assimilés à des tâches terminées. Ventilation par bloc toujours non calculable avec preuve explicite.
- **Travail complémentaire :** test de non-régression de `addResident` : un habitant existant avec identifiant numérique `7` ne doit pas permettre la création d'un second habitant avec identifiant textuel `"7"`. La fonction attribue un identifiant distinct `7-2`.
- **Tests :** GitHub Actions [#152](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/50782965642) terminée `success` : **120 tests, 120 PASS, 0 échec**. Le job a checkouté le commit `1e67b517afa730e849114e653184177288d78918`.
- **Commits :** correctif moteur `e4db605` ; tests sauvegarde et création habitant `1e67b51`.
- **Render :** Static Site `jeu-schtroumpfs` sur `develop/bloc1-v136`. Le déploiement `dep-dckg5fgu01pc73f9ir60` est `live` sur `1e67b517afa730e849114e653184177288d78918`. Le nouveau commit documentaire V198 sera vérifié après publication.
- **Prochaine action :** poursuivre l'audit des migrations de réservations mission et des identifiants dans les sauvegardes IA, sans modifier les règles validées. Bloc 1 uniquement ; Bloc 2 fermé.
- **Preuve :** [Livraison V198](LIVRAISON_BLOC1_V198_2026-12-21_1143.md).

## Relevé horaire V201 — 21 décembre 2026, 13h40 (Europe/Paris)

- Cumul pondéré V86 : **79,46 %** ; 329 terminées, 19 en cours, 78 à faire sur 426.
- Delta de ce cycle : **+0 point** ; aucune tâche du classeur n'a été clôturée.
- Barre de statuts : 77,23 % réalisé (#00D65A), 4,46 % en cours (#008CFF), 18,31 % à faire (#FFE600) ; orange #FF7900 difficulté, rose #FF35A8 critique ; aucun pointillé de delta.
- Par bloc : non calculable avec preuve.
- Correctif : préservation de l'identifiant résident numérique `0` dans la normalisation mensuelle et détection du doublon `0` / `"0"` lors d'une affectation manuelle.
- Commits : moteur `53192da696f0f498772ccafb0064c3d381a68349`, tests `7a63a809752b66f4c4f552da6bfcbecd00feef74`, note `1bad899d2eacc994393c6e566bc16ef1ec65c1c6`.
- Tests : Bloc 1 #154 **120/120 PASS** ; monthly identity #24 **27/27 PASS** ; zéro échec.
- Render : commit test `7a63a809752b66f4c4f552da6bfcbecd00feef74` LIVE, déploiement `dep-dckhslpj1cos73fmgvgg`. Le relevé horaire et l'index déclenchent un déploiement distinct à confirmer.
- Aucune validation navigateur/iPhone ; aucun statut de tâche changé ; Bloc 2 fermé.
- Preuve : [Livraison V201](LIVRAISON_BLOC1_V201_2026-12-21_1340.md).



## Relevé horaire V202 — 21 décembre 2026, 14h40 (Europe/Paris)

- Cumul pondéré V86 : **79,46 %** ; 329 terminées, 19 en cours, 78 à faire sur 426.
- Delta de ce cycle : **+0 point** ; aucune tâche du classeur n'a été clôturée.
- Barre de statuts : 77,23 % réalisé (#00D65A), 4,46 % en cours (#008CFF), 18,31 % à faire (#FFE600) ; orange #FF7900 difficulté, rose #FF35A8 critique ; aucun pointillé de delta.
- Par bloc : non calculable avec preuve.
- Correctif : prise en charge des identifiants animaux et résidents égaux à zéro dans les audits de réservations, la migration des anciennes sauvegardes et la création d'habitants. Aucune règle ou valeur d'équilibrage modifiée.
- Tests : GitHub Actions #28 sur `9558d31` = **31/31 PASS, 0 échec** ; les quatre cas V202 et le correctif moteur `11fd5c5` sont dans le checkout testé.
- Commits : moteur `786cc03`, `11fd5c5` ; tests `b6a018f`, `9558d31` ; livraison `232a035`, complément de preuve `8e6ce9d`.
- Render : auto-deploy actif ; dernier commit visuel précédemment vérifié LIVE `a6b867ecab44b3b1421e116da498b02fc287c5d1`. Les compléments de documentation postérieurs doivent encore être confirmés. HTTPS non lisible indépendamment ; aucun test navigateur/iPhone revendiqué.
- Tâches : 329 terminées, 19 en cours, 78 à faire, 426 au total. Aucun statut du classeur modifié.
- Prochaine action : exécuter et vérifier les nouveaux tests, puis confirmer le commit final LIVE et poursuivre les contrôles de réservations IA. Bloc 2 fermé.

## Relevé horaire V218 — 22 décembre 2026, 16h52 (Europe/Paris)

- Test comparatif 24 mois / trois factions : départ à 8 nourriture, 2 bois, 1 fibre, sans médicaments ni outils ; deux compagnons animaux ; quatre tempêtes consécutives au démarrage puis deux tempêtes consécutives chaque automne.
- Résultats : 0/24 mois de pénurie alimentaire et 0/24 mois sans soins animaux pour chaque faction. Nourriture finale bleue 62,15, noire 69,49, Amazones 68,44 ; santé village 100. Animaux finaux : santé 100, confiance 100, disponibles.
- Pertes météo cumulées : bleue 20 bois / 12 fibres ; noire 23 / 15 ; Amazones 20 / 12.
- CI #56 / run 51100772829 : 50/50 PASS, 0 échec ; commit test 826f5b24f9c7a2f51714388f0e40c24121508a36.
- Livraison V218 : LIVRAISON_BLOC1_V218_2026-12-22_1652.md ; commit documentaire 1439c8f036c89a94975d0e938af66711801cf1dd.
- Avancement V86 : 79,56 %, 331 / 19 / 78 sur 428 ; delta +0. Aucun statut du classeur changé. Aucune règle ou coefficient modifié.
- Render : commit documentaire 667d452b1da50e587e8b2e539dcaac2f4e50539f confirmé LIVE ; aucun test navigateur/iPhone revendiqué.
- Bloc 1 uniquement ; Bloc 2 fermé.

## Relevé horaire V219 — 22 décembre 2026, 17h27 (Europe/Paris)

- Test de famine prolongée et soins simultanés : 25 habitants, départ à zéro nourriture, 6 médicaments, un résident blessé et un malade ; six tours d'hiver forcés puis 54 mois saisonniers normaux ; trois factions.
- Mesures par faction : 9 mois avec pénurie, 69 personnes-mois touchées ; traitements actifs 47 mois ; blessure et maladie résolues au mois 6 ; nourriture >= population au mois 14.
- À 60 mois : nourriture bleue 94,46 / noire 94,71 / Amazones 94,46 ; santé village 100 pour les trois. Santé des deux patients : bleue 78,51 et 78,89 ; noire 79,29 et 79,90 ; Amazones 78,51 et 78,89.
- Les deux patients sont réaffectables : blessé -> jardinier ; malade -> collecteur. Le seuil IA de réservation du soigneur cesse de s'appliquer après disparition des affections et remontée de la santé individuelle au-dessus de 75 ; ce constat est conservé sans modifier la règle.
- CI #64 / run 51110547157 : 51/51 PASS, 0 échec ; commit test d70afbb4b0f735eee105c6c23fa85a54f093c9b2.
- Livraison : LIVRAISON_BLOC1_V219_2026-12-22_1727.md ; commit documentaire 131549ff8222eac73aa0175aebed49f7e72651ff.
- Avancement V86 : 79,56 %, 331 / 19 / 78 sur 428 ; delta +0. Aucun statut du classeur changé. Aucune règle ou coefficient modifié.
- Render : commit test exact LIVE, déploiement dep-dcla9h3tqb8s7395u0r0 ; aucun test navigateur/iPhone revendiqué.
- Bloc 1 uniquement ; Bloc 2 fermé.


## Relevé horaire V220 — 22 décembre 2026, 17h45 (Europe/Paris)

- Diagnostic de `allocateAI()` : la réservation du soigneur dépend de la santé du village < 85, ou d'un résident à santé < 75, malade ou blessé. À 75 exactement, sans affection et avec santé du village >= 85, le besoin médical devient faux.
- Le seuil d'éligibilité au traitement est distinct : `monthly()` peut encore sélectionner un résident dont la santé est < 90, même si l'IA ne réserve plus de soigneur. Cette différence explique le maintien d'une santé individuelle sous 80 dans le scénario V219.
- Ajout du test `healer_priority_threshold.test.js` : cas 74,99 ; cas 75 sans affection ; maladie/blessure à 75. Le workflow Bloc 1 a été étendu pour exécuter ce test.
- Commits : test `c176a4a4bb25076fe171ca5bbd56be401c8a3957` ; workflow `7c9be1d3ae8f719cb70a7b22c64beab790276818` ; rapport V220 et mise à jour du tableau de bord publiés séparément.
- CI sur le nouveau commit : en attente de confirmation au moment de ce relevé ; aucun PASS revendiqué pour le nouveau test.
- Render : déploiement du commit test précédent confirmé LIVE ; déploiement du commit workflow et des documents V220 en cours de propagation au dernier contrôle.
- Avancement : détail V86 331 terminées, 19 en cours, 78 à faire sur 428 ; 79,56 %, delta +0. Aucun statut changé. L'onglet Tableau de bord V86 reste à 426 / 329 / 79,46 % ; écart conservé et signalé.
- Aucune règle, seuil ou coefficient modifié. Bloc 1 uniquement ; Bloc 2 fermé. Aucun test navigateur/iPhone revendiqué.
- Livraison : [V220](../LIVRAISON_BLOC1_V220_2026-12-22_1745.md).


### Complément de validation V220 — 22 décembre 2026

- GitHub Actions Bloc 1 #181 ([run 51113206511](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51113206511)) terminé avec succès : **132/132 PASS, 0 échec**.
- L'étape `Run focused Bloc 1 regression tests` est completed/success. Les deux cas du test de frontière du soigneur sont inclus dans cette suite.
- Aucune règle ou seuil modifié ; aucune tâche clôturée ; cumul et delta inchangés.
- Le déploiement du dernier commit documentaire Render doit être confirmé après la publication de ce complément.


## Relevé horaire V221 — 22 décembre 2026, 19h35 (Europe/Paris)

- Comparatif contrefactuel sur 60 mois, trois factions, 25 habitants, une maladie et une blessure au départ, économie stabilisée.
- Politique actuelle : 15 mois avec soigneur ; santé finale des patients 84,54 et 85,22.
- Priorité expérimentale jusqu'à 90 : 32 mois avec soigneur ; santé finale 96,78 et 96,10. Gain de santé : +12,24 et +10,88 points.
- Impact économique de ce scénario isolé : production alimentaire cumulée 1 768,46 vs 1 768,47 ; bois bleue/Amazones 122,392 vs 122,390 (noire 231,185 vs 231,181) ; consommation médicale 0,642 vs 1,413 ; nourriture finale identique à 89,44.
- Limite : ce scénario ne reproduit pas la famine initiale de V219. Il ne valide pas un changement général de règle. Prochaine étape : comparaison appariée dans le scénario V219, mêmes événements et conditions pour les deux politiques.
- Test ajouté : healer_priority_counterfactual.test.js ; workflow Bloc 1 étendu. GitHub Actions #182 / run 51137363342 : **133/133 PASS, 0 échec**.
- Commits : test 2a6c44f26729bf8974c97bde1acde46c4ff4866b ; workflow 2cc9c9d343aadd1b8b39dd206a48ee49f144a1d6 ; rapport V221 fd737e41abf865acc22ded5e4a9f9c8418e62246 ; tableau de bord a2170e1b5958e3627ec597f416bdce51588221f8.
- Render : commit test/workflow 2cc9c9d confirmé LIVE (dep-dclc4rbqqgbs73e621ig). Le commit documentaire du tableau de bord et du relevé horaire doit être contrôlé après son auto-déploiement.
- Avancement V86 : 79,56 %, 331 terminées, 19 en cours, 78 à faire sur 428 ; delta +0. Aucun statut du classeur modifié. Écart de l'onglet Tableau de bord (426 / 329 / 79,46 %) non résolu.
- Aucun changement moteur, règle, seuil ou coefficient. Bloc 1 uniquement ; Bloc 2 fermé. Aucun test navigateur/iPhone revendiqué.



## Relevé horaire V222 — 22 décembre 2026, 19h38 (Europe/Paris)

- Rejeu apparié du scénario exact V219 : trois factions, 25 habitants, départ à 0 nourriture, 6 médicaments, blessure et maladie simultanées, six premiers tours forcés en hiver puis calendrier normal.
- À 60 mois, pénurie identique dans les deux politiques : 9 mois et 69 personnes-mois ; nourriture >= population au mois 14 ; affections résolues au mois 6.
- Santé finale à 60 mois (actuelle -> priorité <90) : bleue/Amazones 78,51 / 78,89 -> 84,30 / 84,68 ; noire 79,29 / 79,90 -> 83,63 / 84,24.
- À 120 mois, santé >=90 atteinte au mois 113 avec la règle actuelle ; au mois 87 (bleue/Amazones) et 84 (noire) avec priorité prolongée. Gain de délai : 26 à 29 mois.
- À 120 mois : 47 mois de soigneur avec la règle actuelle contre 90 avec priorité prolongée ; médicaments consommés +2,09 unités environ ; écart de production alimentaire cumulée inférieur à 0,1 unité ; nourriture finale identique.
- Proposition préparée, non appliquée : remplacer uniquement le seuil individuel de déclenchement du soigneur de <75 à <90 ; conserver santé globale <85, maladie/blessure active, infirmerie, plafond de travail 60 % et toutes les autres règles. Le seuil <90 est déjà celui d'éligibilité des patients dans monthly().
- CI Bloc 1 #186 / run 51138398366 : **134/134 PASS, 0 échec**. Un premier essai avec échéance imposée à 72 mois n'a pas atteint cette borne ; le test a été corrigé pour mesurer le délai réellement observé jusqu'à 120 mois.
- Commits : test long-terme 7ee2107c3efa6e96bc19bdbce7899f466eba7ac9 ; rapport V222 fbf0c95ddef0aad1f981b7df84baf12722c1684f ; tableau de bord 2dc25e993b96b851ece5199f46023111c2b1bd95.
- Avancement V86 : 79,56 %, 331 terminées, 19 en cours, 78 à faire sur 428 ; delta +0. Aucun statut du classeur modifié. Écart de l'onglet Tableau de bord (426 / 329 / 79,46 %) non résolu.
- Aucun changement moteur, règle, seuil ou coefficient appliqué. Bloc 1 uniquement ; Bloc 2 fermé. Aucun test navigateur/iPhone revendiqué.



## Relevé horaire V223 — 22 décembre 2026, 20h10 (Europe/Paris)

- Modification moteur appliquée dans allocateAI() : réservation prioritaire du soigneur déclenchée si un résident a une santé strictement inférieure à 90 (au lieu de 75).
- Conditions conservées : infirmerie requise ; santé globale <85 ou maladie/blessure active continuent de déclencher. Le plafond de travail de 60 % et l'ordre des autres métiers restent inchangés.
- monthly() inchangé ; éligibilité au traitement <90 inchangée. Aucun autre seuil, coefficient, système de production ou règle de jeu modifié.
- Tests mis à jour : seuils 74,99 / 75 / 89,99 / 90 ; affections actives à 90 ; santé globale <85 ; intégration 60 mois en économie stabilisée ; intégration V219 sur 60 et 120 mois pour les trois factions.
- CI Bloc 1 #190 / run 51145235093 : **135/135 PASS, 0 échec**.
- Commit moteur a3c523da12fc65fc59d50dd7bd94b2c014e920cc ; tests finaux 76039b4c24582b3ae1acabf3434ce4f8ae95343a, 70ca938daaf3dbef3beb3e68c5536a45a2eb90d4, 25d8c504874fc740de6a30d0101e1169a461f316 ; rapport V223 e921d87d6a6ceed556415100c841665a2eeaa765 ; dashboard 2265eb5e34202564c94ea407a866ebce4e79d76d.
- Render : commit moteur/tests 25d8c50 confirmé LIVE ; mises à jour documentaires du tableau de bord et de l'historique déclenchent un nouveau déploiement.
- Avancement V86 : 79,56 %, 331 terminées, 19 en cours, 78 à faire sur 428 ; delta +0. Aucun statut du classeur modifié. Écart de l'onglet Tableau de bord (426 / 329 / 79,46 %) non résolu.
- Bloc 1 uniquement ; Bloc 2 fermé. Aucun test navigateur/iPhone revendiqué.



---

## Relevé horaire V224 — 22 décembre 2026, 22h42 (Europe/Paris)

Test de régression ajouté pour le cas limite où cinq habitants sur dix sont en mission et où un seul poste reste disponible sous le plafond de 60 %. La priorité médicale attribue ce poste au soigneur avant les métiers secondaires ; les réservations de mission et l'audit d'intégrité sont vérifiés. Aucun code moteur ni aucune règle modifiés. CI Bloc 1 #193 : **136/136 PASS**, 0 échec. Commit final du test `2a877e54c3529532980991f508849dd02dfa4fc0`. Render : même commit confirmé LIVE. Cumul du classeur V86 inchangé : 331 / 19 / 78 sur 428, 79,56 %, delta +0. Aucun statut de tâche clôturé. Livraison : [V224](../LIVRAISON_BLOC1_V224_2026-12-22_2242.md).



---

## Vérification de publication V224 — 22 décembre 2026, 22h44 (Europe/Paris)

Le relevé détaillé et le tableau de bord visuel V224 sont publiés sur la branche. Le commit documentaire `a298e4e8683c055d352b966cedd22ec44573bc68` a été confirmé **LIVE** sur Render (déploiement `dep-dcleu1m7bikc73asphag`). Le commit de code/test `2a877e54c3529532980991f508849dd02dfa4fc0` reste l'objet de la validation CI 136/136. L'accès indépendant au contenu du site HTTPS reste indisponible dans cet environnement ; aucun test navigateur/iPhone revendiqué.
---

## Relevé horaire V225 — 22 décembre 2026, 22h57 (Europe/Paris)

- **Cumul pondéré : 79,56 %** — classeur V86, onglet « Avancement détaillé » : 331 terminées, 19 en cours, 78 à faire, 428 tâches ; calcul (331 + 19 × 0,5) / 428.
- **Delta de clôture : +0 point** — aucun statut du classeur modifié. Le nouveau test ne clôture pas une tâche de conception/développement du référentiel.
- **Barre cumulée :** 77,34 % réalisé (#00D65A) · 4,44 % en cours (#008CFF) · 18,22 % à faire (#FFE600). Légende de suivi : difficulté #FF7900, critique #FF35A8. Aucun segment pointillé : aucun nouveau point de progression acquis.
- **Progression par bloc :** non calculable avec preuve, car les tâches du classeur ne sont pas explicitement rattachées à Bloc 1 / Bloc 2. Bloc 2 reste fermé.
- **Chantier V225 réellement réalisé :** extension de `healer_priority_workforce_cap.test.js` pour combiner cinq missions réservées et fatigue individuelle. Le résident à 95 de fatigue est exclu du travail ; le résident éligible le moins fatigué reçoit l'unique poste de soigneur ; six travailleurs actifs maximum et intégrité des réservations vérifiés.
- **Règles :** aucun changement moteur, seuil, coefficient ou règle de jeu. Aucun changement de code de production.
- **CI Bloc 1 #194 :** **137/137 PASS, 0 échec** — [run 51180215135](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51180215135).
- **Commit test :** [2af77b4b0a1d667b89b2434542dd0650cc946dee](https://github.com/arnorafter/jeu-schtroumpfs/commit/2af77b4b0a1d667b89b2434542dd0650cc946dee).
- **Livraison :** [V225](../LIVRAISON_BLOC1_V225_2026-12-22_2257.md). Tableau de bord visuel : [SUIVI/index.html](./index.html).
- **Render :** Static Site configuré sur `develop/bloc1-v136`, auto-déploiement activé. Vérification du dernier commit LIVE après les commits de livraison et de tableau de bord.
- **Classeur :** l'onglet « Tableau de bord » reste à 426 / 329 / 19 / 78 et 79,46 %, tandis que « Avancement détaillé » donne 428 / 331 / 19 / 78 et 79,56 %. Écart conservé sans transfert ni écrasement.
- **Prochaine action :** couvrir l'indisponibilité simultanée de plusieurs candidats au soin sous contrainte de missions et de plafond. Aucun test navigateur/iPhone revendiqué.


## Relevé horaire V226 — 23 décembre 2026, 08h02 (Europe/Paris)

Test de non-régression de la réservation médicale quand tous les habitants sont inaptes pour cause de fatigue : aucun soigneur fictif ni travailleur actif n'est créé. 52/52 PASS. Commit `2488019` LIVE sur Render. Cumul 79,56 %, delta +0 point ; aucune tâche du classeur clôturée. Détails : [livraison V226](../LIVRAISON_BLOC1_V226_2026-12-23_0802.md).


---

## Relevé horaire V227 — 23 décembre 2026, 08h08 (Europe/Paris)

Correction d'une réservation de soigneur inutile lorsque le seul résident malade/blessé est absent en mission : le traitement mensuel excluant déjà ces résidents, ils ne doivent pas déclencher la réservation du soigneur au village. Le test ciblé échoue avant correction (run #196), puis passe après correction. CI Bloc 1 #197 : **138/138 PASS**, 0 échec. Commit moteur `a47e16fd92c37d13b22db44e948152185052519a`, confirmé LIVE sur Render (déploiement `dep-dcln6mm7bikc73b867a0`). Classeur V86 inchangé : 331 / 19 / 78 sur 428, 79,56 %, delta +0 ; aucun statut de tâche clôturé. Progression par bloc non calculable avec preuve explicite. [Livraison V227](../LIVRAISON_BLOC1_V227_2026-12-23_0808.md).



---

## Relevé horaire V228 — 23 décembre 2026, 08h43 (Europe/Paris)

Correction du calcul d'identité appliqué trop tard par l'IA : les fiches dupliquées sont maintenant détectées avant la répartition des métiers, comme dans le calcul mensuel. Les copies d'un résident en mission sont toutes neutralisées ; pour un doublon sans mission, une seule fiche reste canonique. Deux tests ajoutés. Test rouge avant correction : 52/54 PASS, 2 échecs. Après correction : régression identité **54/54 PASS** et non-régression Bloc 1 **138/138 PASS**, 0 échec. Commit moteur `63324252245d59a24605b3cce02537fbcac55d38`, test `363fcc012c23cf1c4f368c9c519858b139d70680`. Render : commit moteur exact confirmé LIVE (déploiement `dep-dclnme8u01pc73e74i9g`). Classeur V86 inchangé : 331 / 19 / 78 sur 428, cumul 79,56 %, delta +0 ; aucun statut de tâche clôturé. Barre : 77,34 % réalisé, 4,44 % en cours, 18,22 % à faire. Progression par bloc non calculable avec preuve explicite. [Livraison V228](../LIVRAISON_BLOC1_V228_2026-12-23_0843.md). Aucun test navigateur/iPhone revendiqué ; contenu HTTPS non relu indépendamment. Bloc 1 uniquement ; Bloc 2 fermé.


---

## Relevé horaire V229 — 23 décembre 2026, 08h49 (Europe/Paris)

Correction du lancement d'expédition joueur : les éclaireurs sont désormais sélectionnés via une fonction moteur qui normalise d'abord les identités. Une fiche dupliquée ne peut plus faire partir deux fois le même Schtroumpf ; si une copie est déjà en mission, toutes les copies de cette identité sont exclues. Règles d'expédition et coefficients inchangés. Tests : **141/141 PASS, 0 échec** sur la CI Bloc 1 ; **56/56 PASS** sur la suite identité mensuelle. Un premier run UI a signalé une regex mal échappée dans le test ; assertion corrigée, run complet suivant vert. Commit moteur `e6ac936d9651a8f22e8abadf5185a9e176c3dcff`, intégration UI `5d28e66b65e97d0ecace3b7082bad3a2b56da1bb`. Render : HEAD `9bdf8b5ba89b3f823bb920cc09b0613f9b1644f2` confirmé LIVE (déploiement `dep-dclnpgnf3r2c73ccmdkg`). Classeur inchangé : 331 / 19 / 78 sur 428, cumul 79,56 %, delta +0 ; aucun statut de tâche clôturé. Barre : 77,34 % réalisé, 4,44 % en cours, 18,22 % à faire. Progression par bloc non calculable avec preuve explicite. [Livraison V229](../LIVRAISON_BLOC1_V229_2026-12-23_0849.md). Pas de test navigateur/iPhone revendiqué ; contenu HTTPS non relu indépendamment. Bloc 1 uniquement ; Bloc 2 fermé.

---

## Relevé horaire V230 — 23 décembre 2026, 09h02 (Europe/Paris)

**Chantier réellement livré :** la planification d'expédition IA normalise désormais les identités avant de sélectionner les éclaireurs et exclut les copies secondaires neutralisées. Une fiche canonique peut rester sélectionnable ; l'audit continue de signaler la duplication source. Règles de mission, seuils et coefficients inchangés.

**Preuve :** CI identité mensuelle #75 — **57/57 PASS, 0 échec** ([run 51281826174](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51281826174)). Deux itérations rouges ont permis de corriger les assertions de test sans affaiblir la règle moteur. Commits moteur `8ce22ff37fe09968dd825870ff67d9ad7af42e93`, test `91b98fb1cfcbd9c4906608163913f6e4b59d9973`, assertion finale `4a92bde415cf1a10c4366b709e77fa9699d4aefc`. Livraison : [V230](../LIVRAISON_BLOC1_V230_2026-12-23_0902.md).

**Classeur V86 — onglet Avancement détaillé :** 331 terminées / 19 en cours / 78 à faire, total 428 ; cumul pondéré de référence 79,56 %, delta +0 point. Aucun statut de tâche modifié. L'onglet Tableau de bord conserve 426 / 329 / 19 / 78 et 79,46 % ; divergence historique préservée. Ventilation par blocs non calculable avec preuve explicite.

**Histogramme :** réalisé 77,34 % (vert #00D65A) ; en cours 4,44 % (bleu #008CFF) ; à faire 18,22 % (jaune #FFE600) ; difficulté orange #FF7900 et critique rose #FF35A8 signalées dans la légende. Delta horaire prouvé : +0 point, aucun pointillé de gain.

**Render :** Static Site sur `develop/bloc1-v136`, auto-déploiement activé. Commit de livraison V230 `0bb6e551718f224f1fbafe0da9fe82da12cb0fa1` ; déploiement et lecture HTTPS du dernier tableau de bord à confirmer après publication des fichiers de suivi.

**Limites :** run #75 = suite identité mensuelle 57 tests, pas la suite Bloc 1 complète. Aucun test navigateur/iPhone revendiqué. Bloc 1 uniquement ; Bloc 2 fermé.

**Prochaine action :** couvrir la sauvegarde/reprise d'une expédition IA et vérifier que les identités, réservations, membres d'équipe et disponibilité des animaux restent cohérents après rechargement.

---

## Relevé horaire V231 — 23 décembre 2026, 09h09 (Europe/Paris)

**Chantier livré :** synchronisation du contrôle des expéditions joueur avec la production et le cache PWA. Le service worker passe de v40 à v41 pour invalider les anciennes ressources. Le test de câblage de production des expéditions joueur, auparavant absent de la suite CI, a été corrigé pour correspondre au code réellement livré puis ajouté au workflow Bloc 1.

**Preuve :** GitHub Actions Bloc 1 **145/145 PASS, 0 échec** ([run 51283133899](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51283133899)), incluant désormais `player_expedition_production_wiring.test.js`. Aucun changement aux règles d'expédition, ressources, seuils ou coefficients.

**Commits :** test `15940a46071fe80daeb7d8aaec72cd71115daaa6` · cache PWA `20001f28c743110e2aae2772985e9cfbeaa0973b` · workflow CI `265ee33d62a789372bc81f302c945b37fdd158c1` · livraison V231 `6e63f7bf2e00c329d055ffe9034c6696e7749e86`.

**Render :** le commit de code/workflow `265ee33d62a789372bc81f302c945b37fdd158c1` a été confirmé LIVE (déploiement `dep-dclo2tqlti0s73frhi30`). Les commits de documentation V231 déclenchent un nouveau déploiement ; leur statut sera vérifié séparément.

**Classeur V86 :** 331 terminées / 19 en cours / 78 à faire sur 428 ; cumul 79,56 %, delta +0 point. Aucun statut modifié. Barre : 77,34 % réalisé, 4,44 % en cours, 18,22 % à faire. L'écart de l'onglet Tableau de bord (426 / 329 / 19 / 78, 79,46 %) reste préservé. Progression par bloc non calculable avec preuve explicite.

**Limites :** la mise à jour du cache est publiée ; son activation côté navigateur suit le cycle normal du service worker. Aucun test navigateur/iPhone ni lecture indépendante du contenu HTTPS revendiqué. Bloc 1 uniquement ; Bloc 2 fermé.

[Livraison V231](../LIVRAISON_BLOC1_V231_2026-12-23_0909.md).

---

## Relevé horaire V232 — 23 décembre 2026, 09h18 (Europe/Paris)

**Progression réellement acquise :** clôture de la tâche « Tester sauvegarde, reprise et stabilité » après ajout d'un test de persistance d'une expédition joueur active via les fonctions réelles `writeSaveToStorage` / `readSaveFromStorage`. Le test vérifie la conservation de la progression, de l'équipe, des réservations des résidents, du compagnon animal, de l'itinéraire, des stocks, des ressources, du calendrier et des nœuds connus ; l'audit des réservations reste propre après rechargement et un second checkpoint réussit.

**Preuve :** CI Bloc 1 **146/146 PASS, 0 échec** ([run 51284374755](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51284374755)). Test ajouté dans `save_persistent_storage.test.js`, commit `58e1083f51eb4a0fcf4af85289cd8a3f87ee0096`.

**Classeur V87 :** 332 terminées / 19 en cours / 77 à faire sur 428 ; avancement pondéré **79,79 %**, contre 79,56 % en V86, soit **+0,23 point**. Barre : 77,57 % réalisé, 4,44 % en cours, 17,99 % à faire. Une seule tâche a changé de statut. Le tableau de bord a été réconcilié avec les 428 tâches de l'onglet détaillé ; formules de synthèse par phase étendues jusqu'à la dernière ligne. V86 conservé intact.

**Synchronisation GitHub :** test, livraison V232, synthèse V87 et présent relevé publiés sur `develop/bloc1-v136`. Classeur Excel V87 et export CSV fournis en pièces jointes séparées ; aucun faux remplacement binaire dans le dépôt.

**Limites :** la tâche de sauvegarde/reprise est clôturée sur les tests automatisés ; tests réels navigateur, ordinateur et iPhone restent ouverts et non revendiqués. Bloc 1 uniquement ; Bloc 2 fermé.

[Livraison V232](../LIVRAISON_BLOC1_V232_2026-12-23_0918.md) · [Synthèse V87](./AVANCEMENT_V87.md).


---

## Relevé V233 — 23 décembre 2026

**Progression réellement acquise :** clôture de la tâche « Vérifier les personnages et noms par rapport à l'univers ». Le roster initial joueur de 15 personnages est désormais explicitement classé : 7 personnages canoniques confirmés par les références officielles, 3 personnages dont le statut dépend de l'adaptation à confirmer, et 5 créations du prototype. Les noms canoniques ont été harmonisés dans l'interface ; les créations sont conservées et identifiées comme telles.

**Preuve :** régression `character_roster_classification.test.js` intégrée au workflow Bloc 1. CI **147/147 PASS, 0 échec** ([run 51292941119](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51292941119)). Rapport d'audit : [AUDIT_ROSTER_PERSONNAGES_V233.md](../AUDIT_ROSTER_PERSONNAGES_V233.md).

**Classeur V88 :** 333 terminées / 19 en cours / 76 à faire sur 428 ; avancement pondéré **80,02 %**, contre 79,79 % en V87, soit **+0,23 point**. Une seule tâche a changé de statut. V87 est conservé intact.

**Limites :** audit limité au roster initial du joueur. Les personnages des deux autres factions, les personnages secondaires et les tests réels navigateur/iPhone restent ouverts. Bloc 1 uniquement ; Bloc 2 fermé.

[Livraison V233](../LIVRAISON_BLOC1_V233_2026-12-23.md) · [Synthèse V88](./AVANCEMENT_V88.md).


---

## Relevé V234 — 23 décembre 2026

**Progression réellement acquise :** clôture de la tâche « Vérifier et finaliser les personnages emblématiques de chaque peuple ». Les deux villages IA disposent désormais de rosters différenciés selon leur faction, avec 15 habitants chacun, des identités, rôles, traits et compétences propres. Le village bleu réutilise des personnages officiels documentés ; le village des filles intègre Saule, Tempête, Bouton d'Or, Lily et Menthe, puis des PNJ de prototype. Le peuple noir utilise des identités numérotées classées comme adaptation propre au jeu, sans inventer de noms canoniques qui ne sont pas documentés.

**Preuve :** test d'exécution de la factory réelle `makeAIResidents(faction)` pour les trois factions : 15 habitants par peuple, noms et identifiants uniques, origines explicites, profils cohérents et absence de faux personnages noirs canoniques. Test intégré à la CI Bloc 1 : **148/148 PASS, 0 échec** ([run 51301596427](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51301596427)).

**Classeur V89 :** 334 terminées / 19 en cours / 75 à faire sur 428 ; avancement pondéré **80,26 %**, contre 80,02 % en V88, soit **+0,23 point**. Une seule tâche a changé de statut. V88 conservé intact.

**Limites :** rosters de départ et IA couverts ; personnages secondaires hors rosters et tests réels navigateur/iPhone restent ouverts. Bloc 1 uniquement ; Bloc 2 fermé.

[Livraison V234](../LIVRAISON_BLOC1_V234_2026-12-23.md) · [Synthèse V89](./AVANCEMENT_V89.md).


---

## Relevé V235 — 23 décembre 2026

**Progression réellement acquise :** clôture de la tâche « Relier les compétences individuelles aux métiers et à la fatigue ». L'initialisation des factions IA fusionne désormais les compétences métier manquantes de chaque profil sans écraser les valeurs déjà présentes. Ces compétences alimentent le facteur réel de rendement du métier exercé ; les règles existantes de fatigue, santé et traits sont conservées.

**Preuve :** `ai_resident_skill_profile_merge.test.js` couvre les profils des trois factions, la fusion des champs absents, la conservation des valeurs personnalisées et l'effet d'une compétence spécialisée sur `personWorkFactor`. CI Bloc 1 **150/150 PASS, 0 échec** ([run 51307759922](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51307759922)). Code : commit `fde8da6`; HEAD de livraison : `7cb2103`.

**Classeur V90 :** 335 terminées / 19 en cours / 74 à faire sur 428 ; avancement pondéré **80,49 %**, contre 80,26 % en V89, soit **+0,23 point**. Une seule tâche a changé de statut. V89 conservé intact.

**Déploiement :** Render confirmé LIVE sur le commit `7cb2103`.

**Limites :** la calibration comparative des rendements sur de longues campagnes reste ouverte ; tests réels navigateur/ordinateur/iPhone non revendiqués. Bloc 1 uniquement ; Bloc 2 fermé.

[Livraison V235](../LIVRAISON_BLOC1_V235_2026-12-23.md) · [Synthèse V90](./AVANCEMENT_V90.md).


---

## Relevé V236 — 23 décembre 2026

**Progression réellement acquise :** clôture de la tâche « Tester les spécialisations sur des simulations de 50 ans ». Le moteur mensuel a été exécuté sur 600 cycles pour chaque faction, avec un témoin strictement identique où seule la compétence métier est neutralisée au niveau 1. Gain de production cumulée (nourriture + bois + fibres + outils) : bleus **+7,76 %**, noirs **+8,28 %**, village des filles **+14,55 %**. Traits, population, stocks initiaux, profils et règles mensuelles restent identiques ; aucun coefficient n'a été modifié.

**Preuve :** `ai_specialist_profiles_50_year_simulation.test.js` : trois comparaisons de 50 ans, une par faction. CI Bloc 1 **153/153 PASS, 0 échec** ([run 51311857562](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51311857562)). Code/test : commit `9c657ac79f4df689f8f1b05116415c8a3e8486ee`.

**Classeur V91 :** 336 terminées / 19 en cours / 73 à faire sur 428 ; avancement pondéré **80,72 %**, contre 80,49 % en V90, soit **+0,23 point**. Une seule tâche changée de statut. V90 conservé intact.

**Limites :** cette simulation isole l'effet des compétences dans le moteur mensuel ; elle ne constitue pas une campagne complète IA sur 50 ans ni une validation de l'équité globale. Les comparaisons multi-graines avec chaînes complètes, bâtiments, coûts et entretien restent ouvertes. Tests réels navigateur/iPhone non revendiqués. Bloc 1 uniquement ; Bloc 2 fermé.

[Livraison V236](../LIVRAISON_BLOC1_V236_2026-12-23.md) · [Synthèse V91](./AVANCEMENT_V91.md).


---

## Validation V237 — extension multi-graines · 23 décembre 2026

**Contrôle complémentaire sans changement de statut :** 12 graines appariées par faction, 600 cycles mensuels chacune, avec le véritable `allocateAI()` et `monthly()`. Chaque scénario spécialisé est comparé à son clone où seule la compétence métier est neutralisée au niveau 1. Total : 36 paires, 72 trajectoires de 50 ans, 43 200 mois-village.

**Résultats moyens :** bleus **+1,18 %** (plage +1,12 à +1,23 %), noirs **+1,73 %** (stable à +1,73 %), filles **+1,36 %** (plage +1,28 à +1,44 %). Aucune pénurie alimentaire dans les scénarios testés. Intégrité des affectations, santé, fatigue et stocks contrôlés à chaque mois.

**Preuve :** `ai_specialist_profiles_50_year_12_seed_simulation.test.js`, CI Bloc 1 **154/154 PASS, 0 échec** ([run 51312860436](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51312860436)). [Rapport V237](../VALIDATION_BLOC1_V237_MULTI_GRAINES_2026-12-23.md).

**Avancement inchangé : 80,72 % (V91).** Aucun nouveau statut modifié. Les coûts détaillés, les réparations, les missions et l'équité globale joueur/IA restent à tester. Bloc 1 uniquement ; Bloc 2 fermé.


---

## Validation V238 — bâtiments et services sur 50 ans · 23 décembre 2026

**Avancement réel :** la tâche « Simuler la production réelle, les soins, les animaux et la recherche des bâtiments » passe de « À faire » à « En cours », sans être clôturée. Test de 12 graines par faction, 600 mois par trajectoire : 36 trajectoires et 21 600 mois-village. Pour chaque faction, 12 ateliers, 12 infirmeries et 12 tours de guet achevés; aucune pénurie alimentaire et aucun stock nul de nourriture, bois ou fibres. Les soins, nourrissages d'animaux, missions, météo, chantiers et sauvegardes/restaurations sont contrôlés.

**Résultats :** 324 expéditions lancées et revenues par faction; 298 à 301 traitements; 27 299 à 27 362 nourrissages d'animaux; environ 481 unités d'outils produites par faction. Le registre de connaissance ne progresse que pour les Bleus : les effets de recherche des autres factions restent ouverts.

**Preuve :** `fifty_year_three_faction_building_services_simulation.test.js`, CI Bloc 1 **155/155 PASS, 0 échec** ([run 51314001874](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51314001874)).

**Classeur V92 :** 336 terminées / 20 en cours / 72 à faire sur 428; avancement pondéré **80,84 %**, contre 80,72 % en V91, soit **+0,12 point**. Une tâche passée en cours, aucune clôture artificielle. V91 conservé.

**Limites :** l'audit ne trouve pas encore de boucle réelle de dégradation/réparation des bâtiments. Les effets productifs et la recherche de tous les bâtiments/factions restent incomplets. Tests réels navigateur/ordinateur/iPhone non revendiqués. Bloc 1 uniquement; Bloc 2 non commencé.

[Livraison V238](../LIVRAISON_BLOC1_V238_2026-12-23.md) · [Synthèse V92](./AVANCEMENT_V92.md).


## Reprise et vérification V245 — 23 décembre 2026

- **Correction documentaire :** le fichier V245 référencé dans le journal était absent de la branche. Il a été recréé puis relu avec succès sur `develop/bloc1-v136` (blob `09fa03e84825936ecdfe0616be153d43fd9efaeb`).
- **Sauvegardes :** vérification du code réel : version V16, clé `smurfPrototypeSave`, parseur/serializeur dédiés, migrations additives existantes et contrôles d'intégrité des réservations et projets partagés.
- **Garde-fou :** aucune modification moteur ni migration activée avant constitution de fixtures de sauvegardes réelles et tests de non-régression. Aucun déploiement revendiqué.
- **Classeur :** inchangé ; aucun pourcentage ni tâche clôturée ajouté.
- **Suite :** établir l'inventaire exact des tests CI et des fixtures de sauvegarde avant le premier changement de schéma V246.

## Correctif V251 — validation des valeurs de condition · 23 décembre 2026

- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé.
- **Constat :** V250 rejetait les conteneurs buildingCondition mal formés, mais acceptait encore des valeurs internes non numériques (par exemple une chaîne ou null). Ces données auraient contaminé les futurs calculs si la condition était activée.
- **Correction moteur :** le parseur exige maintenant que chaque valeur de condition soit un nombre fini, pour le joueur comme pour les factions IA. Aucune borne minimale ou maximale n'est imposée ici : les seuils de gameplay restent à valider séparément.
- **Tests ajoutés :** deux cas ciblés vérifient le rejet d'une valeur texte côté joueur et d'une valeur nulle côté IA.
- **Commits :** moteur e672fd06f65dfd9dd845ce4bab6c684ab9fb6d44 ; tests 7d39d8ff91dd674694026161c50ae23a779d005e.
- **Validation :** CI Bloc 1 #237/#238 et CI identité #83 déclenchées, encore en attente au moment de cette entrée. Déploiements Render des commits moteur et tests en cours/en file d'attente ; aucune mise en production V251 annoncée avant confirmation.
- **Limites :** aucune règle d'usure, de météo ou de réparation activée ; aucun coût, seuil ou délai inventé. Classeur inchangé ; aucun pourcentage ni tâche clôturée revendiqué.


## Livraisons V252–V253 — services des bâtiments et registre de recherche · 23 décembre 2026

### V252 — contrat de services des bâtiments pour les trois factions
- **Tests ajoutés :** contrat de service couvrant Bleus, Noirs et Amazones : cuisine, entrepôt, atelier, infirmerie, tour de guet et bonus du potager. Vérification des effets déjà présents dans le moteur, sans modifier leurs coefficients.
- **Couverture :** niveaux de service bornés et absence de service lorsqu'un bâtiment n'est pas construit.
- **Commits :** tests `ae6de8d728a0474e6d02f1ad3c6b0216e20f5b01` ; intégration CI `6c8e83a3a52b856a54d4edffe26601027ab37077`.
- **Validation :** CI Bloc 1 #239 terminée avec succès ; déploiement Render `dep-dclv541bfp9c739ts8e0` confirmé LIVE au moment du contrôle.

### V253 — registre de recherche indépendant et interface consultative
- **Sauvegardes :** ajout d'un registre `research` distinct du compteur historique `knowledge`, avec `projects`, `activeProjectId` et `unlocks`. Migration additive pour la partie du joueur et chaque faction IA ; les valeurs existantes sont conservées et les structures/champs mal formés sont rejetés.
- **Tests de migration :** sauvegardes anciennes, conservation des projets/déblocages, aller-retour parse/sérialisation et validation des champs.
- **Interface :** onglet « Recherche » en lecture seule présentant les projets, le projet actif et les déblocages sauvegardés. Les nouvelles parties initialisent le registre pour le joueur et les deux factions IA.
- **Garde-fous :** aucun coût, délai, taux de progression, rôle de recherche ou effet de gameplay n'a été inventé ou activé. Le compteur `knowledge` reste séparé.
- **Commits :** moteur `3cef9e18c9cdfbd385d47b0953dc18ddfa6fdce3` ; tests migration `3555c7ec35491c08201a4a07c4c5b3fdf57e8839` ; intégration CI `27e2f3753382965d08597da7bfeb1cb331179236` ; interface `372b04994e6b5955a2809ef452a78894c3df7f71` ; tests UI `a1c2fe7c1ce2834c0edce394e3d51c080216f464` ; workflow `654c8898f66e61eccf6c22e57255e69427450700`.
- **Validation :** CI #241 (migration) et #243 (interface + régressions ciblées) terminées avec succès. Render : commit interface déployé ; commit tests UI confirmé LIVE lors du dernier contrôle.
- **Limites :** la recherche n'est pas encore une mécanique jouable : ses règles métier restent à définir. Aucun test manuel réel sur iPhone/navigateur n'est revendiqué.

**Suivi global :** Bloc 1 uniquement ; Bloc 2 non commencé. Classeur de progression non modifié ; aucun pourcentage ni tâche clôturée ajouté sur la seule base de ces livraisons.


## V254 — recherche active par affectation d'habitants · 23 décembre 2026

- **Décision utilisateur :** option A validée — la recherche est une activité active qui mobilise des habitants.
- **Poste ajouté :** `research` / « Recherche », assignable depuis l'écran Habitants. Il n'est pas classé comme travail physique ; il reste soumis aux contrôles de disponibilité, santé, fatigue, missions et plafond commun de 60 %.
- **Progression :** chaque chercheur réellement actif augmente la progression du projet sélectionné selon son facteur de compétence et ses traits, en utilisant les facteurs de travail existants. La progression n'avance pas sans projet actif. Le compteur `knowledge` de construction reste séparé.
- **Projet de départ :** « Étude de la forêt », initialisé pour le joueur et les deux factions IA dans une nouvelle partie. Les anciennes sauvegardes peuvent lancer ce projet depuis l'onglet Recherche.
- **IA :** les villages IA peuvent affecter un chercheur lorsque le projet est actif et que les réserves alimentaires et de bois sont au-dessus des seuils de sécurité existants ; un créneau est alors pris sur la cueillette, dans le plafond de travail.
- **Tests ajoutés :** affectation du poste, calcul de progression, absence de progression sans projet, allocation IA et maintien du plafond.
- **Commits :** moteur `cea31e9af32ad5c03c639c6bbae4db762a7ce3c4`, correctif traits `bf53f05e1e35593433fb40b5de719647b3995f26`, interface `8f16355e83a84e2707cf43cd75219b0d50f41fd9`, allocation IA `cbd424f34db92da798c5516657f1964acc6edd76`, nettoyage moteur `6af1113b97057a058d5594b7ed1289a7d6b90c89`, tests `510fffadb581bbf5578c3555531e79e40d603432`, CI `97544d9996fbb5c8673188d728c96d12837f87bb`, correctif interface `b490b70aceed6841fcafd9e7bd646129097912ad`, tests UI `a517499f1a18d98af36778886ce9c070e1fcc6a7`.
- **Déploiement :** Render du commit `be5a7dea1aa4f086c303bbbe85087010bed54217` confirmé LIVE.
- **Validation en attente :** les runs GitHub #252/#255 et la validation isolée #1/#2 se terminent en échec, mais l'API ne fournit ni étapes ni logs ni artefacts pour ces jobs (steps null, logs 404, artefacts absents). La livraison n'est donc pas déclarée validée CI. Une investigation des runners/tests reste nécessaire avant de clore V254.
- **Limites conservées :** aucun coût de recherche, seuil de fin, bonus ou effet de déblocage n'est inventé. La progression est mesurée en points de travail sans fin automatique ; les effets des futurs déblocages restent à définir. Bloc 1 uniquement ; Bloc 2 non commencé. Classeur de progression inchangé.

 
## V257 — garde-fou de sélection du projet actif IA · 23 décembre 2026

- **Audit ciblé :** l'allocation IA vérifiait qu'un identifiant de projet actif était renseigné, mais pas que cet identifiant correspondait réellement à un projet du registre. Dans une sauvegarde incohérente, l'IA pouvait donc réserver un habitant à la recherche sans qu'aucune progression ne soit possible.
- **Correction :** l'IA ne réserve désormais un chercheur que si le projet sélectionné existe bien dans `research.projects`. Aucun taux, seuil de sécurité, coût ou effet de recherche n'a été modifié.
- **Test ajouté :** un identifiant actif orphelin doit laisser le poste recherche non affecté.
- **Commits :** moteur `62499a09b83db95775441bc6d0e7432bfe45aa52` ; test `9e8d7f32f1fa35afcb87be354ba1773b494e322d`.
- **CI :** la validation longue n'a toujours pas démarré. Le run de recherche #3 et plusieurs workflows de régression déclenchés dans la même période se terminent sans étapes exécutées ; les workflows de régression avaient encore des succès plus tôt le même jour. Le diagnostic reste un échec d'exécution des jobs, pas un échec démontré des assertions du moteur. Aucun résultat de simulation 50 ans n'est revendiqué.
- **Déploiement :** le commit de correction moteur déclenche le déploiement Render automatique ; statut à confirmer après publication.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé. Aucune modification du classeur ni progression chiffrée déclarée.

 
## V258 — déploiement du garde-fou et contrôle CI · 23 décembre 2026

- **Production :** Render confirme LIVE le commit moteur `62499a09b83db95775441bc6d0e7432bfe45aa52`, puis le commit de test `9e8d7f32f1fa35afcb87be354ba1773b494e322d` sur le site statique. La branche publiée reste `develop/bloc1-v136`.
- **CI après correction :** les runs #4 (recherche active) et #5 (régressions affectations/repos) se terminent en échec, avec zéro étape exécutée dans les deux jobs. Cela ne permet toujours pas de conclure sur les tests eux-mêmes.
- **État technique :** le garde-fou « projet actif réellement présent » est commité et déployé. La campagne de 50 ans reste préparée mais non exécutée.
- **Suivi :** aucun pourcentage global ajouté ; aucune tâche de validation clôturée sans résultat. Bloc 1 uniquement ; Bloc 2 non commencé.

 
## V259 — consolidation du diagnostic d'exécution · 23 décembre 2026

- **Vérification CI complémentaire :** pour les deux jobs déclenchés par le commit de test V257, l'API GitHub retourne zéro étape ; la récupération des journaux renvoie 404 BlobNotFound. Le workflow n'a donc fourni ni sortie Node, ni rapport de test, ni artefact. Le problème est en amont de l'exécution des tests.
- **Périmètre technique revu :** la campagne 50 ans couvre 3 factions × 12 graines × 600 mois, soit 21 600 mois-faction. Son compteur `healthShortage` est calculé dans le moteur à partir du déficit de nourriture du mois ; malgré son nom historique, il correspond bien à la pénurie alimentaire convertie en habitants affectés. Aucun résultat de cette campagne n'est disponible à ce stade.
- **Publication consolidée :** Render confirme LIVE le dernier commit de la branche, journal inclus : `1c90c04f90278ffefe9d7eb225aa218b9aa5ee25`. Les changements moteur V257 sont donc servis par le site.
- **Décision de contrôle :** pas de nouvelle relance identique tant que l'environnement GitHub ne fournit pas de runner ; pas de création de service Render payant ni de ressource persistante de test sans accord explicite.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé. Aucun coefficient économique, seuil de sécurité ou paramètre gelé modifié. Classeur et pourcentage global inchangés.


## V260 — garde-fous de réserves pour la recherche IA · 23 décembre 2026

- **Audit ciblé :** la recherche IA est volontairement conditionnée à deux réserves de survie : nourriture au moins égale à 1,5 unité par habitant et bois au moins égal à max(12, 0,8 unité par habitant). Ces seuils existants n'ont pas été modifiés.
- **Test de non-régression ajouté :** vérifie que l'IA suspend l'affectation recherche si la nourriture OU le bois passe sous son seuil, puis reprend la recherche lorsque les deux réserves sont rétablies.
- **Commit :** test f5c6f4bb15fd88822a9748da74f87e3aa79a17d9.
- **Exécution :** non validée à cette heure. Les workflows GitHub précédents échouent avant la première étape (jobs sans étapes ni logs) ; ce nouveau test n'est pas présenté comme exécuté ni réussi.
- **Déploiement :** le site Render publie le moteur et l'interface ; ce changement concerne uniquement un fichier de test et le présent journal.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé. Aucun paramètre gelé ni coefficient économique modifié. Classeur et pourcentage global inchangés.


## V261 — intégrité des projets de recherche sauvegardés · 23 décembre 2026

- **Défaut corrigé :** le parseur acceptait des entrées de projet nulles ou non-objets, des identifiants absents/vides ou dupliqués, ainsi que des progressions négatives ou non numériques.
- **Correction :** validation stricte des entrées `research.projects` pour le joueur et les factions IA. Les champs métier non concernés et les déblocages existants sont conservés ; un identifiant actif orphelin reste traité par le garde-fou IA existant, sans réécriture automatique de sauvegarde.
- **Tests ajoutés :** entrées nulles, identité absente, doublons, progression négative/non numérique et ledger IA mal formé.
- **Commits :** moteur `e4e040a4d289ed45bca131c7c01b7d1c05e94acb` ; tests `a85365ab27d0ba0413e7e2b8040e3438d179dd1f`.
- **Publication :** Render confirme LIVE le moteur `e4e040a4d289ed45bca131c7c01b7d1c05e94acb`. La publication du commit de tests est distincte ; elle ne constitue pas une exécution des tests.
- **Limites :** aucune simulation de campagne revendiquée, aucune règle économique ni coefficient modifié. Classeur et pourcentage global inchangés. Bloc 1 uniquement ; Bloc 2 non commencé.


## V262 — contrôle à l'écriture des sauvegardes · 23 décembre 2026

- **Écart détecté :** V261 protégeait le chargement, mais `serializeSaveState` pouvait encore produire une sauvegarde contenant un registre de recherche mal formé.
- **Correction :** le contrôle est maintenant appliqué avant écriture pour le joueur et les factions IA ; les registres valides restent sérialisables.
- **Tests ajoutés :** refus de progression négative, identifiants en double et progression non numérique côté IA ; acceptation d'un registre valide.
- **Commits :** moteur `f5d5b573d01c94704c2024fceeffee9227e490c2` ; tests `8b16191868ae3b79bc383c575ccc658886af64f1`.
- **Validation :** code et tests ajoutés. Leur exécution automatisée n'est pas encore confirmée ; publication Render à vérifier.
- **Périmètre :** Bloc 1 uniquement. Aucun coefficient, règle économique, classeur ni pourcentage global modifié. Bloc 2 non commencé.


## V263 — affectations de recherche sans projet · 23 décembre 2026

- **Défaut détecté :** un habitant affecté à la recherche restait compté comme actif et accumulait de la fatigue même si aucun projet valide n'était sélectionné ; aucune progression n'était pourtant produite.
- **Correction :** ces affectations sont maintenant exclues du calcul des travailleurs actifs tant qu'aucun projet réel ne correspond à `activeProjectId`. Elles ne consomment donc plus de place dans le plafond de travail et ne génèrent plus de fatigue inutile.
- **Test renforcé :** vérifie l'absence de progression, de place de travail consommée et de fatigue dans ce cas. Le test du chercheur actif reste inchangé.
- **Commits :** moteur `604d4fd2411f595b981445f5e6ebcbef2b0abb5b` ; tests `77886ed9b396983ea905bf4adc51ff76ca13a28a`.
- **Validation :** code et test ajoutés ; exécution non confirmée. Publication à vérifier.
- **Périmètre :** Bloc 1 uniquement ; pas de changement des seuils de ressources, coefficients ou règles économiques. Bloc 2 non commencé.


## V264 — sélection de recherche orpheline · 23 décembre 2026

- **Défaut détecté :** une sauvegarde pouvait déclarer un projet actif dont l'identifiant ne correspondait à aucun projet du registre. Le village se retrouvait alors avec une recherche sélectionnée mais inexécutable.
- **Correction :** chargement et enregistrement refusent désormais une sélection active orpheline, pour le village du joueur comme pour les factions IA. Une sélection nulle reste autorisée.
- **Tests ajoutés :** sélection absente du registre refusée au chargement (joueur et IA) et à l'enregistrement.
- **Commits :** moteur `da4ddf56fddbb166b4220ea05148a85628c9c805` ; tests `6186fd4703c7939910d63f653176f58f026b0339`.
- **Validation :** code et tests ajoutés ; exécution non confirmée. Publication à vérifier.
- **Périmètre :** Bloc 1 uniquement ; aucun seuil, coefficient ou règle économique modifié. Bloc 2 non commencé.


## V265 — registre de recherche incomplet avec sélection active · 23 décembre 2026

- **Défaut détecté :** une sauvegarde pouvait omettre la liste `projects` tout en conservant un `activeProjectId`. La migration créait alors une liste vide sans effacer cette sélection, recréant une référence orpheline après validation.
- **Correction :** le chargement refuse maintenant ce cas pour le joueur et les factions IA. Un registre partiel sans sélection active reste migrable.
- **Tests ajoutés :** cas joueur, IA et cas partiel inactif autorisé.
- **Commits :** moteur `6455e335e80861577ed7e1a13c7f7ff83777f94c` ; tests `c681a0968f48c9d9cbe646995d487ac62e3d4594`.
- **Validation :** code et tests ajoutés ; exécution non confirmée. Publication à vérifier.
- **Périmètre :** Bloc 1 uniquement ; aucun changement de règle économique, seuil ou coefficient. Bloc 2 non commencé.


## V266 — migration des registres de recherche partiels pour les trois factions IA · 23 décembre 2026, 22 h 55 (Europe/Paris)

- **Travail réalisé :** ajout d'un test couvrant la normalisation des registres de recherche partiels inactifs du joueur et des trois factions IA, avec vérification de l'indépendance des objets migrés.
- **Commit test :** `1300421bda8f057a1f2c718f7b6b8fc54ed90745`.
- **Exécution :** aucun workflow associé au commit et aucun statut CI déclaré ; test ajouté, exécution non confirmée. Ne pas compter comme test PASS.
- **Render :** déploiement du commit de test `dep-dcm473cs728c739avbf0` observé en `build_in_progress`, pas LIVE au dernier contrôle.
- **Progression :** aucun delta revendiqué. Aucun statut du classeur modifié. Le fichier disponible dans la branche est `Suivi_avancement_Projet_Schtroumpfs_maj69_2.xlsx` (blob `879f738be463cf34f2244ac461eda5f997124693`) ; ses données n'ont pas été réconciliées ici avec les registres. Les totaux et pourcentages sont donc laissés non confirmés.
- **Cohérence documentaire :** le présent journal atteint V266, tandis que `SUIVI/index.html` s'arrête à V237 ; désynchronisation constatée et à corriger au prochain cycle avec le dernier classeur inspecté.
- **Livraison :** `LIVRAISON_BLOC1_V266_2026-12-23_2255.md`.
- **Périmètre :** Bloc 1 uniquement. Aucun coefficient ni règle économique modifié. Bloc 2 fermé.

**Prochaine action :** obtenir une exécution reproductible du test, réconcilier le classeur maj69_2 avec les relevés V récents, puis aligner le tableau de bord sur les seules valeurs démontrées.


## V267 — affectation de recherche conditionnée au projet actif · 24 décembre 2026, 07 h 19 (Europe/Paris)

- **Correction moteur :** `assignPerson(..., 'research')` refuse désormais l'affectation si aucun projet actif ne correspond à une entrée réelle de `research.projects`. Le refus renvoie `no_active_research` et ne modifie ni le poste ni le mois d'affectation du résident.
- **Cas conservés :** l'affectation reste autorisée lorsque le projet sélectionné existe. Les règles de disponibilité, santé, fatigue et plafond de travail ne changent pas.
- **Tests ajoutés :** refus sans projet, refus avec identifiant orphelin, absence d'effet de bord sur l'habitant, acceptation avec projet actif.
- **Commits :** moteur `9d649f1590680a5018fd628d35cde08c792b716a` ; tests `a81b6bb54818826fa2b240bbdd8e0d291a470715`.
- **Exécution :** tests ajoutés mais non exécutés dans cet environnement ; aucun PASS revendiqué. Statuts GitHub Actions non disponibles pour la nouvelle série au moment du relevé.
- **Progression :** aucun delta chiffré. Le classeur de suivi trouvé sur la branche doit être réconcilié avant tout changement de statut ou pourcentage.
- **Render :** déploiement automatique des commits à vérifier ; aucun nouveau statut LIVE revendiqué ici.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 fermé. Aucun coefficient ni seuil économique modifié.

**Prochaine action :** obtenir l'exécution effective des tests de migration et d'affectation, puis réconcilier le classeur de tâches et aligner le tableau de bord sur ses seules données certifiées.


## V268 — plafond de main-d'œuvre appliqué aux affectations manuelles · 24 décembre 2026, 07 h 26 (Europe/Paris)

- **Défaut corrigé :** l'écran pouvait accepter une nouvelle affectation manuelle alors que le plafond mensuel de 60 % était déjà atteint. La résolution mensuelle écartait ensuite silencieusement les travailleurs excédentaires selon son tri, sans que le joueur soit averti.
- **Correction :** `assignPerson` applique maintenant le même plafond que la boucle mensuelle, en déduisant les habitants déjà en mission. Le remplacement du métier d'un habitant déjà actif ne le compte pas deux fois ; le repos reste toujours sélectionnable.
- **Tests ajoutés :** refus quand la capacité est atteinte avec un membre en mission, absence de mutation au refus, autorisation du repos et remplacement de métier sans double comptage.
- **Commits :** moteur `e1a2e56efbfe1fe12c560a87b3e72719a6ff94a3` ; tests `8b654d6ada2c8a702167aa09a2ef0ca268d4e64d`.
- **Exécution :** tests ajoutés, mais aucune exécution effective n'est disponible ici ; aucun PASS revendiqué.
- **Progression :** aucun delta et aucune tâche du classeur clôturée. Le classeur GitHub de référence maj69_2 donne 391 tâches, 291 terminées, 9 en cours et 91 à faire (avancement pondéré 75,5754 % dans son onglet de synthèse), mais il s'agit d'un état de conception/projet antérieur et non d'une preuve de clôture des corrections V267/V268. Aucun chiffre n'est transféré aux blocs sans recalcul complet par tâche.
- **Render :** déploiement des commits à vérifier ; aucun statut LIVE revendiqué dans ce relevé.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 fermé. Aucun coefficient économique ni rendement modifié.

**Prochaine action :** faire exécuter les tests, puis vérifier sur le déploiement LIVE que le formulaire d'affectation restitue bien le refus de capacité.


## Complément V268 — résultat des validations et publication · 24 décembre 2026, 07 h 27 (Europe/Paris)

- **Workflows :** les validations déclenchées sur les commits moteur et tests se terminent en échec : régressions d'identité mensuelle, affectations/repos et recherche active. Les jobs retournent un état `failure`, mais aucune étape exploitable ni aucun journal de job n'est disponible via GitHub pour identifier la cause. Les nouveaux tests V268 ne sont donc pas déclarés réussis.
- **Déploiement :** Render confirme `LIVE` sur le commit du tableau de bord `e5cd2c9a8a526952643baea5d59d13f01e6703b1`. Le commit moteur V268 `e1a2e56efbfe1fe12c560a87b3e72719a6ff94a3` a été déployé puis remplacé par le déploiement du tableau de bord, qui contient le même moteur servi depuis la branche. Le statut LIVE du site ne vaut pas validation des tests.
- **Progression :** delta certifié +0 point ; aucune tâche du classeur n'est clôturée par le seul ajout de code ou de tests. Référence maj69_2 : 391 tâches, 291 terminées, 9 en cours, 91 à faire, pondération de synthèse 75,5754 %. Les sous-totaux par bloc ne sont pas recalculés ici.
- **Blocage humain :** aucun accès humain requis pour poursuivre le code. En revanche, la cause des échecs de workflows ne peut être déterminée sans journaux GitHub exploitables ; garder les tests en attente de validation.
- **Prochaine action :** isoler la cause des workflows en exécutant localement la suite ciblée ou en rétablissant des journaux de jobs, puis poursuivre la revue des réservations de main-d'œuvre et des affectations mensuelles.


## V271 — relance ciblée et vérification de la capacité de travail · 24 décembre 2026 (24/12/2026 07:46:25, Europe/Paris)

- **Revue moteur :** le plafond appliqué par `assignPerson` correspond aux paramètres de capacité mensuelle : même plafond de 60 %, mêmes réservations de mission, même exclusion des identités en conflit et même condition de projet actif pour la recherche. Aucun écart de règle à corriger n'a été démontré sur ce point ; aucune règle économique ou coefficient n'a été touché.
- **Validation relancée :** nouvelle relance des jobs de régression du run `51527286078`. Le job relancé `159252348285` est accepté et encore en file d'attente au dernier contrôle ; aucun résultat de test n'est encore disponible. Les précédents jobs se terminaient sans étape ni journal exploitable. Ne pas annoncer PASS avant exécution réelle.
- **Publication :** Render confirme le tableau de bord V270 `LIVE`, commit `beaae83766bfa162128ecb676bd77e078f0a555e` (déploiement `dep-dcmbrtchlgvc738chhg0`).
- **Progression :** +0 point certifié ; aucune tâche du classeur clôturée. Les corrections V267–V269 restent en attente de preuve d'exécution des tests. Aucun pourcentage de bloc extrapolé.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 fermé.

**Prochaine action :** contrôler le résultat de la relance, récupérer les journaux dès que le job démarre, puis corriger uniquement une anomalie reproduite par les tests.

## V272 — priorité mensuelle prise en compte lors d'une affectation manuelle · 24 décembre 2026 (24/12/2026 07:58:57, Europe/Paris)

- **Anomalie supplémentaire identifiée :** le contrôle manuel considérait qu'un habitant déjà affecté était automatiquement compté parmi les travailleurs actifs. Or la résolution mensuelle trie les candidats selon fatigue, facteur de travail et compétence, puis ne retient que les premiers dans la capacité disponible. Un habitant déjà affecté mais situé au-delà de cette limite pouvait donc recevoir un nouveau métier dans l'interface, puis être écarté au mois suivant.
- **Correction moteur :** l'affectation simule maintenant la sélection mensuelle avec le métier demandé et les mêmes critères de tri avant d'accepter. Une personne non retenue dans la capacité réelle reçoit `workforce_capacity`. Aucun seuil, coefficient ou règle économique n'est changé.
- **Test ajouté :** scénario à cinq habitants, dont un en mission, où deux postes sont déjà pris et le troisième candidat est moins prioritaire ; le changement manuel doit être refusé sans mutation du métier ni du mois d'affectation.
- **Commits :** moteur `06321ad947309da7c970176071fb9b4298d0ebee` ; test final `8f08f909fe4c7f45156eb8d37e27ecc334619a23` (le test a été ajusté pour inclure une réservation de mission et ramener la capacité disponible à deux).
- **Exécution :** workflow déclenché par le commit de test ; statut à vérifier. Aucun PASS revendiqué avant résultat effectif.
- **Progression :** +0 point certifié ; aucune tâche du classeur clôturée. Les corrections restent non certifiées tant que les tests n'ont pas réellement été exécutés.
- **Render :** tableau de bord V271 précédemment confirmé LIVE ; publication de V272 à vérifier après mise à jour documentaire.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 fermé.

**Prochaine action :** contrôler l'exécution du test ciblé et des régressions, puis vérifier que le déploiement V272 est LIVE.

## V273 — diagnostic des régressions V272 · 24 décembre 2026, 07 h 59 (Europe/Paris)

- **Contrôle CI :** les workflows déclenchés par le test V272 (`8f08f909fe4c7f45156eb8d37e27ecc334619a23`) sont terminés en échec : régressions affectations/repos (run `51531471210`) et recherche active (run `51531471509`). La relance précédente du workflow identité mensuelle (`51527286078`) est également en échec.
- **Diagnostic des preuves :** GitHub renvoie les jobs en `failure`, mais les étapes sont vides (`steps: []`) et les journaux renvoient `NOT_FOUND` / BlobNotFound. Impossible d'identifier honnêtement une assertion fautive ni de revendiquer un test PASS. Une tentative de clonage externe n'est pas disponible dans cet environnement (résolution DNS GitHub impossible).
- **Code :** aucune correction supplémentaire appliquée à l'aveugle. Le correctif V272 reste dans la branche et dans le déploiement Render du commit de test `8f08f909fe4c7f45156eb8d37e27ecc334619a23`, confirmé LIVE (`dep-dcmc5837ep3c73efp5gg`).
- **Suivi :** +0 point ; aucune tâche du classeur clôturée. Les valeurs par bloc ne sont pas certifiées. Le journal est à V273 ; le HTML est à V272 au début de ce cycle. Le classeur `maj69_2` n'a pas été modifié.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 fermé. Aucun seuil, coefficient ou règle économique modifié.

**Prochaine action :** rétablir des journaux CI exploitables ou une exécution locale de la suite, isoler la première erreur réelle, puis corriger et relancer avant toute nouvelle validation.

## V274 — réconciliation du classeur de référence · 24 décembre 2026, 08 h 02 (Europe/Paris)

- **Classeur Library retrouvé :** `Suivi_avancement_Projet_Schtroumpfs_maj69_2.xlsx` (créé le 16/12/2026). Son onglet Tableau de bord annonce 438 tâches, 340 terminées, 18 en cours et 80 à faire (79,68 % pondéré).
- **Contradiction interne :** une autre synthèse indexée pour ce même classeur annonce 391 tâches, 291 terminées, 9 en cours et 91 à faire (75,5754 %). L'onglet Tableau de bord comporte aussi une ligne « Limite actuelle » avec une troisième valeur. Les totaux ne sont donc pas réconciliés ; les sous-totaux détaillés par phase n'ont pas été recalculés dans ce cycle.
- **Décision de suivi :** aucun des taux concurrents n'est repris comme progression officielle ; delta +0, aucune tâche du classeur n'est clôturée. Le classeur n'est pas modifié. Les valeurs par bloc restent non certifiées.
- **CI / code :** état V273 inchangé : workflows V272 en échec, étapes et journaux inaccessibles. Le correctif manuel de priorité V272 n'est pas déclaré validé par les tests.
- **Publication :** journal V273 confirmé LIVE sur Render ; HTML V273 en construction lors du dernier relevé ; note V273 créée. Le présent relevé documente la contradiction de source.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 fermé. Aucun seuil ni coefficient modifié.

**Prochaine action :** recalculer les statuts depuis toutes les lignes de l'onglet « Avancement détaillé », puis synchroniser une seule synthèse cohérente sans modifier les statuts non prouvés.

## V275 — correction de la base de calcul du suivi · 24 décembre 2026 · 08 h 38 (Europe/Paris)

- **Source contrôlée :** lecture directe du classeur Library `Suivi_avancement_Projet_Schtroumpfs_maj69_2.xlsx`, onglet `Avancement détaillé`. Les lignes 2 à 441 contiennent **440 tâches** : **342 terminées, 18 en cours et 80 à faire**. La somme des statuts correspond aux 440 tâches.
- **Écart identifié :** le tableau de bord du même classeur affiche 438 tâches et 340 terminées : il omet les deux dernières lignes de tâches (lignes 440 et 441 dans l’onglet détaillé). La synthèse `Suivi avancement v48` à 391 tâches est une photographie historique plus ancienne, non la base courante.
- **Recalcul global :** pondération conservée (terminé 100 %, en cours 50 %, autres statuts 0 %) : (342 + 18 × 0,5) / 440 = **79,77 %**. Le 79,68 % du tableau de bord est donc périmé. Ce taux est global projet, pas le taux certifié du Bloc 1.
- **Périmètre Bloc 1 :** les intitulés de phases et catégories sont hétérogènes et certaines phases sont répétées sous des noms différents. Aucun taux Bloc 1 n’est publié avant normalisation fiable des catégories ; aucune tâche n’est clôturée sur la seule base de ce recalcul.
- **Code / tests :** aucun changement moteur dans ce cycle. Les deux workflows V272 sont toujours en échec, avec étapes et journaux indisponibles ; aucun PASS ne peut être déclaré.
- **Publication :** le déploiement du journal et du tableau de bord sera contrôlé après ces commits. Classeur source non modifié ; aucune donnée historique écrasée.
- **Progression :** delta **+0 point** ; aucune tâche ajoutée au dénominateur ni clôturée. Aucun seuil, coefficient ou règle économique modifié.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 fermé.

**Prochaine action :** normaliser les catégories historiques de l’onglet détaillé pour isoler sans ambiguïté les tâches du Bloc 1, puis reprendre les corrections moteur avec une validation exécutable.


## V276 — première ventilation conservatrice du périmètre Personnages / Économie · 24 décembre 2026 · 08 h 44 (Europe/Paris)

- **Méthode :** reprise des lignes réelles de l’onglet `Avancement détaillé` du classeur maj69_2. Pas de reclassement automatique par mots-clés et aucune modification du classeur.
- **Noyau de phases explicitement nommées :** `05 — Personnages` (11 tâches : 9 terminées, 1 en cours, 1 à faire) ; `05 — Économie et ressources` (25 : 20, 0, 5) ; `06 — Économie et ressources` (13 : 12, 0, 1) ; `08 — Travail et gestion` (10 : 9, 1, 0) ; `08 — Économie et bâtiments` (30 : 21, 0, 9).
- **Sous-total strict de ces cinq phases :** 89 tâches, 71 terminées, 2 en cours, 16 à faire ; pondération indicative = **80,90 %**. Ce sous-total est un périmètre de travail traçable, pas encore un avancement officiel Bloc 1 : des tâches transverses sont dans d’autres phases et ne sont pas incluses.
- **Dépendances à garder séparées :** `04 — Population et habitat` (8/8 terminées), `04 — Population et habitants` (3 terminées, 3 à faire) et `07 — Bâtiments et développement` (10 terminées, 1 à faire), soit 25 tâches de dépendance (21 terminées, 4 à faire). Elles ne sont pas ajoutées au sous-total strict pour éviter de gonfler le Bloc 1.
- **Reste explicite du noyau :** fatigue/rotation à calibrer ; coûts animaux dans les missions ; personnel d’exploitation des bâtiments ; liens entre compétences et stocks/recettes ; intégration des coûts d’entretien et des effets des services dans la boucle ; personnages canoniques encore à vérifier.
- **Tests :** les deux workflows V272 ont été relancés. Les nouvelles tentatives échouent à nouveau immédiatement, sans étapes de job ni journaux récupérables (nouveaux jobs 159281721217 et 159281764350). Aucun test PASS revendiqué ; impossible de distinguer une panne d’exécution des runners d’un défaut avant démarrage à partir des informations exposées.
- **Progression :** delta **+0 point** ; aucune tâche clôturée. Les 80,90 % sont une mesure descriptive de ces cinq phases, pas une hausse de progression officielle.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 fermé. Aucun paramètre ni coefficient modifié.

**Prochaine action :** poursuivre l’audit des tâches transverses Personnages/Économie dans les phases 12, 15 et les catégories non numérotées, puis corriger le premier écart moteur démontré avec un test exécutable.


## V277 — rattachement des tâches transverses au Bloc 1 · 24/12/2026 08:51:17 (Europe/Paris)

- **Référentiel ajouté :** `SUIVI/REFERENTIEL_PERIMETRE_BLOC1.md`, commit moteur documentaire `d46b822ba7a23665ccd5ad65fa7eef48e0f6802c`. Classement explicite des lignes 93–99 de la phase 15 et des lignes 80–81 de la phase 12, avec exclusion des tâches d'autres blocs et prévention du double comptage.
- **Correction factuelle importante :** la phase 12 du classeur maj69_2 contient 5 tâches (3 terminées, 2 à faire), pas 56. La phase 15 contient 44 tâches (38 terminées, 6 en cours). Les lignes de développement directement transverses au Bloc 1 sont 93 (moteur mensuel), 95 (villages/bâtiments/affectations) et 96 (personnages/animaux/expéditions). Elles restent hors du sous-total métier de 89 tant qu'aucune règle de pondération commune n'est validée.
- **Périmètre :** les lignes 80–81 de simulation globale/équilibrage restent suivies comme validation transversale ; les lignes 94, 97 et 99 ne sont pas ajoutées au noyau Personnages/Économie.
- **Progression :** **+0 point**, aucune tâche clôturée et aucun statut du classeur modifié. Le 80,90 % V276 reste un score descriptif du noyau strict, pas un taux officiel complet du Bloc 1.
- **Règles :** Bloc 1 uniquement ; Bloc 2 fermé ; aucun coefficient gelé modifié.

**Prochaine action :** audit du coût alimentaire des animaux pendant les missions et de l'imputation des coûts d'exploitation des bâtiments dans la boucle mensuelle ; correction seulement si un écart est prouvé et couvert par un test.


## V278–V280 — cycle animal, entretien des bâtiments et compétences productives · 24/12/2026

- **Cycle animal :** relecture du chemin `nextMonth()` dans `index.html`. Le village joueur et chaque faction IA exécutent leur économie mensuelle puis une seule passe `careAnimals`; les soins ont lieu avant l'avancement des missions. Ajout de `monthly_animal_care_wiring.test.js` pour figer cet ordre et prévenir les doubles débits.
- **Qualité de test animal :** correction d'une assertion du journal IA dont les échappements regex étaient erronés.
- **Entretien des bâtiments :** audit de `maintenance(actor)` et `monthly()`. Ajout de `monthly_building_economy_contract.test.js` pour les coefficients bois/fibres, leur déduction mensuelle unique et les effets des cinq services (cuisine, entrepôt, atelier, infirmerie, garde).
- **Compétences et production :** audit de `personWorkFactor` et de la boucle mensuelle. Ajout de `person_skill_production_contract.test.js` pour relier explicitement agriculture, observation, construction et soin aux stocks et connaissances réellement produits.
- **Workflows :** les contrats animal sont inclus dans `.github/workflows/animal-mission-provisions.yml`; les contrats bâtiments et compétences sont inclus dans `.github/workflows/bloc1-regressions.yml`.
- **Validation :** les exécutions Actions #14 et les exécutions récentes du workflow global terminent en échec avant la première étape, sans étapes de job ni journaux téléchargeables. Les tests ajoutés ne sont donc pas déclarés PASS. Pas de validation locale disponible depuis cet environnement (accès réseau GitHub bloqué).
- **Publication :** aucun déploiement Render LIVE vérifié.
- **Progression :** delta officiel **+0 point**, aucune tâche du classeur clôturée ; les ajouts sont du code de test et du câblage CI, pas une clôture fonctionnelle certifiée.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 fermé ; aucun coefficient ni règle économique gelée modifié.

**Prochaine action :** obtenir une exécution réelle des tests, puis poursuivre l'audit des coûts et des dépendances économiques sans modifier les règles gelées sans validation.


## Diagnostic d'exécution GitHub Actions — 24/12/2026

- Dépôt privé confirmé par les métadonnées GitHub.
- Création du workflow minimal `.github/workflows/bloc1-diagnostic.yml` (marqueur runner, Node 22, npm, trois contrats ciblés).
- Run diagnostic `51578863604` / job `159415615701` : échec avant la première étape ; aucune étape ni URL de logs ; téléchargement des logs en 404.
- Le même échec sur un workflow minimal indépendant confirme un problème de démarrage du runner GitHub, pas un échec démontré des tests métier.
- Cause précise non visible : limite/quota de minutes ou dépenses du dépôt privé, restriction de facturation ou incident runner restent à départager par l'annotation du check-run. Aucune hypothèse n'est présentée comme certaine.
- Aucun changement de visibilité, activation payante, ajout de carte ou dépense effectué. Progression officielle +0 ; aucun test métier déclaré PASS.


## V284 — libération animale et identité ambiguë · 24/12/2026

- **Défaut moteur :** `releaseAnimalFromMission()` sélectionnait la première fiche avec `find()`. Un identifiant animal dupliqué pouvait donc libérer la mauvaise fiche, retirer un lien de mission et modifier fatigue/disponibilité malgré l'ambiguïté.
- **Correctif :** la libération est désormais refusée sans mutation si l'identifiant ne correspond pas à exactement une fiche, ou si cette fiche est marquée `identityConflict`. Le parcours normal d'un animal unique reste inchangé.
- **Contrat :** `animal_mission_release_duplicate_identity_contract.test.js` couvre le refus sans mutation des doublons et la libération normale d'un animal unique.
- **CI :** test inclus dans `.github/workflows/bloc1-regressions.yml`. Réparation également d'un séparateur littéral `\\n` qui fusionnait deux chemins dans le filtre `paths`.
- **Commits :** moteur `46808a36`, test `abf6f8d2`, workflow `96f71e66`, correction séparateur `904487ef`, livraison `381b10e0`.
- **Validation :** code, test et workflow relus sur la branche après écriture. Aucun PASS annoncé : le runner GitHub Actions reste à vérifier.
- **Progression :** delta officiel **+0 point**, aucune tâche du classeur clôturée ; Bloc 2 fermé et paramètres gelés inchangés.

**Prochaine action :** poursuivre l'audit des transitions de réservation/libération des animaux et vérifier le démarrage du workflow sans activer de facturation.


## V285 — priorité effective de la recherche IA · 24/12/2026

- **Défaut :** le calcul `researchReady` libérait bien un poste de cueilleur lorsque les réserves étaient suffisantes, mais l'affectation du chercheur arrivait après les postes secondaires. Sous plafond de 60 %, la recherche pouvait donc être évincée alors que toutes les conditions de lancement étaient remplies.
- **Correctif :** le poste de recherche est maintenant affecté après production/construction essentielles et avant garde, intendance, atelier et cuisine. La priorité des soins urgents est conservée.
- **Test :** `ai_research_workforce_priority.test.js` vérifie le poste de recherche, le soigneur, les deux bâtisseurs et le respect du plafond de 60 % dans un cas où les postes secondaires entrent en concurrence.
- **CI :** test inclus dans le workflow Bloc 1. Aucun résultat PASS n'est revendiqué ; aucun run correspondant n'était encore visible au contrôle.
- **Commits :** moteur `7a41bdef`, test `e3b51794`, workflow `81ba773b`, livraison `935d0351`.
- **Progression :** delta officiel **+0 point**, aucune tâche du classeur clôturée ; Bloc 2 fermé et paramètres gelés inchangés.

**Suite :** contrôler l'exécution CI, puis poursuivre l'audit de l'allocation de la main-d'œuvre et des services dans les trois factions.


## V288 — identité animale obligatoire pour les missions · 25/12/2026 07:37 (Europe/Paris)

- **Correctif moteur :** réservation d'un animal refusée avec `invalid_identity` si l'identifiant est absent ou vide ; libération refusée si l'identifiant fourni est absent/vide. Aucun objet ni lien de mission n'est modifié dans ces cas. Les identifiants numériques et l'ancien champ `animalId` restent supportés.
- **Tests ajoutés :** couverture des identifiants absents/vides sur réservation et libération, avec comparaison de l'état avant/après.
- **Commits :** moteur `19760ae21981dbc9e89cfbbef5d532af874fb139` ; test `9d914b22341783e292ac659a89be81bd08864015`.
- **CI :** workflows `51740998201` (régressions globales) et `51740998180` (identité animale) terminés en échec avec jobs sans étapes/logs exploitables. Aucun PASS revendiqué ; aucune assertion déclarée fautive.
- **Render :** contrôle post-publication en attente. Aucun LIVE annoncé avant vérification du commit déployé.
- **Progression officielle :** delta **+0 point** ; aucune tâche du classeur clôturée. Les tâches du classeur et leurs statuts restent inchangés ; aucun taux par bloc extrapolé.
- **Règles :** aucun coefficient ni règle économique modifié. Bloc 1 uniquement ; Bloc 2 fermé.

**Prochaine action :** poursuivre les contrats de cohérence des réservations et des retours de mission après sauvegarde/rechargement, puis valider les tests sur un runner réellement opérationnel.


## V289 — identité animale stable exigée à la réservation · 25/12/2026 07:45 (Europe/Paris)

- Correctif moteur : une fiche candidate sans identifiant stable ne peut plus correspondre à une réservation, même si l'appelant transmet la chaîne littérale undefined. Le filtre ignore toute fiche dont id/animalId est nul ou vide.
- Test ajouté : tentative de réservation avec l'identifiant synthétique undefined ; l'animal anonyme et la mission restent strictement inchangés.
- Commits : moteur cfe0e957eed021d94deefe74e180594478a9bd37 ; test 8a32b966859eed02bd37197b04b21cbd41ae56cc.
- CI : runs 51741499843 et 51741499792 terminés en échec ; jobs sans étapes exposées (steps:null). Aucun test PASS revendiqué.
- Classeur de référence maj69_2 : 438 tâches, 340 terminées, 18 en cours, 80 à faire, 0 à valider, 0 bloquée ; avancement pondéré global 79,68036529680366 %. Aucun statut modifié ; delta officiel +0 point.
- Render : le commit de suivi V289 doit encore être confirmé LIVE. Aucun statut LIVE annoncé pour V289 à ce stade.
- Aucun coefficient ni règle économique modifié. Bloc 1 uniquement ; Bloc 2 fermé.

Prochaine action : poursuivre le contrat de retour de mission et de persistance après sauvegarde/rechargement, sans débloquer le Bloc 2.


## V290 — compatibilité du champ historique animalId au départ en mission · 25/12/2026 07:48 (Europe/Paris)

- **Défaut :** le lancement d'expédition joueur et IA ne transmettait que `companion.id`, alors que le moteur conserve la compatibilité avec les fiches historiques identifiées par `animalId`. Ces compagnons valides étaient donc refusés au lancement.
- **Correctif :** les deux chemins transmettent maintenant `companion.id ?? companion.animalId`.
- **Test :** ajout d'un contrat qui réserve normalement un animal possédant seulement `animalId`.
- **Commits :** moteur `8ac19ec1dfbade7c2c2a6e31ccb11889fe25b5bd` ; interface joueur `07c40d259427991b95709bcd6ed2c6827ec03b31` ; test `f0493397998b22c52f7b1215fa2722be0ebf2b62`.
- **Validation :** CI et Render de V290 en attente ; aucun PASS/LIVE revendiqué.
- **Classeur maj69_2 :** 438 tâches, 340 terminées, 18 en cours, 80 à faire ; avancement pondéré 79,68036529680366 %. Aucune tâche clôturée ; delta officiel **+0 point**.
- Bloc 1 exclusivement ; Bloc 2 fermé ; aucun coefficient ni règle économique modifié.

**Prochaine action :** valider la non-régression des identifiants historiques et le cycle complet départ/retour/sauvegarde des missions animales.


## Relevé horaire — 25 décembre 2026 · 07 h 49 (Europe/Paris)

- **État GitHub :** branche `develop/bloc1-v136`, HEAD au contrôle `790f6b05950a7a3ead7f79b8e483eedc01289146` (publication du tableau de bord V290). Le chantier fonctionnel le plus récent est V290 : compatibilité des compagnons historiques `animalId` dans les parcours d'expédition joueur et IA.
- **Progression de référence :** classeur `Suivi_avancement_Projet_Schtroumpfs_maj69_2.xlsx` : 438 tâches, 340 terminées, 18 en cours, 80 à faire, 0 à valider, 0 bloquée. Pondération 100 % / 50 % / 80 % / 25 % / 0 % : **79,6803652968 %** (affichage 79,68 %). **Delta horaire certifié : +0,00 point** ; aucune tâche clôturée sur preuve nouvelle. Histogramme : vert #00D65A 77,63 % ; bleu #008CFF 4,11 % ; jaune #FFE600 18,26 %. Orange #FF7900 et rose #FF35A8 réservés aux difficultés/critiques non quantifiées dans l'extrait vérifié. Aucun pointillé de delta (delta nul).
- **Progression par bloc :** non calculable avec une ventilation de tâches par bloc relue et prouvée ; aucun taux inventé.
- **Tâches :** 340 terminées ; 18 en cours ; 80 à faire. Aucune tâche « à valider » ni bloquée selon le relevé de référence. Les tests ajoutés/correctifs V284–V290 ne sont pas assimilés à des tâches clôturées.
- **Chantier réellement actif :** reprise du contrat de cycle de vie des missions animales après V290 ; revue du runner CI et des chemins d'identité historique. Aucun changement de coefficient ou de règle validée.
- **Commits fonctionnels récents :** moteur V290 `8ac19ec1dfbade7c2c2a6e31ccb11889fe25b5bd` ; interface joueur `07c40d259427991b95709bcd6ed2c6827ec03b31` ; test `f0493397998b22c52f7b1215fa2722be0ebf2b62`. HEAD courant `790f6b05950a7a3ead7f79b8e483eedc01289146`.
- **Tests/CI :** run `51741775313` du workflow « Bloc 1 — identité animale ciblée » : échec. Job `159954117614`, `runner_id=0`, `runner_name=""`, `steps=[]` ; aucun test Node n'a commencé, donc aucun PASS/FAIL fonctionnel n'est attribué au moteur. Une relance du job a été acceptée ; résultat de cette relance non encore confirmé. Aucun test navigateur/iPhone revendiqué.
- **Render :** service statique `srv-dcjq2ajncjis73aqmq70`, branche `develop/bloc1-v136`, auto-deploy sur commit. Déploiement `dep-dcn11m0ikf0c73f9olpg`, commit `790f6b05950a7a3ead7f79b8e483eedc01289146`, statut **LIVE**. L'outil de consultation HTTPS n'a pas pu relire la page ; LIVE confirme le déploiement du commit, pas le rendu navigateur du contenu.
- **Tableau de bord :** https://jeu-schtroumpfs.onrender.com/SUIVI/ · relevé détaillé : https://github.com/arnorafter/jeu-schtroumpfs/blob/develop/bloc1-v136/SUIVI/AVANCEMENT_HORAIRE.md
- **Prochaine action :** confirmer l'état de la relance CI ; rétablir un runner effectif ou diagnostiquer l'indisponibilité GitHub Actions, puis exécuter les contrats V289–V290 et le cycle complet départ/retour/sauvegarde avant toute clôture de tâche. Bloc 1 uniquement ; Bloc 2 fermé.


## Relevé horaire — 25 décembre 2026 · 08 h 00 (Europe/Paris)

- **État GitHub :** chantier V291, tests du cycle de vie des compagnons historiques `animalId`. Commit de test `8ce6e51b572e9e8bd74a6765cdd72bca7c4d7696`; livraison documentaire `fbf1d4721bb1b53cd77faa36e6ee0b3fc5294d59`.
- **Référence classeur :** `Suivi_avancement_Projet_Schtroumpfs_maj69_2.xlsx`, dernier classeur identifié dans la bibliothèque : 438 tâches, 340 terminées, 18 en cours, 80 à faire, 0 à valider, 0 bloquée ; pondération 100/50/80/25/0 : **79,6803652968 %**. Delta certifié **+0,00 point** ; aucune tâche clôturée. Les phases du classeur ne donnent pas de correspondance explicite exploitable avec les blocs de livraison : taux par bloc non calculés.
- **Histogramme :** vert #00D65A = 340/438 tâches terminées (77,63 % du nombre de tâches) ; bleu #008CFF = 18/438 en cours (4,11 %) ; jaune #FFE600 = 80/438 à faire (18,26 %). Orange #FF7900 et rose #FF35A8 non quantifiés dans la source ; aucun pointillé de delta.
- **Travail réellement engagé :** deux tests ajoutés : réservation puis libération d'un animal identifié uniquement par `animalId`, et refus de libération si l'identité est dupliquée sans altérer les réservations. Aucun changement moteur, seuil ou coefficient.
- **CI :** aucun workflow push associé au commit V291 au moment du relevé. Le run précédent #51741775313 a échoué avant démarrage d'étapes (runner_id 0, steps null) ; relance acceptée, résultat en attente. Aucun PASS revendiqué.
- **Render :** déploiement du nouveau commit de test et des documents à contrôler après publication. Aucun LIVE annoncé avant confirmation du SHA exact.
- **Liens :** [tableau de bord](https://jeu-schtroumpfs.onrender.com/SUIVI/) · [historique](https://github.com/arnorafter/jeu-schtroumpfs/blob/develop/bloc1-v136/SUIVI/AVANCEMENT_HORAIRE.md) · [livraison V291](../LIVRAISON_BLOC1_V291_2026-12-25_0800.md).
- **Prochaine action :** obtenir un runner CI opérationnel et valider les tests V291, puis étendre le cycle sauvegarde/rechargement/retour. Bloc 1 uniquement ; Bloc 2 fermé.


## Relevé horaire — 25 décembre 2026 · 08 h 20 (Europe/Paris)

- **Chantier utile livré :** renforcement du contrat d'identité historique des animaux : remplacement d'un doublon de test strictement identique par un test de retour de mission pour une fiche legacy portant `animalId` sans `id`. Le test vérifie la libération de la réservation, la remise à disposition selon les seuils existants, le nettoyage du lien mission et la fatigue de retour déjà définie (+12). Aucun coefficient ni règle métier modifié. Commit : `018e3b9852a13be81881f6e101fb788d41cd3be9`.
- **Diagnostic CI établi :** un workflow de diagnostic neuf a été ajouté, commit `412cd379b8fc20cae2b4869bb6a826dd1f0c994b`, avec un runner GitHub-hosted `ubuntu-24.04`. Il échoue lui aussi en 1 seconde, sans aucune étape, avec `runner_id=0`, `runner_name=""`, `steps=[]`. Les anciens workflows `ubuntu-latest` présentent le même signal. Il ne s'agit donc pas d'une régression du code ni d'une incompatibilité Node/test : GitHub ne provisionne aucun runner. Les logs sont absents côté GitHub (réponse BlobNotFound). Changer la version Ubuntu ne résout pas le problème.
- **Action humaine nécessaire pour rétablir CI :** dans GitHub, vérifier les paramètres Actions du dépôt et l'accès aux GitHub-hosted runners, puis les limites de facturation/usage Actions du compte ou de l'organisation (quota épuisé, budget/spending limit à zéro ou moyen de paiement requis). Ne pas activer de dépense sans autorisation ; la vérification des droits/quota doit précéder toute modification payante.
- **Progression de référence :** classeur `Suivi_avancement_Projet_Schtroumpfs_maj69_2.xlsx` : 438 tâches, 340 terminées, 18 en cours, 80 à faire, 0 à valider, 0 bloquée. Pondération inchangée : **79,6803652968 %** (affichage 79,68 %). **Delta : +0,00 point** ; le test ajouté n'est pas une tâche métier clôturée. Histogramme : vert #00D65A 77,63 % ; bleu #008CFF 4,11 % ; jaune #FFE600 18,26 %. Aucun pointillé de delta. Progression par bloc non calculable avec preuve de ventilation du classeur.
- **Tests :** test de contrat ajouté dans `animal_mission_duplicate_identity_contract.test.js`, mais non exécuté dans le runner GitHub ; aucun PASS revendiqué. Clone local impossible depuis l'environnement de travail (résolution DNS GitHub indisponible). Aucun test navigateur/iPhone revendiqué.
- **Render :** les commits de suivi et le probe CI déclenchent l'auto-déploiement du site ; état du dernier déploiement à confirmer séparément. Le statut LIVE antérieur ne prouve pas le commit documentaire le plus récent.
- **Tableau de bord :** https://jeu-schtroumpfs.onrender.com/SUIVI/ · journal détaillé : https://github.com/arnorafter/jeu-schtroumpfs/blob/develop/bloc1-v136/SUIVI/AVANCEMENT_HORAIRE.md
- **Prochaine action :** après rétablissement des runners, relancer les contrats d'identité et de cycle de mission ; en attendant, poursuivre l'audit du chemin de sauvegarde/réhydratation des identifiants historiques sans clôturer de tâche. Bloc 1 uniquement ; Bloc 2 fermé.


## V291 — relance CI et corrections de régressions · 26/12/2026 08:04 (Europe/Paris)

- Dépôt GitHub contrôlé : `arnorafter/jeu-schtroumpfs`, visibilité `public` déjà effective ; aucune modification de paramètre nécessaire.
- Corrections consolidées : identité animale stable et compatibilité `animalId`, lancement joueur/IA ; normalisation des identités résidents selon contexte, conservation du canonique si doublons cohérents, quarantaine des collisions ambiguës.
- Suite générale Bloc 1 : run 51919090507 — **231/231 PASS, 0 échec**.
- Identités animales : run 51919090457 — PASS.
- Cycle mission animale et lancement joueur : run 51919090539 — PASS.
- Recherche active et simulation longue : run 51919090442 — PASS.
- Régression identité mensuelle dernière révision : run 51919196754 — **70/70 PASS, 0 échec**.
- Render : HEAD `96198e69584ddebdd12e659451538903e30c9800` signalé LIVE par l'API Render, déploiement `dep-dcnn9kh42hec73cd4pcg`. Le navigateur de contrôle n'a pas permis de confirmer l'affichage visuel direct.
- Classeur maj69_2 : 438 tâches, 340 terminées, 18 en cours, 80 à faire ; avancement 79,68036529680366 %. Aucun statut de tâche clôturé ; delta officiel **+0 point**.
- Aucun coefficient économique validé modifié. Bloc 1 uniquement ; Bloc 2 fermé ; aucun frais ni activation de facturation.

**Suite :** contrôle fonctionnel navigateur sur le parcours joueur complet (nouvelle partie, affectations, expédition avec compagnon, retour, sauvegarde et rechargement), puis correction de tout défaut reproductible.

## V294 — suite complète verte et sécurisation du lancement des missions · 26/12/2026 08:19 (Europe/Paris)

- **Suite complète :** 76 fichiers de test Node.js, **286/286 PASS, 0 échec** sur le commit testé `97b558aade323ddc95c8504bee8da5697cfe4f63`. Run [51920783137](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51920783137), conclusion success.
- **Régressions ciblées :** affectations/repos 231/231 PASS ([51920783140](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51920783140)) ; cycle animal et lancement joueur 36/36 PASS ([51920783150](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51920783150)) ; recherche active/simulation longue 25/25 PASS ([51920783170](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51920783170)).
- **Correctifs moteur/UI :** API `suggestFoodReassignments` non mutative ; API `reserveMissionTeam` atomique contrôlant identités, disponibilité et plafond partagé de 60 % ; lancement joueur relié à ce contrôle ; explication claire des anciens métiers inconnus ; erreurs de sauvegarde/rechargement liées aux réservations différenciées ; cache service worker v64.
- **Workflow durable :** `.github/workflows/full-suite.yml` exécute tous les `*.test.js` avec Node 22 et conserve le journal complet en artefact. Aucun test retiré pour obtenir le vert.
- **GitHub :** dépôt vérifié public. Branche `develop/bloc1-v136`, HEAD `97b558aade323ddc95c8504bee8da5697cfe4f63`.
- **Render :** déploiement `dep-dcnngjq9lscs73c03q5g` confirmé LIVE sur le même commit.
- **Classeur maj69_2 :** 438 tâches — 340 terminées, 18 en cours, 80 à faire, 0 à valider, 0 bloquée ; pondération **79,68036529680366 %**. Aucune tâche métier clôturée ; delta officiel **+0,00 point**. Répartition visuelle : vert 77,63 %, bleu 4,11 %, jaune 18,26 %.
- **Limite :** tests automatisés validés ; pas de test manuel iPhone/Safari revendiqué.
- Bloc 1 uniquement ; Bloc 2 fermé ; aucun coefficient économique validé modifié ; aucune dépense ni activation de facturation.

**Prochaine action :** poursuivre les essais d'intégration de sauvegarde/rechargement et le parcours joueur complet, puis vérifier les trois factions et les simulations longues sur le même HEAD.
## V295 — sauvegarde, rechargement et retour de mission des trois factions · 26/12/2026 08:31 (Europe/Paris)

- **Suite complète : 288 tests PASS, 0 échec**, sur HEAD `8a45c9336cac351095dfcd24e6dadb6a34bc60cb`. GitHub Actions [#51922124012](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51922124012), conclusion success.
- **Parcours couvert :** expédition active sauvegardée/rechargée, réservations conservées, retour et libération de l'habitant et de l'animal, soins de l'animal, reprise de production du résident apte ; exécution pour bleu, noir et filles. Test additionnel de sauvegarde du monde partagé complet avec relations, projets communs, infrastructures, événements différés et second checkpoint.
- **Corrections de fixtures :** projet partagé de test complété selon le schéma validé par le moteur ; scénario de retour recentré sur un résident apte à reprendre un métier physique. Aucune règle du moteur n'a été contournée et aucun test retiré.
- **Render :** déploiement `dep-dcnnmhdckfvc73948qj0` confirmé LIVE sur le même HEAD.
- **Classeur maj69_2 :** dernier relevé vérifié inchangé — 438 tâches, 340 terminées, 18 en cours, 80 à faire, 0 à valider, 0 bloquée ; `79,68036529680366 %`. Delta officiel `+0,00 point` : aucun statut métier clôturé.
- Bloc 1 uniquement ; Bloc 2 fermé ; aucun coefficient économique validé modifié ; aucune dépense. Tests manuels iPhone/Safari non revendiqués.

**Suite du travail :** poursuivre les scénarios d'économie mensuelle et d'interactions inter-factions après rechargement, puis étendre les tests multi-cycles sans modifier les règles validées.
## V295 — intégration sauvegarde/retour de mission des trois factions · 26/12/2026 08:32 (Europe/Paris)

- **Test ajouté :** pour les bleus, les noirs et les filles, expédition active → save/load → retour → libération du résident et de l'animal → soins de l'animal → reprise de la production. Audit d'intégrité sans anomalie à chaque étape.
- **Fixture corrigée :** le test du monde partagé utilisait un projet de pont incomplet (participants, progression requise et statut absents). Le schéma de test a été aligné sur le contrat réel ; aucune règle moteur modifiée.
- **CI :** 78 fichiers, **288/288 PASS, 0 échec**, commit testé `8a45c9336cac351095dfcd24e6dadb6a34bc60cb`. [GitHub Actions #51922124012](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51922124012).
- **Simulation 50 ans / 12 graines :** 7 200 mois-village par faction ; 324 expéditions lancées et 324 retours pour chaque faction ; zéro mois de pénurie alimentaire ou de stocks alimentaires/bois/fibres à zéro ; 12 ateliers, 12 infirmeries et 12 tours de garde achevés dans les agrégats de chaque faction.
- **Soins :** 311 traitements bleus, 300 noirs, 305 filles ; production d'outils positive ; soins animaux exécutés.
- **Simulation 10 ans :** bleus 14/14 retours, noirs 27/27, filles 9/9 ; 10 checkpoints sauvegardés/rechargés par faction ; zéro mois de pénurie dans cette graine.
- **Économie/diplomatie 8 graines :** 2 880 mois-village, 2 460 contacts, 4 traités de coopération, 2 étapes de projets communs, zéro mois de pénurie. Missions encore actives en fin de fenêtre non comptées comme retours.
- **Diplomatie décennale :** trois paires de factions en contact ; 109 mois actifs, 9 visites, 30 échanges, 6 traités de non-agression.
- **Render :** déploiement `dep-dcnnmhdckfvc73948qj0` confirmé LIVE sur le même HEAD que les tests.
- **Progression :** classeur maj69_2, 438 tâches (340 terminées, 18 en cours, 80 à faire), 79,68036529680366 %. Aucun statut clôturé pendant ce cycle ; delta officiel +0 point.
- Aucun coefficient ou règle validée modifié ; Bloc 2 fermé ; aucun frais ; aucun test manuel iPhone/Safari revendiqué.

**Suite du Bloc 1 :** élargir les scénarios de sauvegarde/reprise aux événements différés, à la diplomatie et aux projets partagés en cours, puis traiter uniquement les défauts reproductibles.
## V296 — reprise réelle de l'économie, des événements et de la coopération après rechargement · 26/12/2026 08:35 (Europe/Paris)

- **Nouveau test :** `save_three_faction_resumed_worldplay.test.js` — monde bleu/noir/filles sauvegardé puis rechargé ; événement courant et file d'attente rejoués ; économie mensuelle exécutée dans les trois villages ; production alimentaire vérifiée ; coopération diplomatique active reprise et progression du projet commun noir/filles vérifiée ; second checkpoint ; audit final de la main-d'œuvre sans anomalie.
- **CI complète :** 79 fichiers `*.test.js`, **289/289 PASS, 0 échec**, Node.js 22. [Run #51922541697](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51922541697). Commit testé `012b74c79a0064e0b33c76bbd3ff963cbef45635`.
- **Render :** déploiement `dep-dcnnobmq1p3s73c5kn70` LIVE sur le commit testé.
- **Classeur maj69_2 :** dernier relevé vérifié 438 tâches — 340 terminées, 18 en cours, 80 à faire ; `79,68036529680366 %`. Aucun statut métier clôturé ; delta officiel +0 point.
- Aucun coefficient ou paramètre économique validé modifié. Bloc 1 uniquement ; Bloc 2 fermé ; aucun frais ; test manuel iPhone/Safari non revendiqué.

**Suite :** étendre le scénario à la reprise de plusieurs mois et au cycle de vie des événements différés, tout en vérifiant que les projets partagés actifs ne progressent qu'une fois par échéance.
## V297 — cycle multi-mois et échéances de coopération sans double progression · 26/12/2026 08:37 (Europe/Paris)

- **Test étendu :** `save_three_faction_resumed_worldplay.test.js` vérifie la coopération active après rechargement, une contribution au trimestre, l'absence de double contribution lors d'un second appel du même mois, la sauvegarde/reprise intermédiaire, l'économie mensuelle des trois villages, la contribution du trimestre suivant, l'achèvement du projet, la création d'un seul pont et la sauvegarde/reprise finale.
- **CI complète :** 79 fichiers `.test.js`, **290/290 PASS, 0 échec**, Node.js 22. [Run #51922773127](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51922773127), conclusion success. Commit testé `a5ea724a593dd83bbee8c2f5040e485d064ea800`.
- **Render :** déploiement `dep-dcnnpbom7kps738gi9vg` LIVE sur le commit testé.
- **Classeur maj69_2 :** 438 tâches — 340 terminées, 18 en cours, 80 à faire ; `79,68036529680366 %`. Aucun statut métier clôturé ; delta officiel +0 point.
- Aucun coefficient ou paramètre économique validé modifié. Bloc 1 uniquement ; Bloc 2 fermé ; aucun frais ; test manuel iPhone/Safari non revendiqué.

**Suite :** poursuivre l'intégration événements différés sur plusieurs mois et contrôler les scénarios d'économie/stock et de sauvegarde autour des retours de mission.

## V308–V309 — économie saisonnière des trois factions · 26 décembre 2026, 10h20 (Europe/Paris)

- **V308 — contrôle validé :** les rendements des quatre saisons (printemps, été, automne, hiver), la spécialité printanière des filles, la spécialité bois des noirs et les plafonds de stocks sont couverts sur 12 mois pour les trois factions.
- **CI V308 :** suite complète **301/301 PASS, 0 échec** ([run 51930194112](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51930194112)) ; régressions ciblées **242/242 PASS, 0 échec** ([run 51930194165](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51930194165)).
- **V309 — test ajouté :** contrôle du même calcul saisonnier avec les habitants réellement affectés aux métiers (2 jardiniers, 3 cueilleurs, 1 bâtisseur) sur les 12 mois et les trois factions ; vérification des effectifs actifs, des rendements, des bonus de faction et des limites de stocks.
- **Commit V309 :** [6c23d58](https://github.com/arnorafter/jeu-schtroumpfs/commit/6c23d58e02a8c6385611c76df41ede70cace91dd). Rapport : [LIVRAISON_BLOC1_V309_2026-12-26.md](../LIVRAISON_BLOC1_V309_2026-12-26.md).
- **CI V309 :** suite complète [run 51933659480](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51933659480) et régressions [run 51933659493](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51933659493) encore en cours lors du relevé. Aucun PASS V309 revendiqué avant la fin des deux runs.
- **Render :** déploiement `dep-dcnp8ulckfvc7395rlm0` confirmé LIVE sur le commit V309.
- **Progression métier :** registre maj69_2 : 438 tâches, 340 terminées, 18 en cours, 80 à faire ; 79,68036529680366 %. Aucun statut métier clôturé ; delta officiel +0,00 point.
- **Aucune règle ni coefficient validé modifié.** Bloc 1 uniquement ; Bloc 2 fermé ; aucun frais ; aucun test manuel iPhone/Safari revendiqué.
- **Continuité :** le tableau de bord sur `main` est toujours ancien (V152) et les deux fichiers de continuité demandés n'ont pas été retrouvés à leurs chemins sur `main`. Le journal de cette branche s'arrêtait à V297 ; les relevés V308/V309 sont ajoutés en fin de fichier sans supprimer l'historique.


### Rectificatif V309 — 26 décembre 2026, 10h20

- La première exécution V309 a échoué car le test appelait `allocateAI()`, qui modifiait les affectations avant le calcul. Ce défaut était dans le scénario de test, pas dans le moteur.
- Test corrigé pour appeler `monthly()` avec les affectations préparées inchangées : commit [ad30ed5](https://github.com/arnorafter/jeu-schtroumpfs/commit/ad30ed546a75791260db5fdd8faceda3fadb2c9a).
- Nouvelle suite complète [51933775858](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51933775858) et régressions [51933775863](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51933775863) : exécutions relancées, résultats non encore disponibles. Les échecs de la première tentative restent documentés ; aucun PASS V309 n'est revendiqué.


### Validation finale V309 — 26 décembre 2026, 10h21

- **Test saisonnier avec habitants affectés : PASS** — 12 mois × 3 factions ; effectifs actifs, rendements, bonus printanier des filles, cueillette hivernale et plafonds de stocks vérifiés.
- **Suite complète : 302/302 PASS, 0 échec**, Node.js 22 — [run 51933775858](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51933775858). Le nouveau test apparaît en test 284.
- **Régressions ciblées : 243/243 PASS, 0 échec** — [run 51933775863](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51933775863).
- **Commit du test corrigé :** [ad30ed5](https://github.com/arnorafter/jeu-schtroumpfs/commit/ad30ed546a75791260db5fdd8faceda3fadb2c9a). **Rapport final :** [V309](../LIVRAISON_BLOC1_V309_2026-12-26.md).
- **Render :** déploiement documentaire dep-dcnp9mb8570s738v3nv0 confirmé LIVE sur 68fd6d5ebc3c81486cbfb7b9af0380840de6acfa. Le commit de test V309 est intégré à cette version publiée.
- **Progression métier :** dernier relevé du registre maj69_2 : 438 tâches, 340 terminées, 18 en cours, 80 à faire ; 79,68036529680366 %. Aucun statut métier clôturé ; delta +0,00 point.
- Aucun paramètre ni coefficient validé modifié ; Bloc 1 uniquement ; Bloc 2 fermé ; aucun frais ; aucun test manuel iPhone/Safari revendiqué.


## V309 validée / V310 en validation — 26 décembre 2026, 10h26 (Europe/Paris)

- **V309 — clôture technique confirmée :** test saisonnier avec habitants réellement affectés, 12 mois et trois factions. Suite complète **302/302 PASS, 0 échec** ([run 51933775858](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51933775858)) ; régressions ciblées **243/243 PASS, 0 échec** ([run 51933775863](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51933775863)).
- **V310 — nouveau test :** progression de recherche avec deux habitants affectés à un projet réellement sélectionné ; progression égale au travail effectif ; absence de projet actif = aucun chercheur compté et aucune progression ajoutée.
- **Commit test V310 :** [1b8ec46](https://github.com/arnorafter/jeu-schtroumpfs/commit/1b8ec466f0b1536e729d252eea67e52ce8e95d98). Rapport : [LIVRAISON_BLOC1_V310_2026-12-26.md](../LIVRAISON_BLOC1_V310_2026-12-26.md).
- **CI V310 :** régressions ciblées [run 51934437281](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51934437281) terminées avec succès ; suite complète [run 51934437342](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51934437342) encore en cours lors de ce relevé. Aucun résultat global PASS n'est revendiqué avant la fin.
- **Progression métier :** dernier relevé maj69_2 : 438 tâches, 340 terminées, 18 en cours, 80 à faire ; 79,68036529680366 %. Aucun statut métier clôturé ; delta +0,00 point.
- Aucun changement de moteur, coefficient ou règle validée. Bloc 1 uniquement ; Bloc 2 fermé ; aucun frais ; aucun test manuel iPhone/Safari revendiqué.
- **Continuité :** main affiche toujours V152 ; les deux fichiers de continuité demandés sont introuvables aux chemins indiqués sur main. Le suivi append-only de la branche develop/bloc1-v136 est mis à jour sans modifier main.


### Validation finale V310 — 26 décembre 2026, 10h27

- **Test recherche : PASS** — un projet sélectionné progresse selon le travail effectif des deux habitants ; sans projet actif, aucun habitant n'est compté comme chercheur actif et le projet ne progresse pas.
- **Suite complète : 303/303 PASS, 0 échec**, Node.js 22 — [run 51934437342](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51934437342). Nouveau test : 285.
- **Régressions ciblées : 244/244 PASS, 0 échec** — [run 51934437281](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51934437281). Nouveau test : 241.
- **Commit du test :** [1b8ec46](https://github.com/arnorafter/jeu-schtroumpfs/commit/1b8ec466f0b1536e729d252eea67e52ce8e95d98). Rapport final : [V310](../LIVRAISON_BLOC1_V310_2026-12-26.md).
- **Render :** le rapport V310 précédent est LIVE ; le tableau de bord contenant ce résultat final vient d'être actualisé et son déploiement est à vérifier.
- Aucun changement de moteur, coefficient ou règle validée. Bloc 1 uniquement ; Bloc 2 fermé ; aucun frais ; aucun test manuel iPhone/Safari revendiqué.


## V311 — cycle de vie des constructions et sauvegardes · 26 décembre 2026, 11h31 (Europe/Paris)

- **Test ajouté :** `building_construction_save_reload_lifecycle.test.js`. Couvre atelier IA (3 mois), maison IA (2 bâtisseurs) et maison joueur ; ressources débitées une fois, attente des bâtisseurs, sauvegarde/rechargement en cours, achèvement unique et absence de doublons.
- **Correction du test :** première tentative 304/305 à cause d'une attente incorrecte : le moteur lançait ensuite une maison éligible après l'atelier. Le test vérifie maintenant ce comportement attendu et confirme que l'atelier n'est pas recréé. Aucun correctif moteur ni règle modifiée.
- **CI finale : 305/305 PASS, 0 échec**, Node.js 22 — [run 51934969765](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51934969765).
- **Commit testé :** [f78b6ec](https://github.com/arnorafter/jeu-schtroumpfs/commit/f78b6ec2574c111b50080b81bc38c5dac7a46fdd).
- **Render :** déploiement `dep-dcnpejp5efls73e0armg` confirmé LIVE sur le même commit.
- **Progression métier :** dernier relevé maj69_2 connu : 438 tâches, 340 terminées, 18 en cours, 80 à faire ; 79,68036529680366 %. Aucun statut métier clôturé ; delta officiel +0,00 point.
- **Suite :** intégrer ces transitions dans une simulation multi-mois des trois factions, en vérifiant les constructions interrompues, la sauvegarde/reprise et les effets économiques après achèvement. Bloc 1 uniquement ; Bloc 2 fermé.
- **Rapport :** [LIVRAISON_BLOC1_V311_2026-12-26.md](../LIVRAISON_BLOC1_V311_2026-12-26.md).



## V312 — cycle de construction multi-factions · 26 décembre 2026, 11h35 (Europe/Paris)

- **Test ajouté :** `three_faction_building_monthly_lifecycle.test.js`. Simulation de six mois sur bleus, noirs et filles ; atelier puis maison ; interruption d'un mois de la main-d'œuvre de construction ; sauvegarde/rechargement à chaque fin de mois.
- **Contrôles :** chantier bloqué sans bâtisseurs puis repris, coûts et progression préservés, atelier et maison achevés une seule fois, capacité de logement conservée, aucun doublon, intégrité de la main-d'œuvre, stocks finis et non négatifs.
- **CI complète : 307/307 PASS, 0 échec**, Node.js 22 — [run 51935366304](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51935366304). Nouveau scénario : test 301 PASS.
- **Commit testé :** [8528d4a](https://github.com/arnorafter/jeu-schtroumpfs/commit/8528d4aa43faca1ef5b55b5dbf88aaab8ed0d71e).
- **Render :** déploiement `dep-dcnpg9mq1p3s73c7fvo0` confirmé LIVE sur le même commit.
- **Progression métier :** dernier relevé maj69_2 connu : 438 tâches, 340 terminées, 18 en cours, 80 à faire ; 79,68036529680366 %. Aucun statut métier clôturé ; delta +0,00 point.
- **Suite :** tester les cas de pénurie et de concurrence entre priorités de construction sur une durée prolongée, avec vérification que les projets n'entament pas les réserves protégées. Ne modifier le moteur que si une anomalie reproductible apparaît.
- **Bloc 1 uniquement ; Bloc 2 fermé ; règles et coefficients préservés ; aucune dépense.**
- **Rapport :** [LIVRAISON_BLOC1_V312_2026-12-26.md](../LIVRAISON_BLOC1_V312_2026-12-26.md).



## V313 — pénuries et priorités de construction · 26 décembre 2026, 11h37 (Europe/Paris)

- **Test ajouté :** `ai_construction_resource_priority.test.js` — trois cas : priorité médicale non finançable avec repli vers le prochain projet abordable ; aucune dépense si aucun projet n'est finançable ; seuil exact de ressources sans stock négatif.
- **Résultat :** suite complète **310/310 PASS, 0 échec**, Node.js 22 — [run 51935541688](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51935541688). Les trois nouveaux tests sont PASS.
- **Commit testé :** [dc300cc](https://github.com/arnorafter/jeu-schtroumpfs/commit/dc300cc0ad4c11f84f48fec6b1c406983cec426f).
- **Portée :** validation du moteur existant uniquement ; aucun changement de code moteur ou de règle. Le système de construction n'est pas présenté comme appliquant les réserves diplomatiques des projets communs.
- **Progression métier :** dernier relevé maj69_2 connu : 438 tâches, 340 terminées, 18 en cours, 80 à faire ; 79,68036529680366 %. Aucun statut métier clôturé ; delta +0,00 point.
- **Suite :** audit des interactions entre chantiers, réserves des projets communs et économie mensuelle ; conserver les périmètres séparés et corriger uniquement une anomalie démontrée.
- **Bloc 1 uniquement ; Bloc 2 fermé ; règles et coefficients préservés ; aucune dépense.**
- **Rapport :** [LIVRAISON_BLOC1_V313_2026-12-26.md](../LIVRAISON_BLOC1_V313_2026-12-26.md).



### Validation complémentaire V314 — simulation économique de cinq ans sur les trois factions · 26 décembre 2026 · 12 h 04 (Europe/Paris)

- **Test ajouté :** `three_faction_five_year_economy_save_reload.test.js` (commit [1496fcc](https://github.com/arnorafter/jeu-schtroumpfs/commit/1496fcc34ea5a0375c1f83b39e2baec13a0fca0f)).
- **Scénario :** 60 mois consécutifs pour les factions bleue, noire et filles ; économie mensuelle réelle, coûts d'entretien, production alimentaire/bois/fibres, constructions autonomes, contrôles de stocks finis et non négatifs et audit de main-d'œuvre à chaque mois.
- **Persistance :** cinq checkpoints annuels ; sauvegarde/rechargement de l'ensemble du monde puis comparaison exacte des stocks et chantiers actifs avant/après restauration.
- **Résultats mesurés :** chaque faction paie ses coûts d'entretien, produit les trois ressources contrôlées et démarre puis achève deux constructions au cours des cinq ans. Aucun stock négatif ni anomalie d'intégrité.
- **Validation sur la tête courante de branche :** branche `develop/bloc1-v136`, commit [dc300cc](https://github.com/arnorafter/jeu-schtroumpfs/commit/dc300cc0ad4c11f84f48fec6b1c406983cec426f) ; suite complète **310/310 PASS, 0 échec**, Node.js 22 — [run 51935541688](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51935541688). Le test économique de cinq ans est inclus dans cette exécution finale.
- **Avancement métier :** dernier relevé connu du classeur `maj69_2` : 438 tâches, 340 terminées, 18 en cours, 80 à faire ; **79,68036529680366 %**. Aucun statut métier clôturé par ce test de robustesse ; delta officiel **+0,00 point**.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 fermé. Aucun changement de moteur, aucune règle ni coefficient validé modifié. Aucune dépense. Aucun test manuel iPhone/Safari revendiqué.
- **Suite proposée :** refaire le scénario sur des stocks de départ faibles et des pénuries saisonnières, puis vérifier que la reprise des constructions et des projets partagés ne contourne jamais les réserves protégées ; corriger le moteur uniquement si une anomalie est reproduite.



## V315 — interaction constructions et réserves des projets communs · 26 décembre 2026

- **Test ajouté :** `shared_project_construction_reserve_interaction.test.js`. Un chantier d'infirmerie consomme ses coûts propres ; le projet commun bilatéral ne prélève rien lorsque le village tombe sous les seuils ; il reste en attente avec `pauseReason: reserve`, puis reprend lorsque les deux participants disposent de 13 bois et 9 fibres, en conservant 12 bois et 8 fibres après contribution.
- **Résultat CI : 311/311 PASS, 0 échec**, Node.js 22 — [workflow #51938700170](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51938700170). Le journal confirme les tests 1 à 311 réussis.
- **Commit du test :** [0b24e6e](https://github.com/arnorafter/jeu-schtroumpfs/commit/0b24e6e7f6417a54083ae2027fb6ceda825a2053).
- **Audit moteur :** les coûts de construction et les contributions diplomatiques sont deux mécanismes distincts. La construction peut réduire les stocks disponibles ; le projet commun ne dépense jamais sous les seuils protégés et attend la reconstitution des ressources. Aucun changement moteur, règle ou coefficient.
- **Render :** déploiement `dep-dcnputlrj0kc739tlddg` confirmé LIVE sur le commit du test.
- **Progression métier :** dernier relevé connu `maj69_2` : 438 tâches, 340 terminées, 18 en cours, 80 à faire ; 79,68036529680366 %. Aucun statut métier clôturé ; delta +0,00 point.
- **Bloc 1 uniquement ; Bloc 2 fermé ; aucune dépense ; aucun test manuel iPhone/Safari revendiqué.**
- **Rapport :** [LIVRAISON_BLOC1_V315_2026-12-26.md](../LIVRAISON_BLOC1_V315_2026-12-26.md).


## V316 — reprise des projets communs en hiver avec stocks minimaux

- **Rapport détaillé :** [LIVRAISON_BLOC1_V316_2026-12-26.md](../LIVRAISON_BLOC1_V316_2026-12-26.md). · 26 décembre 2026

- **Test ajouté :** `winter_low_stock_shared_project_reserve_recovery.test.js`. Deux villages commencent avec exactement 12 bois et 8 fibres ; le projet commun est d'abord suspendu pour préserver les réserves.
- **Scénario saisonnier :** simulation du mois d'hiver (rendement alimentaire saisonnier minimal), puis production réelle de bois et de fibres par les cueilleurs ; le projet ne reprend qu'une fois les deux villages redevenus éligibles.
- **Contrôles :** stocks finis et non négatifs, réserves minimales de 12 bois / 8 fibres préservées après contribution, intégrité de la main-d'œuvre et absence de double prélèvement lors d'une seconde tentative dans le même mois.
- **Correction des fixtures :** les assertions ont été adaptées aux rendements mensuels réels et à la main-d'œuvre active ; aucune modification du moteur, des règles ou coefficients validés.
- **Validation :** branche `develop/bloc1-v136`, commit [37d2507](https://github.com/arnorafter/jeu-schtroumpfs/commit/37d2507e96d46ceb44859b08278e0a6c2540d61c), suite complète **313/313 PASS, 0 échec**, Node.js 22 — [workflow #51939237275](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51939237275).
- **Progression métier :** dernier relevé connu `maj69_2` : 438 tâches, 340 terminées, 18 en cours, 80 à faire ; **79,68036529680366 %**. Ce test de robustesse ne clôt aucune tâche métier ; delta officiel **+0,00 point**.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 fermé. Aucune dépense. Aucun test manuel iPhone/Safari revendiqué.
- **Suite :** examiner les transitions de construction lorsque plusieurs besoins urgents coexistent avec un projet commun, en conservant les réserves et sans changer les priorités métier validées.



## V317 — besoin médical urgent et deux projets communs concurrents · 26 décembre 2026 · 12 h 31 (Europe/Paris)

- **Test ajouté :** `three_faction_urgent_construction_shared_project_reserve.test.js`. Trois factions, construction urgente d'une infirmerie par l'IA bleue, puis deux projets communs sollicitant le même village au même mois.
- **Contrôle économique :** l'infirmerie dépense exactement 7 bois et 3 fibres (stocks bleus 20/12 → 13/9). Le premier projet du registre avance ; le second est suspendu pour préserver les réserves. Les trois villages restent à au moins 12 bois et 8 fibres.
- **Idempotence :** un second appel au même mois ne crée aucun débit ni progression supplémentaire. Le chantier d'infirmerie reste actif pendant le traitement diplomatique.
- **Commit du test :** [a740618](https://github.com/arnorafter/jeu-schtroumpfs/commit/a740618eaefd85b0f5c929c7c4c7071a4d6f8a9a). **Rapport :** [LIVRAISON_BLOC1_V317_2026-12-26.md](../LIVRAISON_BLOC1_V317_2026-12-26.md).
- **CI complète :** [run #51941553811](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51941553811) déclenchée sur le commit du test ; **état au relevé : queued**. Aucun PASS/FAIL n'est revendiqué avant la fin. Tests locaux non exécutés dans cet environnement.
- **Code moteur, règles et coefficients :** inchangés. Cette livraison est un contrat de test ; aucun défaut moteur n'est déclaré.
- **Progression métier :** dernier relevé connu du classeur `maj69_2` : 438 tâches, 340 terminées, 18 en cours, 80 à faire ; **79,68036529680366 %**. Aucune tâche métier clôturée ; delta officiel **+0,00 point**.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 fermé. Aucune dépense ; aucun test manuel iPhone/Safari revendiqué.
- **Prochaine action :** contrôler le résultat du workflow complet, corriger si nécessaire et relancer avant de déclarer ce scénario validé.



## V318 — validation après correction du scénario de réserves · 26 décembre 2026 · 13 h 32 (Europe/Paris)

- **Périmètre :** Bloc 1 — Personnages et économie uniquement. Bloc 2 reste fermé.
- **État réel du dépôt :** dépôt public `arnorafter/jeu-schtroumpfs`, branche de travail `develop/bloc1-v136`. Le commit correctif contrôlé est [af10c011](https://github.com/arnorafter/jeu-schtroumpfs/commit/af10c0115a1a79c3ff15b85bab6d4d402fd27eb8).
- **Correction validée :** le test `three_faction_urgent_construction_shared_project_reserve.test.js` attend désormais qu'un projet toujours non finançable reste signalé `paused` lors d'une nouvelle tentative au même mois. Il vérifie qu'il n'y a ni nouveau débit ni progression et contrôle les stocks des trois factions.
- **Suite complète GitHub Actions :** [run #51948106922](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51948106922) — **314/314 PASS, 0 FAIL, 0 skipped**, Node.js 22. Le journal du job `full-node-test-suite` confirme les tests 1 à 314 et la sortie TAP finale `# pass 314 / # fail 0`. Le test ciblé est le n°309 et passe.
- **Fichiers concernés par le correctif :** `three_faction_urgent_construction_shared_project_reserve.test.js` et le rapport `SUIVI/LIVRAISON_BLOC1_V317_2026-12-26.md`. Aucun changement du moteur, des règles ou coefficients validés.
- **Travail de ce cycle :** vérification du commit, lecture du rapport V317, consultation du résultat et des logs du workflow complet, confirmation de la correction et consignation de la preuve. Aucun nouveau changement moteur n'a été nécessaire après le PASS intégral.
- **Progression métier :** base documentée dans le rapport V317 : 438 tâches, 340 terminées, 18 en cours, 80 à faire ; **79,68036529680366 %**. Delta officiel **+0,00 point** : cette validation technique ne clôt aucune tâche du classeur.
- **Continuité documentaire :** `SUIVI/CONTINUITE_INTER_DISCUSSIONS.md` et `SUIVI/TABLEAU_MAITRE_COURSE_54_67.md` ne sont pas présents sous ces chemins sur `main` (404). Le tableau de bord de la branche de travail et les rapports V315–V317 ont été utilisés comme éléments de continuité disponibles ; aucune décision manquante n'a été inventée.
- **Aucune dépense, aucune activation de facturation, aucun changement des paramètres de paiement.** Aucun statut LIVE Render ni test manuel iPhone/Safari n'est revendiqué dans ce relevé.
- **Prochaine tâche :** examiner les transitions de reprise des projets suspendus après reconstitution effective des ressources et ajouter un scénario ciblé si une lacune de couverture est identifiée ; conserver les seuils validés (12 bois / 8 fibres).



## V319 — reprise d'un projet commun après sauvegarde et rechargement · 26 décembre 2026

- **Tâche concrète livrée dans le dépôt :** ajout de `shared_project_reserve_pause_save_reload_resume.test.js` pour couvrir une transition complète absente du scénario V316 : suspension pour réserves insuffisantes, sauvegarde sérialisée, rechargement, reconstitution effective des ressources, reprise au mois suivant, nouvelle sauvegarde/recharge, puis nouvelle tentative au même mois.
- **Assertions couvertes :** le projet suspendu reste sérialisable et conserve son motif `reserve` et sa progression ; chaque partenaire reconstitue 1 bois et 1 fibre ; la contribution reprend sans passer sous 12 bois / 8 fibres ; le second appel après rechargement ne débite rien et ne fait pas progresser deux fois ; l'audit d'intégrité partagé reste vide.
- **Commit de code :** [034bc517](https://github.com/arnorafter/jeu-schtroumpfs/commit/034bc51762a7daafce072d6c29ae8105ef55247e).
- **Fichier ajouté :** `shared_project_reserve_pause_save_reload_resume.test.js`. Aucun changement du moteur, des règles, coûts ou coefficients validés.
- **Validation :** le fichier a été relu depuis GitHub et le diff du commit vérifié. La tentative de clone local a échoué car l'environnement ne résout pas `github.com`. Aucune exécution locale n'est revendiquée. La consultation des exécutions GitHub Actions associées au commit ne retourne encore aucun workflow push ; **le nouveau test et la suite complète restent donc en attente d'exécution**. Le résultat 314/314 du commit précédent ne valide pas ce nouveau test.
- **Progression métier :** base documentée dans V318 : 438 tâches, 340 terminées, 18 en cours, 80 à faire ; **79,68036529680366 %**. Delta officiel **+0,00 point**, car un test ajouté non encore exécuté ne clôt pas une tâche métier.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 fermé. Aucune dépense, aucune activation de facturation, aucun changement des paramètres de paiement. Aucun statut Render LIVE revendiqué.
- **Prochaine action obligatoire :** obtenir une exécution réelle du test ajouté et de la suite complète sur le commit `034bc517`, corriger toute régression, puis seulement enregistrer la validation.



## V320 — validation CI de la reprise après sauvegarde/rechargement · 26 décembre 2026 · 13 h 43 (Europe/Paris)

- **Résultat de V319 désormais confirmé :** le workflow GitHub Actions [#51949194705](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51949194705) a terminé avec succès sur le commit de code [034bc517](https://github.com/arnorafter/jeu-schtroumpfs/commit/034bc51762a7daafce072d6c29ae8105ef55247e).
- **Suite complète : 315/315 PASS, 0 FAIL, 0 skipped**, Node.js 22. Le journal TAP confirme `# tests 315`, `# pass 315`, `# fail 0`. Le nouveau scénario est inclus dans la suite complète ; il s'agit du test n°315.
- **Scénario vérifié :** projet commun suspendu à 12 bois / 8 fibres, sauvegarde via `serializeSaveState`, rechargement, reconstitution de 1 bois et 1 fibre par participant, reprise au mois suivant, contribution exacte et maintien des réserves, nouvelle sauvegarde/recharge, puis nouvelle tentative au même mois sans débit ni progression supplémentaire. Audit final d'intégrité sans anomalie.
- **Fichier ajouté :** `shared_project_reserve_pause_save_reload_resume.test.js`. Aucun changement moteur, règles, coûts ou coefficients.
- **Suivi :** V319 décrit l'ajout du test et la validation alors en attente ; ce relevé V320 conserve cette trace et clôt le statut de validation avec la preuve CI réelle.
- **Progression métier :** base documentée dans V318 : 438 tâches, 340 terminées, 18 en cours, 80 à faire ; **79,68036529680366 %**. Delta officiel **+0,00 point** : couverture technique supplémentaire validée, mais aucune tâche métier du classeur n'est formellement clôturée.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 fermé. Aucune dépense, aucune activation de facturation, aucun changement des paramètres de paiement. Aucun statut Render LIVE ni test manuel iPhone/Safari revendiqué.
- **Prochaine action :** poursuivre avec un scénario de reprise sur plusieurs cycles mensuels et trois factions, en combinant sauvegardes annuelles, pénuries alternées et plusieurs projets concurrents ; n'intervenir sur le moteur que si un défaut reproductible apparaît.


## V321 — amélioration répétable des potagers livrée et validée · 26 décembre 2026 · 13 h 47 (Europe/Paris)

- **Fonctionnalité livrée dans l'interface jouable :** le joueur peut désormais améliorer le potager déjà construit au lieu de se heurter à un refus « bâtiment déjà construit ». Le bouton indique « Améliorer » ; le chantier conserve ses contrôles de coûts et d'occupation ; à l'achèvement, le niveau augmente de 1 et le journal affiche le nouveau niveau.
- **Effet économique réel :** le moteur appliquait déjà +10 % de production alimentaire cultivée par niveau de potager. Le changement rend cette progression effectivement accessible au joueur. La cueillette sauvage n'est pas augmentée par ce bonus.
- **Code :** [eef7d356](https://github.com/arnorafter/jeu-schtroumpfs/commit/eef7d356b40b1b9621db6c159d3279f07fadd874). **Test de non-régression :** [53a827f4](https://github.com/arnorafter/jeu-schtroumpfs/commit/53a827f4ccbc5b463ed49d7d8525ace435218f1c).
- **CI complète :** [run #51949753399](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51949753399) — **316/316 PASS, 0 FAIL, 0 skipped**, Node.js 22. Une exécution intermédiaire a détecté une assertion de test placée dans la mauvaise portée ; le test a été corrigé et la suite complète a ensuite réussi.
- **Livraison détaillée :** [LIVRAISON_BLOC1_V321_2026-12-26.md](../LIVRAISON_BLOC1_V321_2026-12-26.md).
- **Progression métier :** base documentée dans V320 : 438 tâches, 340 terminées, 18 en cours, 80 à faire ; **79,68036529680366 %**. Delta officiel **+0,00 point** : cette fonctionnalité n'est pas utilisée pour clôturer artificiellement une tâche du classeur maître.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 fermé. Aucun coût, coefficient, seuil de réserve ou règle validée modifié. Aucune dépense. Aucun statut Render LIVE ni test manuel iPhone/Safari revendiqué.
- **Prochaine action :** poursuivre l'alignement entre les commandes visibles et les actions réellement réalisables, en ciblant les améliorations de bâtiments et leur cycle économique complet ; vérifier la sauvegarde/reprise de leur niveau après chaque chantier.


## V322 — sauvegarde/rechargement et production réelle des potagers améliorés · 26 décembre 2026 · 18 h 17 (Europe/Paris)

- **Tâche :** ajout de `garden_upgrade_save_reload_production.test.js` pour vérifier que le potager de niveau 2 survit à `serializeSaveState` / `parseSaveState`, puis augmente bien la production cultivée au cycle mensuel.
- **Scénario :** deux jardiniers et un cueilleur actifs ; comparaison des niveaux 1 et 2 ; le bonus de potager ne doit pas augmenter la contribution de cueillette.
- **Code moteur et règles :** inchangés. Cette livraison valide le cycle de la fonctionnalité V321, sans modifier les coûts ou coefficients.
- **Correction du test :** deux premiers essais ont révélé une assertion flottante trop stricte (10.799999999999999 vs 10.8). Le test utilise désormais une tolérance de 1e-9 ; le troisième essai a réussi.
- **Commit testé :** [0a739963](https://github.com/arnorafter/jeu-schtroumpfs/commit/0a739963a2fb4ca74f01dd082f47c2024219f682).
- **Suite complète :** [GitHub Actions #51981169048](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51981169048) — **319/319 PASS, 0 FAIL, 0 skipped**, Node.js 22 ; le nouveau scénario est le test n°113.
- **Rapport :** [LIVRAISON_BLOC1_V322_2026-12-26.md](../LIVRAISON_BLOC1_V322_2026-12-26.md).
- **Progression métier :** base documentée 438 tâches, 340 terminées, 18 en cours, 80 à faire ; **79,68036529680366 %**, delta officiel **+0,00 point**. Le test ne clôt aucune ligne métier.
- **Continuité :** le classeur `Suivi_avancement_Projet_Schtroumpfs_maj69_2.xlsx` est bien présent à la racine de la branche (contrairement à ce qui a été indiqué dans le compte rendu précédent), mais son contenu reste à lire. Les deux fichiers markdown de continuité recherchés ne sont pas présents sous leurs chemins attendus.
- **Branches :** `develop/bloc1-v136` est 1 232 commits devant et 4 derrière `main` selon la comparaison effectuée ; aucune fusion automatique n'a été tentée.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 fermé. Aucune dépense ni modification de facturation.
- **Prochaine action :** lire et rapprocher le classeur de suivi présent dans le dépôt, puis poursuivre la validation d'une nouvelle partie et du cycle complet des bâtiments (construction, entretien, production, sauvegarde/rechargement).


## V323 — coût mensuel cohérent pour les animaux des anciennes sauvegardes · 26 décembre 2026 · 18 h 21 (Europe/Paris)

- **Défaut corrigé dans le moteur :** les anciennes sauvegardes peuvent identifier l'espèce d'un animal avec le champ historique `type`. Les fonctions d'expédition et de calcul des provisions acceptaient déjà `species` ou `type`, mais les soins mensuels ne lisaient que `species`. Un ancien animal risquait donc d'être nourri au tarif générique de 0,5 ration au lieu du coût réel de son espèce.
- **Correction :** le coût mensuel consulte désormais `species`, puis le champ historique `type` si nécessaire. Les coûts définis par espèce restent inchangés.
- **Tests ajoutés :** `animal_legacy_type_care.test.js` vérifie qu'une ancienne cigogne coûte bien 0,8 ration (0,79 ne suffit pas), et que le débit exact est identique au calcul des provisions d'expédition.
- **Fichiers modifiés :** `engine.js` ; nouveau fichier `animal_legacy_type_care.test.js`.
- **Commits :** correction moteur [78c35e4](https://github.com/arnorafter/jeu-schtroumpfs/commit/78c35e4eb5a7583bafb60543b2ea4c0c5f745199) ; tests [2e7dba3](https://github.com/arnorafter/jeu-schtroumpfs/commit/2e7dba394067403926b972be4d89c999a26fdd76).
- **Contrôle ciblé :** workflow [#51981710644](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51981710644) — validation des provisions d'expédition réussie sur le commit moteur.
- **Suite complète intermédiaire :** workflow [#51981710615](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51981710615), commit `78c35e4` — **319/319 PASS, 0 échec, 0 ignoré**.
- **Suite complète finale :** workflow [#51981715631](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51981715631), commit exact `2e7dba394067403926b972be4d89c999a26fdd76` — **321/321 PASS, 0 échec, 0 ignoré**, Node.js 22.24.0 ; les deux nouveaux tests sont passés (tests n°36 et 37). Les journaux du runner confirment les 90 fichiers de test découverts et le résultat TAP final.
- **Progression métier :** base de suivi inchangée — 438 tâches, 340 terminées, 18 en cours, 80 à faire ; **79,68036529680366 %**. Delta officiel **+0,00 point** : cette correction de compatibilité et ses tests ne clôturent pas à eux seuls une tâche du classeur maître.
- **Continuité et branches :** référentiel Bloc 1 et audits V2 relus. La branche de travail reste divergente de `main` (1 236 commits en avance, 4 en retard au contrôle) ; aucune fusion automatique. Le classeur `Suivi_avancement_Projet_Schtroumpfs_maj69_2.xlsx` est présent, mais son contenu n'a pas encore été extrait : c'est la priorité documentaire suivante.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 fermé. Aucune règle ou valeur de coût n'a été modifiée. Aucune dépense, facturation ou paramètre de paiement touché. Aucun déploiement Render LIVE ni test manuel iPhone/Safari revendiqué.
- **Prochaine action :** lire le classeur de suivi réellement présent dans le dépôt, le rapprocher du référentiel Bloc 1, puis vérifier un autre cycle économique réel (entretien, soins et production) sans modifier les coefficients validés.


## Complément V324 — correction des réserves animales des expéditions IA et audit du classeur maître · 26 décembre 2026 · 18 h 36 (Europe/Paris)

- **Correction économique :** le planificateur d'expéditions IA calculait déjà le coût alimentaire des animaux au départ et excluait le compagnon envoyé de la réserve de soins du village. En revanche, pour les autres animaux restés au village, il ne lisait que `species`. Les sauvegardes historiques contenant uniquement `type` sous-estimaient donc la réserve alimentaire nécessaire. Le calcul utilise désormais `species || type`, comme le soin mensuel et les provisions de mission.
- **Correction complémentaire exécutée par l'automatisation horaire :** le planificateur de métiers `allocateAI` tient aussi compte du tarif par espèce pour les animaux historiques. Commit [355eace](https://github.com/arnorafter/jeu-schtroumpfs/commit/355eace958d0028c1c9e266f571e556cabc35b23).
- **Fichiers de code/tests :** `engine.js` ; `ai_legacy_animal_food_reserve.test.js` ; `ai_mission_legacy_animal_reserve.test.js`. Le nouveau test de mission vérifie qu'une cigogne historique restée au village maintient le même seuil de réserve qu'une cigogne au format actuel, et qu'une mission bloquée ne débite aucune nourriture.
- **Commits :** correction du planificateur de mission [bb5125b](https://github.com/arnorafter/jeu-schtroumpfs/commit/bb5125b8621dbc935566d8bb56c5234f60e11582) ; test [5579083](https://github.com/arnorafter/jeu-schtroumpfs/commit/55790832285d8106054461de479369acfab90918).
- **Tests GitHub Actions :** suite complète sur le commit moteur `bb5125b` — [#51983488767](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51983488767), **323/323 PASS** ; contrôles ciblés provisions animales, identité mensuelle et affectations/repos également réussis. Suite complète finale sur le commit exact `5579083` — [#51983510658](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51983510658), **324/324 PASS, 0 échec, 0 ignoré**, Node.js 22.
- **Audit du classeur :** ajout de `scripts/audit_tracking_workbook.py` et de `.github/workflows/audit-tracking-workbook.yml`. Le workflow [#51983338616](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51983338616) a lu le fichier sans le modifier et a produit un rapport exploitable. Le classeur contient 340 onglets, tous visibles.
- **Écart de suivi constaté :** l'onglet détaillé `Avancement détaillé` contient 440 tâches : 342 `Terminé`, 18 `En cours`, 80 `À faire`. Selon les pondérations inscrites dans `Règles du suivi` (100 %, 50 %, 80 %, 25 %, 0 %), le calcul à partir de cet onglet donne **79,772727 %**. Mais l'onglet `Tableau de bord` affiche encore 438 tâches / 340 terminées / 79,680365 %, et `Suivi avancement v48` affiche un instantané plus ancien à 391 tâches. Le classeur mélange donc plusieurs instantanés ; le fichier XLSX n'a pas été modifié et le taux officiel de ce suivi reste inchangé à **79,68036529680366 %** jusqu'à rapprochement des lignes et du tableau de bord. Aucun gain artificiel n'est déclaré.
- **Priorités encore ouvertes dans le détail :** la tâche 376 (coût alimentaire et entretien animal dans les missions) reste `À faire` ; le présent correctif traite le format historique mais ne clôt pas tout son périmètre. La tâche 383 sur fatigue/rotation reste `En cours`. La tâche 358 sur les rendements liés aux compétences dispose déjà de code et de tests dédiés ; son statut de classeur nécessite une vérification de preuve avant toute clôture.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 fermé. Aucun tarif ni coefficient économique validé modifié. Aucune dépense, facturation ou paramètre de paiement touché. Aucun déploiement Render LIVE ni test physique iPhone/Safari revendiqué.
- **Prochaine action :** rapprocher les tâches détaillées 439–440 et les anciennes clôtures avec les livrables/tests du dépôt, puis poursuivre une tâche économique réellement incomplète. Ne pas réécrire le classeur historique avant d'avoir expliqué et résolu ses instantanés divergents.


## V325 — réserve alimentaire des expéditions IA et rapprochement du classeur maître · 26 décembre 2026 · 18 h 37 (Europe/Paris)

- **Code moteur :** correction du dernier calcul de réserve animale qui n'acceptait pas encore le champ historique `type`. Le planificateur de mission IA applique maintenant le même coût d'espèce que le soin mensuel et les provisions de mission. La correction précédente de `allocateAI` (commit 355eace) est conservée ; V325 corrige le second chemin, `planAIMission`.
- **Test ajouté :** `ai_mission_legacy_animal_reserve.test.js` compare le format ancien et le format actuel pour une cigogne restant au village pendant qu'un écureuil accompagne l'expédition. Avec une réserve insuffisante, les deux missions sont bloquées et aucun stock n'est débité.
- **Validation :** suite complète sur le commit moteur `bb5125b` — [#51983488767](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51983488767), 323/323 PASS ; suite complète finale sur le commit exact `5579083` — [#51983510658](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51983510658), **324/324 PASS, 0 échec, 0 ignoré**. Les workflows ciblés provisions animales, identité mensuelle et affectations/repos sont également réussis.
- **Audit du classeur :** le lecteur en lecture seule `scripts/audit_tracking_workbook.py` et le workflow `.github/workflows/audit-tracking-workbook.yml` sont ajoutés. Audit réussi [#51983338616](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51983338616) : 340 onglets, tous visibles.
- **Résultat du rapprochement :** `Avancement détaillé` contient 440 tâches (342 terminées, 18 en cours, 80 à faire), soit 79,772727 % selon les pondérations écrites dans le classeur. `Tableau de bord` affiche encore 438/340 et 79,680365 % ; `Suivi avancement v48` affiche un instantané plus ancien (391/291). Le classeur rassemble donc plusieurs états historiques. Le XLSX n'a pas été modifié.
- **Taux officiel :** conservé à **79,68036529680366 %** en attendant de réconcilier les lignes ajoutées et les anciennes clôtures avec leurs preuves dans le dépôt. Le taux de 79,772727 % est uniquement un recalcul de l'onglet détaillé, pas une hausse officielle déclarée.
- **Tâches non clôturées :** la tâche 376 (coût alimentaire et entretien animal dans les missions) reste `À faire` : cette livraison corrige un cas de compatibilité mais ne complète pas tous les raccordements attendus. La tâche 383 (fatigue/rotation sur 50 ans) reste `En cours`. La tâche 358 dispose déjà d'une implémentation et de tests de rendement par compétence ; sa preuve doit être rapprochée avant toute clôture.
- **Fichiers :** `engine.js`, `ai_mission_legacy_animal_reserve.test.js`, `scripts/audit_tracking_workbook.py`, `.github/workflows/audit-tracking-workbook.yml`, ce suivi et `LIVRAISON_BLOC1_V325_2026-12-26.md`. Commits code/test : [bb5125b](https://github.com/arnorafter/jeu-schtroumpfs/commit/bb5125b8621dbc935566d8bb56c5234f60e11582), [5579083](https://github.com/arnorafter/jeu-schtroumpfs/commit/55790832285d8106054461de479369acfab90918).
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 fermé. Aucun tarif ni coefficient validé modifié. Aucune dépense, facturation ou paramètre de paiement touché. Aucun déploiement Render LIVE ni test physique iPhone/Safari revendiqué.
- **Prochaine action :** rapprocher les tâches 439–440 des livrables et tests exacts, puis poursuivre une tâche économique incomplète. Ne pas modifier le classeur XLSX avant résolution des instantanés divergents.


## V328 — contrôle d'identité médicale et audit des sauvetages déclarés terminés · 26 décembre 2026

- **Test ajouté :** `ai_construction_medical_presence.test.js` couvre désormais trois cas : malade en expédition, malade présent et malade placé en quarantaine par identité dupliquée. Dans le troisième cas, aucune infirmerie n'est lancée et aucun bois/fibre n'est débité.
- **Échec intermédiaire traité sur la branche :** le premier contrôle complet du commit de test `2094a6c417bc885505a7dcb60f65aea980ce044a` a révélé quatre régressions dans la récupération des anciennes constructions IA et la préservation des chantiers joueur. Les commits suivants `761db57f8282f9f13b4f7517a8fc6da475f30b35` et `4f728d68615c01ebbfe497489bbabfab332fbbcd` ont limité la mise en quarantaine au cycle d'avancement des constructions IA, conservé la forme des sauvegardes et ajouté les assertions correspondantes. Les chantiers joueur ne sont plus confondus avec des bâtiments IA inconnus.
- **Validation finale sur la tête exacte de branche** `4f728d68615c01ebbfe497489bbabfab332fbbcd` : [GitHub Actions #51984774583](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51984774583) — **331/331 PASS, 0 échec, 0 ignoré**. Le journal confirme le nouveau test d'identité médicale.
- **Audit de cohérence du classeur :** les lignes 439 et 440 de `Avancement détaillé` sont marquées terminées (approches prudente/rapide et incidents de patrouille pendant un sauvetage). Or, la branche active ne contient pas ces mécaniques : recherche dans `engine.js` (moteur) et `index.html` (interface) sans fonction, état ou commande de sauvetage/prisonnier/patrouille ; les expéditions visibles restent les expéditions classiques avec incidents génériques de détour, fatigue et blessure. Le dépôt ne contient pas de module JavaScript séparé qui implémente ces systèmes.
- **Conséquence de suivi :** les lignes 439–440 ne sont pas considérées comme prouvées par le code actuel. Le classeur XLSX reste inchangé ; les statuts historiques ne sont pas écrasés et le taux officiel reste **79,68036529680366 %**. Un rapprochement de ces lignes avec une véritable implémentation est nécessaire avant de déclarer le périmètre sauvetage achevé.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 fermé. Aucun tarif, coefficient ou seuil économique validé modifié. Aucune dépense ni modification de facturation/paiement. Aucun statut Render LIVE ni test physique iPhone/Safari revendiqué.
- **Suite :** reprendre le système de sauvetage comme fonctionnalité manquante (capture/état du captif, alerte, préparation, approche prudente/rapide, incidents et décisions, retour et journal), en réutilisant les règles de protection familiales déjà décrites dans le classeur. Ne pas inventer les probabilités ou coûts non validés.



## V329 — correction de l'audit des prisonniers et lancement du moteur de sauvetage · 26 décembre 2026

- **Correction explicite du V328 :** l'audit précédent était erroné lorsqu'il affirmait que la capture et la libération des prisonniers n'existaient pas. Elles sont déjà implémentées : `resolveCapture`, `resolvePrisonerRelease` et `resolvePrisonerExchange` dans `engine.js`, avec les contrôles de pacte, capacité, provisions, logement et conservation de la fiche du captif. Le test `prisoner_capture_release_exchange.test.js` couvre 11 scénarios et l'interface `index.html` expose déjà la capture, la libération et le retour à la communauté.
- **Correction des numéros de tâches :** les tâches de sauvetage du classeur sont les tâches **436, 437 et 438** (départ d'expédition, approches prudente/rapide, incidents de patrouille), et non 439–440. Les tâches 439 et suivantes concernent l'accueil BD personnalisé et la mémoire des événements. Le classeur le plus récent retrouvé dans la bibliothèque est `Suivi_avancement_Projet_Schtroumpfs_maj70.xlsx`; la copie versionnée à la racine du dépôt est plus ancienne (`maj69_2`). Ne pas confondre ces versions.
- **Écart réel constaté :** malgré les clôtures déclarées dans le classeur, le moteur et l'interface actifs ne contenaient pas de fonction de lancement d'une expédition de sauvetage, ni de progression mensuelle/choix d'incidents propres à ce sauvetage. Les fonctions de capture/libération seules ne suffisent donc pas à valider les tâches 436–438.
- **Code ajouté :** nouvelle fonction `startRescueMission(owner, holder, prisonerId, approach, monthIndex)` dans `engine.js`. Elle vérifie que le prisonnier appartient bien au village joueur, qu'une place d'habitation est disponible, que 3 rations sont disponibles et qu'au moins un éclaireur admissible peut partir. Elle mobilise au maximum deux éclaireurs, respecte le plafond de travail existant, réserve leurs identifiants de mission, débite les 3 rations une seule fois et crée une mission sauvegardable. Approche prudente : 3 mois ; approche rapide : 2 mois, conformément aux descriptions du classeur. Aucune probabilité ni valeur de risque n'a été inventée.
- **Tests ajoutés :** `prisoner_rescue_launch.test.js`, 8 scénarios : lancement prudent, lancement rapide, plafond d'équipe, logement plein, provisions insuffisantes, prisonnier/approche invalides, absence d'éclaireur et sauvegarde/reprise de la mission.
- **Validation complète :** [GitHub Actions #51985964730](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51985964730), sur le commit testé `e57050ed347e59ca727ea58e490bbff88764338b` — **351 tests réussis, 0 échec, 0 ignoré**. Le nouveau test de lancement est inclus.
- **Limite restante :** cette livraison ajoute le démarrage et la réservation moteur, pas encore l'interface de lancement, le déroulement des mois, les incidents de patrouille, le calcul du succès/échec ni le retour du prisonnier. Les tâches 436–438 ne sont donc pas clôturées par cette livraison.
- **Suivi officiel :** aucun statut du classeur ni pourcentage global modifié. Le fichier XLSX n'a pas été modifié. Bloc 1 uniquement ; Bloc 2 fermé. Aucun coût économique validé modifié, aucune dépense ou activation de facturation, aucun déploiement Render LIVE ni test physique iPhone/Safari revendiqué.
- **Prochaine étape :** raccorder ce démarrage à l'interface des relations, puis implémenter la progression mensuelle et les incidents de patrouille sans inventer les probabilités manquantes.



## V330 — rectification de l'audit et ajout du lancement de sauvetage · 26 décembre 2026

- **Rectification de l'historique V328/V329 :** l'audit V328 avait conclu à tort que la capture/libération n'existait pas et avait attribué les tâches de sauvetage aux numéros 439–440. Les fonctions de capture, libération et échange étaient déjà présentes dans la branche, ainsi que l'interface Relations et 11 tests ciblés. Les tâches de sauvetage du classeur sont 436–438. Les tâches 439–443 du classeur Maj70 concernent l'accueil BD et la conservation des données du captif.
- **Version de suivi :** le dernier classeur de suivi trouvé dans la bibliothèque est `Suivi_avancement_Projet_Schtroumpfs_maj70.xlsx`. La copie suivie à la racine du dépôt est `Suivi_avancement_Projet_Schtroumpfs_maj69_2.xlsx`, donc antérieure. Aucun classeur n'a été remplacé.
- **Fonction ajoutée :** `startRescueMission` dans `engine.js` crée le départ d'une expédition de sauvetage : prisonnier vérifié chez le rival, place de logement disponible au village d'origine, 3 rations, jusqu'à deux éclaireurs admissibles, plafond de travail respecté, réservations liées et mission persistée. Approche prudente = 3 mois ; rapide = 2 mois. Aucune probabilité ni valeur de risque non documentée n'a été inventée.
- **Tests ajoutés :** `prisoner_rescue_launch.test.js`, huit scénarios incluant les refus sans dépense, le plafond d'équipe et la sauvegarde/reprise.
- **Validation :** [GitHub Actions #51985964730](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51985964730) sur le commit testé `e57050ed347e59ca727ea58e490bbff88764338b` — **351/351 réussis, 0 échec, 0 ignoré**. Les trois commits suivants jusqu'à la tête courante sont documentaires uniquement.
- **État réel :** le lancement existe désormais dans le moteur, mais il n'est pas encore raccordé à l'interface ni à la progression mensuelle. Les incidents de patrouille, les choix et la résolution du sauvetage restent à développer. Les tâches 436–438 restent ouvertes malgré leur ancien statut « Terminé » dans le classeur.
- **Taux officiel :** inchangé ; aucune tâche métier clôturée et aucun pourcentage augmenté. Bloc 1 uniquement ; Bloc 2 fermé. Aucun coût économique validé modifié, aucune dépense ni activation de facturation, aucun déploiement Render LIVE ni test physique iPhone/Safari revendiqué.
- **Suite immédiate :** raccorder l'interface Relations au moteur de lancement, puis faire progresser la mission dans la boucle mensuelle. Retrouver ou faire valider la formule de risque/réussite avant d'implémenter la résolution probabiliste.



## V331 — interface et progression mensuelle des expéditions de sauvetage · 26 décembre 2026

- **Interface Relations :** les habitants détenus par un peuple rival affichent maintenant deux commandes cliquables : approche prudente (3 mois) et approche rapide (2 mois). Le bouton appelle le moteur `startRescueMission`; les refus expliquent la cause (logement, provisions, éclaireurs, capacité de travail, captif absent).
- **Réservation et coût :** le moteur existant réserve les éclaireurs et débite les 3 rations une seule fois au départ. Le joueur voit le nom du peuple cible, la durée annoncée et les rations engagées.
- **Boucle mensuelle :** les missions de sauvetage sont maintenant reconnues séparément des expéditions de récolte ordinaires. Elles avancent d'un mois par fin de mois ; à l'arrivée, leur statut devient `awaiting_resolution`. Elles ne sont donc pas envoyées par erreur dans le résolveur de récolte, et les éclaireurs restent réservés.
- **Affichage carte :** le panneau des expéditions en cours distingue un sauvetage d'une expédition de ressources et affiche sa destination, le temps restant ou l'arrivée.
- **Limite volontaire :** l'arrivée n'entraîne pas encore de libération, de capture secondaire, de blessure ou de perte. Les incidents de patrouille et leurs choix, puis la résolution du sauvetage, restent à coder. Aucune probabilité ni valeur de risque n'a été inventée ; l'équipe reste en attente de résolution et le prisonnier demeure détenu.
- **Tests :** nouveau fichier `prisoner_rescue_ui_contract.test.js`, trois scénarios vérifiant les commandes des deux approches, l'appel moteur, l'affichage sur carte et la progression mensuelle jusqu'à l'arrivée.
- **Validation complète sur le commit testé** `03ee34e3b4f7391af365e9cfbd887fa333558755` : [GitHub Actions #51986763147](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51986763147) — **354 tests réussis, 0 échec, 0 ignoré**. Le journal confirme les trois nouveaux tests d'interface et de progression.
- **Avancement métier :** aucun statut du classeur n'est modifié et aucun pourcentage n'est augmenté. Les tâches 436–438 ne sont pas déclarées terminées tant que les incidents et la résolution du sauvetage ne sont pas implémentés.
- **Gouvernance :** Bloc 1 uniquement ; Bloc 2 fermé. Aucun coût économique validé modifié au-delà des 3 rations déjà spécifiées pour le lancement. Aucune dépense ni activation de facturation. Aucun statut Render LIVE ni test physique iPhone/Safari revendiqué.
- **Suite :** retrouver les règles validées de risque et d'intervention ; développer les choix de patrouille (se cacher, profiter d'une ouverture, battre en retraite) sans transformer une valeur non validée en règle du jeu.



## V332 — accueil BD par civilisation et nouvelles non lues · 26 décembre 2026

- **Accueil de nouvelle partie :** une bulle BD apparaît au démarrage, avec une voix propre au peuple : Schtroumpfette pour les bleus, chef noir pour les noirs, Saule pour le village des filles.
- **Accueil à la reprise :** le message change de personnage et de ton : Grand Schtroumpf, éclaireur noir ou Tempête. Si un événement joueur est déjà en attente, l'accueil est présenté après sa résolution pour ne pas masquer une décision.
- **Actualités non lues :** `addlog` enregistre désormais les événements dans une file `unreadNews` horodatée et sérialisée avec la partie. La bulle affiche au maximum les quatre plus récentes. La file est limitée à 30 entrées afin de préserver la taille des sauvegardes.
- **Actions autonomes des IA :** trocs, accords, visites, aides et projets communs passent désormais par le même journal de partie ; ils peuvent donc apparaître dans les nouvelles depuis la dernière visite.
- **Anciennes sauvegardes :** si la file n'existe pas, les quatre entrées récentes du journal sont reprises comme actualités initiales. À la fermeture de l'accueil après reprise, les nouvelles sont marquées lues et la sauvegarde existante est actualisée. Pour une nouvelle partie non encore sauvegardée, la lecture est conservée en mémoire jusqu'à la sauvegarde manuelle.
- **Présentation :** la bulle possède un contour et une pointe de dialogue de style BD, adaptés à l'écran mobile et ordinateur.
- **Tests :** nouveau fichier `welcome_bubble.test.js`, cinq scénarios couvrent les voix des trois peuples, l'accueil à la reprise, la limite de quatre nouvelles, la mise à jour de la sauvegarde, le journal des actions IA et le cycle sauvegarde/reprise.
- **Validation complète sur le commit testé** `91b465514bb05343d7cd2237779fca8b349508be` : [GitHub Actions #51987522539](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51987522539) — **359 tests réussis, 0 échec, 0 ignoré**. Le journal confirme les cinq scénarios d'accueil et de persistance.
- **Suivi métier :** aucun fichier XLSX ni pourcentage officiel modifié. La copie de suivi à la racine du dépôt reste antérieure à la version Maj70 retrouvée dans la bibliothèque ; les versions seront rapprochées avant de modifier les statuts et le taux global.
- **Gouvernance :** Bloc 1 uniquement ; Bloc 2 fermé. Aucun coût économique validé modifié. Aucune dépense ni activation de facturation. Aucun statut Render LIVE ni test physique iPhone/Safari revendiqué.
- **Suite :** reprendre la progression du sauvetage : incidents de patrouille et choix cliquables, en s'appuyant sur les règles de confrontation familiales du classeur. Les probabilités de résolution restent à vérifier avant de coder le résultat final.



## V333 — décisions de patrouille sur les missions de sauvetage · 26 décembre 2026

- **Écart de livraison identifié :** le classeur Maj70 marque la tâche 438 « incidents de patrouille et décisions pendant un sauvetage » comme terminée, mais la branche réelle ne comportait ni les trois boutons ni le traitement de ces décisions. La carte et l'écran Diplomatie s'arrêtaient à « résolution en attente ». Aucun statut du classeur n'est modifié sur la seule base de ce constat.
- **Arrivée chez le peuple détenteur :** la mission passe maintenant à `awaiting_patrol_decision`. L'écran Relations propose trois choix cliquables et familiaux : « Se cacher », « Profiter d'une ouverture », « Battre en retraite ».
- **Camouflage / ouverture :** le choix est enregistré dans la mission (`rescueTactic`, libellé et mois de décision) et la mission passe à `awaiting_resolution`. L'écran Diplomatie et la carte affichent le choix. Aucun succès, échec ou libération n'est simulé à ce stade.
- **Retraite :** la mission passe à `retreating`; le retour reprend la durée de trajet déjà prévue pour l'approche initiale (`mission.total`), sans nouveau coefficient de durée. À l'arrivée au village, les réservations des éclaireurs sont libérées et le prisonnier reste détenu.
- **Sauvegarde :** le choix tactique est conservé dans la sauvegarde/reprise.
- **Tests :** les tests vérifient les trois choix, le rejet des choix invalides ou répétés, l'arrivée et l'attente de décision, la retraite avec libération des éclaireurs, l'affichage sur la carte et la persistance du choix.
- **Suite complète sur le commit testé** `024268a236578876db8d5612864f7c7e598cc55a` : [GitHub Actions #51988476403](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51988476403) — **366 tests réussis, 0 échec, 0 ignoré**.
- **Limite volontaire :** le classeur précise que la réussite dépend des compétences, de la préparation, des animaux et de la sécurité adverse, mais les recherches dans les versions Maj70/Maj72 n'ont pas retrouvé de coefficients numériques détaillés. Le résolveur final probabiliste (succès/échec gradué, retour/libération du captif) reste à raccorder. Aucune probabilité ni pénalité de fatigue/blessure n'a été inventée.
- **Gouvernance :** Bloc 1 uniquement ; Bloc 2 fermé. Aucun coût économique validé modifié. Aucun fichier XLSX ni pourcentage officiel modifié. Aucune dépense ni activation de facturation. Aucun statut Render LIVE ni test physique iPhone/Safari revendiqué.
- **Suite :** retrouver la formule validée de résolution du sauvetage dans les archives du projet ou formaliser explicitement ses coefficients avant d'implémenter le jet final. Vérifier ensuite que les IA utilisent le même résolveur et les mêmes choix.




## V334 — préparation vérifiable du résolveur de sauvetage · 26 décembre 2026

- **Code :** ajout de `buildRescueAssessment` dans `engine.js`. La fonction vérifie la mission et le captif, contrôle les réservations d'éclaireurs et expose les compétences, fatigue, santé, tactique, sécurité adverse, animal assigné et préparation.
- **Prudence de conception :** aucun jet de réussite ni coefficient n'est inventé. Les valeurs de sécurité inconnues restent nulles et sont signalées dans `missingFactors`. L'évaluation est en lecture seule.
- **Tests ajoutés :** `prisoner_rescue_assessment.test.js`, quatre scénarios (facteurs, état prématuré, captif absent, réservation invalide sans mutation).
- **Fichiers modifiés :** `engine.js`, `prisoner_rescue_assessment.test.js`, `SUIVI/AVANCEMENT_HORAIRE.md`, `LIVRAISON_BLOC1_V334_2026-12-26.md`.
- **Tests :** suite complète GitHub Actions sur le commit exact `c9c72626916f928cd77c28d6a5bed1cec50e96e2` : [run #51991014888](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51991014888) — **370 réussis, 0 échec, 0 ignoré**. Les workflows ciblés provisions animales (#51991014955), identité animale (#51991015007) et recherche active (#51991014876) sont aussi en succès sur ce commit. Journaux complets et artefact `bloc1-full-test-log` disponibles.
- **Suivi officiel :** aucun statut ni pourcentage modifié. Bloc 1 uniquement ; Bloc 2 fermé. Aucun coût économique, paiement ou facturation modifié.
- **Suite :** raccorder l'évaluation commune au résolveur final après validation des coefficients, puis réutiliser le même calcul pour les IA.


## V335 — résolution et retour des missions de sauvetage · 26 décembre 2026

- **Moteur :** ajout d'un résolveur commun réutilisable avec trois issues (réussite, réussite partielle, échec) et une chance bornée à partir des facteurs déjà relevés. Les coefficients sont explicitement provisoires et non validés.
- **Retour :** le captif ne rejoint le village qu'au retour de l'équipe. Si le logement est devenu complet, les éclaireurs rentrent et sont libérés; l'accueil du captif attend une place disponible.
- **Interface :** ajout du bouton de résolution après la décision de patrouille, de l'affichage du résultat et de la reprise d'accueil après construction d'un logement.
- **Tests ajoutés :** 7 tests moteur et 2 tests de contrat interface. Une première exécution a détecté une erreur de syntaxe du rendu Diplomatie; correction livrée, puis nouvelle exécution complète réussie sur le commit exact `9de600d9128e7e9ed00bcbaa90760b5415e69b87` : [GitHub Actions #51995945807](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51995945807) — **383 réussis, 0 échec, 0 ignoré**. Les workflows ciblés provisions animales (#51995945720), recherche active (#51995945698) et régressions affectations/repos (#51995945692) sont aussi en succès.
- **Fichiers :** `engine.js`, `index.html`, `prisoner_rescue_resolution.test.js`, `prisoner_rescue_ui_contract.test.js`, présent suivi et livraison V335.
- **Suite :** raccorder les décisions autonomes des deux factions IA au même résolveur, puis calibrer les coefficients sur des campagnes multi-graines.
- **Suivi officiel :** aucun statut ni pourcentage modifié; Bloc 2 fermé. Aucun coût, paiement ou facturation modifié.


## V336 — sécurisation de la cible des missions de sauvetage · 26 décembre 2026

- **Correction moteur :** `buildRescueAssessment` refuse désormais une résolution si la faction passée au résolveur ne correspond pas à `mission.targetFaction`. Cela empêche de libérer un captif homonyme depuis la mauvaise communauté.
- **Test ajouté :** `prisoner_rescue_resolution.test.js` vérifie le rejet et l'absence totale de mutation de l'état.
- **Fichiers modifiés :** `engine.js`, `prisoner_rescue_resolution.test.js`, présent suivi.
- **Validation :** commit de code `dc9699cc7e31b0746b54329d1844bd18af451d03`. Le workflow complet est déclenché par le changement de `engine.js`; résultat à vérifier sur ce commit avant de déclarer la tâche validée.
- **Périmètre :** Bloc 1 uniquement. Aucun pourcentage modifié. Bloc 2 reste fermé. Aucun coût, paramètre de paiement ou facturation touché.
- **Prochaine tâche :** vérifier l'autonomie des décisions de sauvetage des factions IA et leur compatibilité avec les règles de détention, puis tester des campagnes multi-graines sans modifier les coefficients provisoires sans validation.
## V337 — validation multi-factions des sauvetages autonomes · 26 décembre 2026

- **Scénario :** nouvelle simulation de campagne sur 12 graines déterministes, avec les trois factions IA (bleue, noire et amazones) qui détiennent chacune un habitant d'une autre faction.
- **Contrôles :** lancement autonome, résolution via le moteur commun, retour du captif dans sa communauté, préservation de la santé et de la fatigue, absence de doublon d'identité et libération des éclaireurs.
- **Fichier ajouté :** `ai_rescue_multi_seed.test.js`.
- **Premier passage :** 393/394 tests ; l'unique échec venait du jeu de données du test, qui comptait 30 habitants après restitution mais attendait 27. Le scénario a été corrigé pour retirer explicitement les trois captifs de leurs villages avant de les placer en détention.
- **Validation finale :** [GitHub Actions #51997284469](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51997284469), commit exact `7ab748f15096f03a0b3add6326ac236b86aa437e` — **394 tests réussis, 0 échec, 0 ignoré**. Node.js 22 sur GitHub Actions ; journal complet conservé dans l'artefact `bloc1-full-test-log`.
- **Suivi officiel :** aucun pourcentage ni statut global modifié. Les coefficients de réussite des sauvetages restent provisoires et non validés. Bloc 1 uniquement ; Bloc 2 fermé. Aucune dépense ni modification de paiement.
- **Prochain travail :** tester les sauvetages autonomes sur des campagnes longues où les factions peuvent subir simultanément pénuries alimentaires, blessures et logements saturés, sans toucher aux coefficients non validés.


## V338 — résistance des sauvetages IA aux pénuries et aux blessures · 26 décembre 2026

- **Périmètre :** Bloc 1 uniquement. Ajout du test d'intégration `ai_rescue_economy_stress.test.js`, sans modification du moteur ni des règles économiques.
- **Prérequis de départ :** vérification du refus de lancer un sauvetage lorsque la réserve de nourriture est insuffisante, lorsque le logement est saturé ou lorsque les éclaireurs disponibles sont blessés/épuisés. Les ressources, les réservations et la détention doivent rester inchangées après un refus.
- **Retour d'une mission :** scénario combinant nourriture à zéro, éclaireurs blessés et épuisés, et logement complet au retour. L'équipe est libérée, le captif reste détenu tant qu'il n'y a pas de place, puis rejoint son village dès qu'un logement se libère.
- **Répétabilité :** 24 graines déterministes contrôlent l'absence de départ et l'absence de mutation quand les prérequis échouent.
- **Validation complète :** GitHub Actions [run #51999343796](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51999343796), commit exact `6485df1c8c3f20c50aa6ad7d48ab86dcba7b244f` — **399 tests réussis, 0 échec, 0 ignoré** avec Node.js 22. Le journal complet est conservé dans l'artefact `bloc1-full-test-log`.
- **Conclusion :** les cinq nouveaux tests passent. Aucun défaut moteur n'a été révélé ; aucune modification de code de production, de coefficient de sauvetage ou de règle économique n'est justifiée par ce contrôle.
- **Suivi officiel :** aucun statut ni pourcentage global modifié ; aucune tâche du classeur n'est clôturée par ce seul ajout de couverture de test. Bloc 2 reste fermé. Aucune dépense ni activation de facturation.
- **Suite :** poursuivre l'audit des effets économiques et sanitaires pendant les missions longues, puis vérifier les transitions de sauvegarde/reprise d'une mission de sauvetage en cours et en attente de logement.


## V339 — sauvegarde et reprise des missions de sauvetage · 26 décembre 2026

- **État initial vérifié :** branche `develop/bloc1-v136`, dernier commit avant cette livraison `f49e52846816f6bdee2db7d274025d33cd30f93e`. Continuité V338 relue ; priorité confirmée : sauvegarde/reprise des missions en cours et en attente de logement.
- **Test ajouté :** `save_rescue_mission_roundtrip_three_factions.test.js`.
- **Couverture :** pour les trois civilisations (`blue`, `black`, `girls`), le test construit une mission de sauvetage dans chacun des états `travelling`, `awaiting_patrol_decision`, `returning` et `awaiting_housing`. Il vérifie la sauvegarde, le chargement, les identifiants de captif et de faction cible, les données de résolution, les réservations d'éclaireurs, puis un second checkpoint et une seconde reprise sans perte d'état.
- **Fichier modifié :** ajout de `save_rescue_mission_roundtrip_three_factions.test.js`. Aucun changement du moteur ni des règles économiques : la sérialisation JSON générique existante est réutilisée et testée.
- **Tests :** workflow complet GitHub Actions #52003757865, commit exact `9b2d2e3ef524a581dd34c5de0479a2425c89e5e4`, Node.js 22. **Résultat en attente** au moment de cette mise à jour ; ne pas considérer la livraison validée avant lecture du statut final et du journal.
- **Suivi officiel :** aucun pourcentage ni statut global modifié. Bloc 1 uniquement ; Bloc 2 fermé. Aucun coût, paramètre de paiement ou facturation touché.
- **Suite :** selon le résultat CI, corriger toute anomalie puis étendre les tests à la reprise effective des transitions de mission après chargement, pas seulement à la conservation des données.


## V340 — reprise effective du trajet après rechargement · 26 décembre 2026

- **État initial :** branche publiée `develop/bloc1-v136` vérifiée ; tête avant travail `1837a565977ddb239674c917e36b287271c43181`. Continuité V338–V339 relue. Le run V339 #52003757865 est confirmé en succès sur le commit exact `9b2d2e3ef524a581dd34c5de0479a2425c89e5e4` : 400 tests réussis, 0 échec, 0 ignoré (Node.js 22).
- **Travail concret :** extension de `save_rescue_mission_roundtrip_three_factions.test.js` pour ne plus vérifier seulement la conservation des données. Après sauvegarde et rechargement, la mission voyage réellement deux mois et passe de `travelling` à `awaiting_patrol_decision`.
- **Couverture :** trois civilisations ; chaque test utilise une faction détentrice distincte de la faction sauveteuse. Contrôle du mois d'arrivée, du maintien des réservations des deux éclaireurs et de l'intégrité de la main-d'œuvre.
- **Fichier modifié :** `save_rescue_mission_roundtrip_three_factions.test.js`. Aucun changement du moteur ni des règles économiques.
- **Commit de test :** `c228d912c41b7d84492b1695407a7bb3fd12c905`.
- **Validation :** workflow complet [#52010847548](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52010847548) terminé en succès sur le commit exact `c228d912c41b7d84492b1695407a7bb3fd12c905` ; checkout et installation Node.js 22 réussis ; journal relu : **401 tests réussis, 0 échec, 0 ignoré**. Le nouveau scénario de reprise du trajet est inclus dans la suite complète.
- **Suivi officiel :** aucun pourcentage ni statut global modifié. Bloc 1 uniquement ; Bloc 2 fermé. Aucun coût, paramètre de paiement ou facturation touché.
- **Suite :** après résultat CI, corriger toute anomalie éventuelle, puis couvrir la reprise effective de la décision de patrouille, de la résolution et du retour avec attente de logement.


## V341 — reprise complète du sauvetage après sauvegardes intermédiaires · 26 décembre 2026

- **État initial :** dépôt public confirmé ; branche de travail publiée `develop/bloc1-v136`. Suivi V340 et livraison V340 relus. V340 documente 401 tests réussis sur le commit `c228d912c41b7d84492b1695407a7bb3fd12c905`.
- **Travail concret :** extension de `save_rescue_mission_roundtrip_three_factions.test.js` avec un scénario de bout en bout pour les trois civilisations. Après rechargement, le scénario choisit une tactique de patrouille, résout le sauvetage, sauvegarde/recharge le trajet retour, force un logement complet, vérifie que les éclaireurs sont libérés tandis que le captif reste détenu, sauvegarde/recharge l'attente, puis libère le captif après rétablissement d'une place.
- **Fichier modifié :** `save_rescue_mission_roundtrip_three_factions.test.js`. Aucun changement du moteur, des règles économiques ou des coefficients.
- **Commit de test :** `59ca8748e0787c238dc3fa597bc5c7f7b67ac2c7`.
- **CI :** GitHub Actions run [#52017504932](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52017504932), workflow « Bloc 1 — full repository test suite », sur le commit exact ci-dessus. Checkout exact réussi et Node.js 22 installé. Au moment de cette entrée, l'étape « Run every repository test file » est encore en cours ; aucun résultat final ni nombre de tests n'est revendiqué. La livraison reste à confirmer jusqu'à lecture du statut final et du journal.
- **Avancement métier :** aucun statut ni pourcentage modifié. Bloc 1 uniquement ; Bloc 2 fermé.
- **Gouvernance :** aucun coût ou coefficient validé modifié ; aucune dépense, activation de facturation ou modification des paramètres de paiement.
- **Prochaine action :** lire le résultat final et le journal du run #52017504932. En cas d'échec, corriger le scénario, publier la correction et relancer la suite complète ; en cas de succès, conserver la preuve et poursuivre l'audit des autres issues du sauvetage après reprise.


## V342 — correction de l'intégrité de mission pendant l'attente de logement · 26 décembre 2026

- **Contrôle de départ :** branche publiée `develop/bloc1-v136` confirmée. Suivi historique relu. Le run V341 [#52017504932](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52017504932) est terminé en échec sur le commit de test `59ca8748e0787c238dc3fa597bc5c7f7b67ac2c7` : **401 réussis, 1 échec, 0 ignoré**.
- **Cause identifiée dans le journal :** le scénario révélait une incohérence réelle. Lorsque le sauvetage arrivait au village complet, le moteur libérait bien les éclaireurs mais conservait leurs index dans `mission.team`. L'audit d'intégrité considérait alors que la mission réservait encore ces personnages, et refusait la sauvegarde avec `invalid_workforce_reservations`.
- **Correction moteur publiée :** dans le passage vers `awaiting_housing`, le moteur libère l'équipe et vide désormais `mission.team`. Les éclaireurs sont disponibles et la mission conserve son captif en attente ; l'état peut être sauvegardé sans fausse réservation.
- **Test renforcé :** assertion explicite que `mission.team` est vide lorsque les éclaireurs sont libérés ; message d'échec enrichi pour afficher le motif exact d'une sauvegarde refusée.
- **Fichiers modifiés :** `engine.js`, `save_rescue_mission_roundtrip_three_factions.test.js`.
- **Commits :** moteur `7878fa9fa430a54c44772da75869b472c27b0b93` ; test `8520c3e1520819453b051b9c0d2c713d10e20b31`.
- **Revalidation ciblée :** workflows identité animale [#52017824071](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52017824071) et provisions animales [#52017824162](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52017824162) terminés en succès sur le commit moteur. Les workflows de régression mensuelle, affectations/repos et recherche active ont été lancés également.
- **Suite complète :** run [#52017832988](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52017832988), déclenché sur le commit final de test `8520c3e1520819453b051b9c0d2c713d10e20b31`. Au moment de cette entrée, le job a commencé mais le résultat final n'est pas encore disponible. Aucun succès global n'est revendiqué.
- **Avancement métier :** pourcentage et registre inchangés ; aucune tâche métier clôturée par anticipation. Bloc 1 uniquement ; Bloc 2 fermé.
- **Gouvernance :** aucun seuil, coût ou coefficient économique validé modifié. Aucune dépense, facturation ou modification de paiement.
- **Prochaine action :** lire le résultat et les journaux du run #52017832988 ; si un nouvel échec survient, corriger avant toute clôture.


## V343 — attente de logement prolongée et retour exactement une fois · 26 décembre 2026

- **État initial vérifié :** branche publiée develop/bloc1-v136. La suite complète du run [#52017832988](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52017832988) est terminée en succès sur le commit de code/test 8520c3e1520819453b051b9c0d2c713d10e20b31 : **402 tests réussis, 0 échec, 0 ignoré** (Node.js 22). Les contrôles ciblés identité animale, provisions animales, identité mensuelle, anciennes régressions et recherche active sont également terminés en succès.
- **Travail concret :** ajout dans save_rescue_mission_roundtrip_three_factions.test.js d'un scénario qui maintient un captif en attente de logement pendant quatre mois successifs, avec sauvegarde et rechargement à chaque mois, pour chacune des trois civilisations.
- **Vérifications ajoutées :** le captif reste chez la faction détentrice tant que le village est complet ; aucun habitant en double n'apparaît ; l'équipe de sauvetage reste libérée ; l'audit de main-d'œuvre reste propre ; après libération d'une place, le captif revient une seule fois et une seconde tentative de retour est refusée.
- **Commit de test :** 044a57bb21d4124f3af33033c5f9d001b16187d6.
- **Validation de cette nouvelle extension :** le commit est publié sur la branche. La recherche GitHub des exécutions associées à ce commit n'a pas encore retourné de workflow ; le scénario ajouté n'est donc pas encore déclaré validé. Le résultat 402/402 ci-dessus concerne le commit précédent et ne couvre pas ce nouveau scénario.
- **Avancement métier :** aucun pourcentage ni statut global modifié. Bloc 1 uniquement ; Bloc 2 non commencé.
- **Gouvernance :** aucun changement du moteur, des règles, coûts ou coefficients validés. Aucune dépense, activation de facturation ou modification des moyens de paiement.
- **Suite immédiate :** faire exécuter ce nouveau test dans la suite complète dès qu'un workflow est disponible, lire le résultat réel et corriger toute anomalie avant de le considérer terminé.


## V344 — validation du retour après attente prolongée · 26 décembre 2026

- **État réel :** branche develop/bloc1-v136 vérifiée. Le commit de test 044a57bb21d4124f3af33033c5f9d001b16187d6 est bien suivi du workflow GitHub Actions [#52018293678](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52018293678), job full-node-test-suite terminé en succès. Le journal de ce job indique **403 tests, 403 réussis, 0 échec, 0 ignoré** sous Node.js 22. Le workflow utilise l'étape « Checkout exact branch commit » ; le run est associé au commit de test ci-dessus.
- **Vérification précédente :** la suite sur le commit moteur/test 8520c3e1520819453b051b9c0d2c713d10e20b31 avait 402/402 tests réussis. Le nouveau test V343 est donc inclus dans le passage à 403 tests réussis.
- **Scénario validé :** pour chacune des trois civilisations, quatre cycles successifs d'attente de logement avec sauvegarde/rechargement ; captif toujours détenu pendant l'attente, équipe libérée, aucune duplication, audit de main-d'œuvre propre ; retour unique après libération d'une place.
- **Fichier de test ajouté :** save_rescue_mission_roundtrip_three_factions.test.js. Commit : 044a57bb21d4124f3af33033c5f9d001b16187d6. Aucun changement moteur dans cette livraison.
- **État de progression :** aucun pourcentage modifié ; une couverture de régression est terminée et vérifiée, mais cela ne clôt pas le Bloc 1. Bloc 2 reste fermé.
- **Prochaine tâche :** étendre les tests aux interactions entre plusieurs missions de sauvetage simultanées et vérifier qu'une même personne ou un même captif ne peut être engagé deux fois.
- **Gouvernance :** aucun changement de règles, coûts ou coefficients validés ; aucune dépense, activation de facturation ou modification des paiements.


## V345 — édition non destructive des traits de personnalité · 26 décembre 2026

- **État initial vérifié :** dépôt arnorafter/jeu-schtroumpfs ; branche publiée develop/bloc1-v136 confirmée. Suivi historique jusqu'à V344, moteur, interface et conception V245 relus. La conception V245 rappelle de ne pas activer de coûts/durées/bonus de recherche non validés ; cette livraison n'en modifie aucun.
- **Problème concret repéré dans l'interface :** l'éditeur de traits des habitants utilisait une liste à sélection unique et remplaçait tout le tableau traits par le seul trait choisi. Les profils ayant plusieurs traits perdaient donc leurs autres traits à chaque modification.
- **Fonctionnalité corrigée :** l'onglet Habitants propose désormais une liste de cases à cocher. Ajouter un trait conserve les traits existants ; décocher un trait retire uniquement celui-ci ; un même trait ne peut pas être ajouté deux fois. L'affichage indique le nombre de traits.
- **Fichiers modifiés :** index.html ; ajout de resident_trait_editor.test.js avec deux tests de contrat sur l'éditeur et la conservation des traits.
- **Commits :** interface b97a795bf8c0182f234c15acbd0dcc0b43f9daed ; tests 7ee320d0d7afe356229520b460f639d91d3a1622.
- **Vérifications effectuées sur le code publié :** compilation syntaxique du script JavaScript intégré à index.html réussie ; exécution isolée de la fonction réelle extraite du fichier : ajout d'un trait sans perte des deux traits précédents, retrait ciblé sans perte des autres, absence de doublon — 4 contrôles réussis.
- **Limite de validation :** aucune exécution GitHub Actions n'a été retournée pour le commit de test, ni pour l'événement push ni pour l'événement par défaut. Le nouveau fichier resident_trait_editor.test.js n'a donc pas encore été exécuté par la suite Node.js du dépôt. Ne pas annoncer la suite complète comme verte pour cette livraison ; relancer via le workflow existant dès qu'une exécution est disponible.
- **Avancement métier :** aucun pourcentage modifié. Bloc 1 uniquement ; Bloc 2 non commencé.
- **Gouvernance :** aucune règle économique, formule, coefficient, coût ou sauvegarde modifiés ; aucune dépense, facturation ou paramètre de paiement touché.
- **Prochain travail :** valider le test automatisé sur GitHub Actions, puis développer une fonctionnalité métier Bloc 1 en s'appuyant strictement sur les décisions déjà validées, plutôt que multiplier les tests sans livraison jouable.


## V346 — traits de personnalité sans cumul involontaire · 27 décembre 2026

- **État initial :** branche publiée `develop/bloc1-v136` vérifiée ; continuité V245 et suivi V345 relus. La suite GitHub Actions [#52019947111](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52019947111) a terminé en succès sur le commit exact `7ee320d0d7afe356229520b460f639d91d3a1622` : **405/405 tests réussis, 0 échec, 0 ignoré**. Le journal confirme le checkout du SHA et Node.js 22.
- **Défaut métier corrigé :** si une ancienne sauvegarde contient plusieurs copies d'un même trait, le moteur additionnait plusieurs fois son bonus de travail. Les alias français et anglais d'un même trait pouvaient également être cumulés.
- **Correction moteur :** `personWorkFactor` applique maintenant chaque trait canonique une seule fois. Les traits réellement différents continuent de produire leurs effets respectifs ; aucun coefficient ni effet individuel n'a été modifié.
- **Tests ajoutés :** `personality_trait_effects.test.js` couvre les doublons, les alias français/anglais et le cumul légitime de deux traits distincts.
- **Commits :** moteur [874c4f452dbac6732b3c16a0d7900e90c63f69fa](https://github.com/arnorafter/jeu-schtroumpfs/commit/874c4f452dbac6732b3c16a0d7900e90c63f69fa) ; tests [81c0e7130bf5f426d7a34e6df1d3dedae1496d04](https://github.com/arnorafter/jeu-schtroumpfs/commit/81c0e7130bf5f426d7a34e6df1d3dedae1496d04).
- **Validation :** le workflow de la suite complète n'est pas encore apparu pour le commit de tests au moment de ce relevé. La correction est publiée mais reste en attente de validation CI ; aucun succès de test n'est revendiqué pour V346.
- **Fichiers modifiés :** `engine.js`, `personality_trait_effects.test.js`, présent suivi.
- **Avancement métier :** pourcentage inchangé ; cette correction de cohérence ne clôt pas une tâche métier du registre. Bloc 1 uniquement ; Bloc 2 non commencé.
- **Gouvernance :** aucune règle économique, coût, durée, coefficient validé, sauvegarde ou paramètre de paiement modifié. Aucune dépense ni activation de facturation.
- **Prochaine action :** récupérer le résultat et les journaux CI du SHA exact des tests V346, corriger toute régression, puis poursuivre une fonctionnalité concrète des personnages/économie.


## V356 — vérifier le plafond avec une population déclarée différente du registre · 27 décembre 2026

- **État réel au démarrage :** dépôt public confirmé ; branche de travail publiée `develop/bloc1-v136`. Le registre V355 et le moteur `engine.js` ont été relus. La V355 rapporte une suite complète verte sur le commit `ef1caa158069ba5fa943fd92ba69f003725b45a8` (422/422), mais ce résultat ne valide pas les changements de cette exécution.
- **Tâche Bloc 1 :** compléter la couverture du plafond de main-d'œuvre lorsque la population déclarée (`actor.pop`) diffère du nombre de fiches de résidents. Cette distinction est importante : le plafond validé est calculé sur la population du village, et non sur la taille du tableau `people`.
- **Test ajouté :** dans `workforce_capacity_consistency.test.js`, nouveau scénario couvrant `pop = 5` avec 10 fiches : trois affectations manuelles maximum, trois travailleurs mensuels maximum, et réservation d'expédition respectant les trois places totales dont une déjà occupée.
- **Fichier modifié :** `workforce_capacity_consistency.test.js` — commit `85094417be5d1d1ae441840ca9eb705fd1efca2d`.
- **Résultat de validation :** le commit est bien créé sur `develop/bloc1-v136`. La recherche des exécutions Actions pour ce SHA et l'événement `push` ne retourne aucune exécution. L'outil GitHub disponible ne propose pas de déclenchement manuel (`workflow_dispatch`) ; aucun résultat CI ni journal n'est donc disponible pour ce nouveau commit. Le test n'est pas déclaré réussi et V356 reste en attente de validation. Le code moteur n'a pas été modifié.
- **Pourcentage :** inchangé. Aucun avancement pondéré n'est revendiqué tant que le nouveau test n'a pas été exécuté et vérifié.
- **Prochaine étape :** faire exécuter le workflow complet sur `85094417be5d1d1ae441840ca9eb705fd1efca2d`, contrôler le SHA réellement testé et le journal ; corriger toute régression avant clôture. Bloc 1 uniquement ; Bloc 2 non commencé. Aucun coût, facturation ni paramètre de paiement touché.

## V358 — refuser les alias animaux historiques ambigus · 27 décembre 2026

- **État réel au démarrage :** dépôt public confirmé. Branche publiée develop/bloc1-v136 ; tête vérifiée avant modification : 176d4ca1dae177f4205cc7199c29831d88885f23. La livraison V357 et les contrats de réservation animale ont été relus.
- **Anomalie reproduite par inspection du moteur :** la migration vérifiait l'unicité d'un alias au premier passage, mais le second passage pouvait réécrire mission.animalId en parcourant les animaux. Deux animaux partageant le même ancien animalId pouvaient se disputer la réservation ; le résultat dépendait de l'ordre du tableau.
- **Correction moteur :** avant toute réparation depuis le côté animal, tous les alias stables de la fiche doivent être uniques dans la collection. Lorsqu'une mission référence déjà un alias, le moteur vérifie aussi qu'un seul animal correspond exactement à cet alias. Les cas ambigus ne sont jamais normalisés arbitrairement ; ils restent rejetés par l'audit d'intégrité des sauvegardes.
- **Tests ajoutés :** deux scénarios dans animal_mission_duplicate_identity_contract.test.js : collision d'alias avec réservation portée par les animaux ; collision d'alias avec réservation portée par la mission. Les deux vérifient le refus de chargement au lieu d'attribuer la réservation à un animal choisi par ordre de parcours.
- **Fichiers modifiés :** engine.js (commit https://github.com/arnorafter/jeu-schtroumpfs/commit/ac1be5b47d4fa3e50a42e0d1c6ecc0a4f38c5a19) ; animal_mission_duplicate_identity_contract.test.js (commits https://github.com/arnorafter/jeu-schtroumpfs/commit/2fe02e9a822866d38af0ef3ccc964e3930bcd911 et https://github.com/arnorafter/jeu-schtroumpfs/commit/f7b9b418c09acd97a73a4f323d345010244f5393).
- **Tests ciblés :** workflow identité animale #52101880912 SUCCESS sur le commit exact f7b9b418c09acd97a73a4f323d345010244f5393 : 17/17 réussis, 0 échec, 0 ignoré. Le premier passage sur 2fe02e9a avait révélé une assertion de test trop spécifique sur le code d'erreur ; elle a été corrigée pour vérifier le rejet et un diagnostic sans imposer un sous-code non garanti.
- **Validation complémentaire :** workflow affectations/repos sur le commit moteur ac1be5b4 #52101820320 SUCCESS : 249/249. La suite complète sur f7b9b418 #52101880906 était encore en cours au moment de cette entrée ; son résultat final doit être récupéré avant de considérer V358 comme entièrement validée.
- **Prochaine étape :** récupérer le statut final et le journal complet de la suite sur f7b9b418, corriger toute régression éventuelle, puis poursuivre l'audit des collisions d'identifiants dans les anciennes sauvegardes sans modifier les règles économiques ou le plafond de travail.
- **Avancement métier :** aucun pourcentage modifié avant validation complète. Bloc 1 uniquement ; Bloc 2 fermé. Aucun coût, facturation ni paramètre de paiement touché.

### Validation finale V358 — 27 décembre 2026

- Suite complète [#52101880906](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52101880906) : SUCCESS sur le commit exact f7b9b418c09acd97a73a4f323d345010244f5393 ; checkout confirmé dans le journal ; **426/426 réussis, 0 échec, 0 ignoré**.
- Régressions ciblées affectations/repos [#52101880956](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52101880956) : SUCCESS sur le même commit ; **251/251 réussis, 0 échec, 0 ignoré**.
- Contrat identité animale [#52101880912](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52101880912) : SUCCESS sur le même commit ; **17/17 réussis, 0 échec, 0 ignoré**.
- Les trois workflows ont terminé SUCCESS. L'échec initial de test sur 2fe02e9a est corrigé et ne subsiste pas sur le commit final testé.
- V358 est donc validée techniquement. Le pourcentage général du Bloc 1 reste inchangé : aucune tâche de suivi ni aucun dénominateur n'a été recalculé dans cette livraison.

## V359 — quarantaine des collisions entre identifiants canoniques et historiques · 27 décembre 2026

- **État réel :** dépôt public et branche publiée `develop/bloc1-v136` confirmés. Le suivi V357 a été relu. La livraison V358 existe dans l'historique GitHub, mais son journal V357 consulté au démarrage ne contenait pas cette entrée ; les résultats annoncés précédemment doivent donc être distingués des preuves réellement récupérées pendant cette exécution.
- **Anomalie constatée dans `careAnimals` :** le comptage ne portait que sur `id ?? animalId`. Une collision croisée — par exemple l'identifiant canonique d'un animal égal à l'ancien alias d'un autre — échappait au contrôle de soins. Les deux animaux pouvaient donc rester disponibles et recevoir des soins, alors que les fonctions de réservation détectent déjà plusieurs correspondances.
- **Correction moteur publiée :** le contrôle compte désormais chaque identifiant non vide (`id` et `animalId`) et met en quarantaine tout animal dont au moins une clé est partagée. Les autres animaux continuent à recevoir leurs soins normalement.
- **Tests ajoutés :** `animal_identity_cross_alias_care.test.js` couvre une collision entre le `id` d'un animal et le `animalId` d'un autre, ainsi qu'un alias historique partagé ; il vérifie aussi qu'un troisième animal non concerné reste soigné.
- **Fichiers modifiés :** `engine.js` et `animal_identity_cross_alias_care.test.js`.
- **Commits :** test `0f88188abaed8f3d0bcf6f1d6f4cc2b72fa7c93b` ; correction moteur `e85d0a1ab9daad2f2b0f7dc3d8b7165872732082`.
- **Validation :** sur le commit moteur exact `e85d0a1ab9daad2f2b0f7dc3d8b7165872732082`, les workflows ciblés provisions animales (#52108260155), identité mensuelle (#52108260265), recherche active (#52108260246), affectations/repos (#52108260245) et identité animale (#52108260237) sont maintenant tous terminés SUCCESS. Les jobs et étapes de validation sont terminés sans erreur. La suite complète sur ce même commit (#52108260248) est encore en cours au dernier contrôle. La suite lancée trop tôt sur le commit intermédiaire de test `0f88188abaed8f3d0bcf6f1d6f4cc2b72fa7c93b` a échoué sur les deux nouveaux cas, car le moteur corrigé n'était pas encore dans ce commit ; ce résultat n'est pas présenté comme validation finale. `e85d0a1ab9daad2f2b0f7dc3d8b7165872732082`. Au moment de cette entrée, ils sont encore en cours ; la suite complète observée sur le commit de test `0f88188abaed8f3d0bcf6f1d6f4cc2b72fa7c93b` est également en cours. Aucun résultat SUCCESS n'est revendiqué avant la fin des exécutions.
- **Prochaine étape :** récupérer le statut final et les journaux des workflows sur le commit moteur exact ; corriger toute régression et relancer la suite complète si nécessaire.
- **Avancement métier :** pourcentage inchangé, aucune tâche du classeur ni aucun dénominateur recalculé. Bloc 1 uniquement ; Bloc 2 fermé. Aucun coût, facturation ou paramètre de paiement touché.


## V374 — nom de faction Amazones · 27 décembre 2026
- **État de branche :** branche de travail publiée `develop/bloc1-v136` confirmée. Fichiers de continuité et V373 relus avant intervention.
- **Travail concret :** `index.html`, remplacement des trois libellés visibles « Village des filles » par « Schtroumpfs Amazones ». Identifiant technique `girls` conservé pour compatibilité des sauvegardes et du moteur.
- **Commit code :** `d9fce2485d16224a04e34d93ca88f7e95448f03d`.
- **Vérification :** trois occurrences attendues remplacées ; aucune règle économique ni donnée de partie modifiée. La recherche des exécutions Actions pour ce SHA et l'événement push ne renvoyait aucune exécution à l'heure du relevé. Tests automatisés/browser non revendiqués comme réussis.
- **Suivi :** rapport V374 ajouté. Pourcentage officiel inchangé. Bloc 1 uniquement ; Bloc 2 fermé. Aucun coût ni paramètre de paiement touché.
- **Prochain travail :** valider de bout en bout la première partie (affectation, production, chantier, mois, événement, sauvegarde/reprise) et corriger en priorité tout blocage empêchant réellement de jouer.

## V375 — guide de première partie et aide permanente · 27 décembre 2026
- **Retour joueur :** première prise en main jugée peu esthétique, peu intuitive et insuffisamment expliquée. Priorité produit réorientée vers l'ergonomie et l'accompagnement du joueur.
- **État vérifié :** dépôt `arnorafter/jeu-schtroumpfs`, branche `develop/bloc1-v136`. Tête avant code : `087c31b75885dd9f125ec2aa0cfce86f808c25a5`. README, consignes de déploiement, `index.html`, `engine.js`, suivi et rapport V374 relus.
- **Livraison visible :** `index.html` ajoute un bouton « Aide » permanent et un guide de première partie en cinq étapes : comprendre l'interface et les réserves ; affecter les habitants ; comprendre la production et l'entretien ; construire avec les bons matériaux et bâtisseurs ; terminer le mois et sauvegarder. Les raccourcis ouvrent les onglets correspondants. Guide adapté au mobile, réouvrable après démarrage et reprise de sauvegarde.
- **Commit code :** `628ac7b192b7870e807aaeee73c60e484b9c6029`. **Rapport :** `SUIVI/LIVRAISON_BLOC1_V375_2026-12-27.md`, commit `923bb03838f2c9fd8e9417309e15730066a5d692`.
- **Contrôles statiques :** bouton aide, fonction du guide, cinq étapes, navigation des raccourcis, conservation de la fermeture d'accueil et du branchement de sauvegarde vérifiés avant publication.
- **GitHub Actions sur le SHA exact du code** : régressions affectations/repos #52163469264 ; provisions animaux #52163469312 ; recherche active #52163469334 ; suite complète #52163469337. Les quatre étaient encore en cours au relevé ; aucun succès final n'est revendiqué. Tests navigateur réels non exécutés.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 fermé ; pourcentage officiel inchangé ; aucun coût, coefficient, paiement ou paramètre de facturation modifié.
- **Prochaine priorité :** tester l'expérience sur téléphone et PC ; clarifier directement les onglets Habitants, Construire et Explorer, puis vérifier le parcours faction → affectation → production → chantier → mois → événement → sauvegarde/reprise.

- **Retour CI V375 :** première suite complète sur `628ac7b192b7870e807aaeee73c60e484b9c6029` : 450/451. Le test `welcome_bubble.test.js` a détecté la disparition du contexte de voix factionnelles lorsque `showWelcome` est isolé sans charger le guide. Trois suites ciblées étaient SUCCESS sur ce SHA.
- **Correction :** commit `6fb6335ec323b2326815f89afc7725d161c223e5`, voix bleue/noire/Amazones et accueil de reprise restaurés ; l'application réelle ouvre le guide à la première partie, le test isolé conserve un accueil de repli compatible.
- **Relance CI sur SHA exact** `6fb6335ec323b2326815f89afc7725d161c223e5` : affectations/repos #52163580858 ; provisions animaux #52163580829 ; recherche active #52163580884 ; suite complète #52163580854. Encore queued/in_progress au dernier contrôle ; résultat final à récupérer avant validation de la livraison.


## V376 — introduction narrative et tutoriels contextuels · 27 décembre 2026
- **Retour joueur :** le jeu doit devenir un univers immersif et vivant, pas un tableau de gestion. L'accueil doit expliquer le monde, les trois peuples, les dangers et le but de l'aventure ; chaque nouvelle mécanique doit être expliquée la première fois qu'elle apparaît.
- **État vérifié :** dépôt `arnorafter/jeu-schtroumpfs`, branche `develop/bloc1-v136`, tête avant intervention `f3af4f749a05f821036a6687bd1b174b7f6df676`.
- **Livraison :** introduction scénarisée par le personnage-guide de la faction, présentant Schtroumpfs bleus, noirs et Amazones, la forêt, Gargamel, Azraël, les Cracoucass et l'objectif de développement/exploration/protection.
- **Tutoriels contextuels :** première ouverture des onglets Habitants, Construire, Explorer, Diplomatie et Recherche ; première construction par type ; première affectation par métier ; première expédition ; première recherche ; premier passage de mois. Le joueur valide l'explication avant que l'action reprenne ; les explications vues sont mémorisées dans la sauvegarde.
- **Commits :** code `da4bed732a07816ca5c6e3b90b1762dd0d7670ee` ; test dédié `26758328d05301f77437efaac8d576aa559b7d3d` ; rapport `SUIVI/LIVRAISON_BLOC1_V376_2026-12-27.md` ajouté.
- **Contrôles locaux du code :** script JavaScript syntaxiquement valide ; accueil isolé testé pour les trois factions ; comportement du tutoriel (pause, validation, mémorisation, non-répétition) simulé.
- **GitHub Actions sur le commit code :** suite complète, affectations/repos, provisions animales et recherche active : tous SUCCESS sur `da4bed732a07816ca5c6e3b90b1762dd0d7670ee`. Suite complète #52164634245 déclenchée après ajout du test dédié : encore en cours au relevé, résultat à confirmer.
- **À ne pas sur-vendre :** le village illustré animé, le laboratoire et la cantine comme bâtiments interactifs, et les voix audio françaises ne sont pas encore livrés. Cette intervention n'est pas la transformation visuelle finale.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 fermé ; pourcentage officiel inchangé ; aucun coût ni paramètre de facturation touché.
- **Priorité suivante :** faire évoluer l'écran du prototype vers un village illustré avec bâtiments visibles et interactifs, puis ajouter les dialogues audio et étendre les tutoriels aux événements, décisions et rencontres.

- **Résultat final confirmé :** la suite complète #52164634245 sur le commit `26758328d05301f77437efaac8d576aa559b7d3d` est SUCCESS ; les trois nouveaux tests de tutoriels contextuels sont validés avec les tests existants.


## V377 — village visuel interactif · 27 décembre 2026

- **État réel au démarrage :** branche `develop/bloc1-v136`, tête `983796518164bef0e95934764da539e312c80f80`. Relecture de l'application, du moteur et du suivi.
- **Travail concret :** transformation de la clairière du village en scène de petites constructions stylisées, avec chemins et reliefs ; huit lieux visibles et interactifs : maisons, cantine, potagers, réserves, atelier, laboratoire, infirmerie et tour de guet. Les états des bâtiments existants reflètent les données réelles de la sauvegarde. Chaque lieu déclenche une explication au premier clic et permet d'accéder à l'activité associée.
- **Fichiers :** `index.html`, `contextual_tutorials.test.js`.
- **Commits applicatifs :** `40b553af2bbe44dde0f18de453f85775d003202b` et `8196a6ee9d150d4a1bae7e5092caff298072d7af`. Test dédié final : `e8898aee99bdff649938e3c057305769e7e3e277`.
- **Tests :** la suite sur le commit intermédiaire `9b73eb11f3436a3d622ee4c620ae214b0a46a0f3` a détecté une erreur dans le test ajouté (fonction de rendu isolée mais non appelée), corrigée dans `e8898aee99bdff649938e3c057305769e7e3e277`. Sur le commit applicatif `8196a6ee9d150d4a1bae7e5092caff298072d7af`, provisions animales et recherche active SUCCESS ; affectations/repos et suite complète encore en cours au relevé. Suite complète sur le commit final du test encore en attente. Aucun succès global annoncé avant confirmation.
- **Limites explicites :** laboratoire visible mais son bâtiment physique n'est pas encore constructible ; les recherches restent dans l'onglet Recherche. Pas encore d'illustrations artistiques détaillées, d'animations de déplacement ni de voix audio françaises. Tests navigateur iPhone/PC et déploiement Render non vérifiés.
- **Avancement officiel :** inchangé, aucun pourcentage ni dénominateur modifié. Bloc 1 uniquement ; Bloc 2 fermé. Aucun coût ou paramètre de facturation touché.
- **Prochaine étape :** récupérer les résultats CI exacts, puis développer des Schtroumpfs animés dans la clairière et rendre la cantine et le laboratoire pleinement fonctionnels dans la simulation.


### V377 — compléments d'immersion et validation finale · 27 décembre 2026

- **Voix des personnages :** ajout d'un bouton « Écouter » sur l'accueil et les tutoriels de première découverte. La lecture utilise la synthèse vocale française du navigateur ; la hauteur varie selon le personnage (Schtroumpfette, Grand Schtroumpf, Schtroumpf à lunettes, etc.). Il s'agit de voix de synthèse locales disponibles sur l'appareil, pas de doublages officiels. Commit applicatif : `c8291bc21b9d4f8739df64bf379eb21d2f008c45`.
- **Vie du village :** légère animation de balancement sur les Schtroumpfs visibles dans la clairière. Commit de compatibilité des tests isolés : `2a30e51b9636cde73f51e232d8fdcb62b6d27ffd`.
- **Corrections vérifiées :** les essais CI intermédiaires ont révélé et permis de corriger les défauts de template littéral, de contexte `window` absent dans les tests isolés et de correspondance des clics sur les lieux.
- **Validation finale :** suite complète #52165712604 sur le commit exact `d5ae25eb93f3758b8bb19ecf5d176608f516766a` : **457/457 réussis, 0 échec, 0 ignoré**. Trois workflows ciblés (provisions animales, affectations/repos, recherche active) SUCCESS sur le commit applicatif `2a30e51b9636cde73f51e232d8fdcb62b6d27ffd`.
- **Déploiement :** Render confirme le commit `d5ae25eb93f3758b8bb19ecf5d176608f516766a` LIVE sur `https://jeu-schtroumpfs.onrender.com`. Le service reste lié à `develop/bloc1-v136` avec déploiement automatique existant ; aucune modification d'offre ou de facturation.
- **Limites maintenues :** les personnages ne se déplacent pas encore librement ; les voix ne sont pas des doublages officiels ; le laboratoire est visible mais pas encore constructible comme bâtiment physique. Pas de test manuel sur iPhone/PC.
- **Bloc 1 uniquement ; Bloc 2 non commencé ; pourcentage officiel inchangé.** Aucun coût, paiement ou paramètre de facturation touché.


## Contrôle horaire — 27 décembre 2026, 21:27

- Dépôt public confirmé : `arnorafter/jeu-schtroumpfs`; branche de travail publiée : `develop/bloc1-v136`.
- Tête réelle lue via Git refs : `b69a664c6166fbdd4e3d2dc10aa6d7525425d644`.
- Continuité relue : `README.md`, `SUIVI/AVANCEMENT_HORAIRE.md` (historique jusqu'à V377), rapport `SUIVI/LIVRAISON_BLOC1_V377_2026-12-27.md`. Le rapport V377 confirme les limites restantes : déplacements libres des personnages non livrés, laboratoire physique non constructible, essais réels iPhone/PC non réalisés.
- Contrôle CI du SHA exact de tête : aucun workflow push associé et aucun statut combiné publié au moment du contrôle. Les résultats V377 antérieurs ne sont pas extrapolés à cette tête.
- Les workflows existants ont été repérés dans `.github/workflows`, dont `full-suite.yml` et `bloc1-regressions.yml`. L'interface de connexion disponible ne fournit pas d'action de déclenchement manuel des workflows ; aucun lancement ni résultat de test n'est revendiqué.
- Aucun code n'a été modifié pendant ce contrôle : les fichiers applicatifs récupérés ne fournissent pas, à eux seuls, une base de test reproductible permettant de choisir une correction sans risquer de contredire le code effectivement à la tête. Aucun pourcentage n'est modifié.
- Bloc 1 uniquement ; Bloc 2 reste fermé. Aucun coût, paiement ou paramètre de facturation touché.
- Prochaine action : récupérer le code et les tests du commit de tête dans un environnement exécutable ou disposer du déclenchement Actions, puis traiter le parcours de première partie et valider sur le SHA exact.


## V378 — habitants visibles et animés dans la clairière · 27 décembre 2026

- **État réel au démarrage :** branche `develop/bloc1-v136`, tête `70cc0fe6de4aa50a06fc58579f720a606b7fab52`. Relecture de `README.md`, du suivi, de V377, de `index.html` et de `engine.js`.
- **Travail concret :** remplacement des pictogrammes anonymes par les vrais habitants de `state.people`, avec nom, métier effectif ou statut « En expédition ». Jusqu'à douze résidents sont affichés, avec compteur des habitants supplémentaires. Animation légère différenciée et respect de la préférence système de réduction des mouvements. Noms/métiers échappés pour sécuriser le HTML.
- **Fichiers modifiés :** `index.html`, `contextual_tutorials.test.js`. Aucun changement du moteur, de l'économie, des règles, des coûts ou du format de sauvegarde.
- **Défaut détecté puis corrigé :** le premier test de grande population a révélé que le compteur des habitants masqués utilisait la longueur de la chaîne HTML au lieu du nombre d'habitants visibles. Correction dans `a74f89ad226359ac583a96aafe5fcd2be097d921`.
- **Validation exacte sur SHA `a74f89ad226359ac583a96aafe5fcd2be097d921` :** suite complète #52167836967 SUCCESS, **459 réussis / 0 échec / 0 ignoré** ; affectations/repos #52167836875 SUCCESS ; provisions animales #52167836950 SUCCESS ; recherche active #52167836919 SUCCESS.
- **Déploiement :** Render confirme le commit `a74f89ad226359ac583a96aafe5fcd2be097d921` LIVE sur le site lié à `develop/bloc1-v136`.
- **Limites :** pas encore de déplacements libres entre bâtiments ni d'animations de travail propres à chaque métier ; pas de test manuel sur appareils iPhone/PC.
- **Prochaine priorité :** faire apparaître les activités réelles des habitants à la cantine, aux potagers et à l'atelier, puis relier leurs déplacements à ces lieux.
- **Bloc 1 uniquement ; Bloc 2 non commencé ; pourcentage officiel inchangé.** Aucun coût, paiement ou paramètre de facturation touché.


## V379 — correction de la fenêtre d’accueil mobile · 27 décembre 2026

- **État réel au démarrage :** branche `develop/bloc1-v136`, tête `1071f17f88195f115b78d662a6fe0e94d142a8d6`. Lecture de la continuité et du rapport V378 ; inspection de la capture iPhone et du code réel de `showWelcome()`.
- **Défaut reproduit dans le code :** la modale d'accueil était centrée sans hauteur maximale ni défilement, ce qui plaçait les boutons de sortie hors de la zone visible sur petit écran.
- **Correction concrète :** ajout d'un conteneur mobile défilant, gestion des zones de sécurité iOS, hauteur maximale basée sur `100dvh`, défilement tactile interne de la carte. Les boutons « Être accompagné » et « Entrer dans le village » sont conservés.
- **Fichiers modifiés :** `index.html`, `contextual_tutorials.test.js`. Aucun changement du moteur, de l'économie, des règles, des sauvegardes ou des coûts.
- **Validation :** suite complète #52168986730 sur SHA `0e1d32ba0abe0c752853ebf8b1785296fc5faaf0` : **460 réussis / 0 échec / 0 ignoré**. Le nouveau test mobile est passé.
- **Déploiement :** Render confirme le commit `0e1d32ba0abe0c752853ebf8b1785296fc5faaf0` LIVE.
- **Rapport détaillé :** `SUIVI/LIVRAISON_BLOC1_V379_2026-12-27.md`.
- **Vérification restante :** demander à l'utilisateur de recharger sur iPhone et de confirmer que la carte défile et que le bouton final est accessible ; aucun appareil physique n'a été piloté par cette exécution.
- **Bloc 1 uniquement ; Bloc 2 non commencé ; pourcentage officiel inchangé.** Aucun coût, paiement ou paramètre de facturation touché.


## V380 — actions d'accueil fixes et accessibles sur iPhone · 27 décembre 2026

- **Retour utilisateur :** la capture après V379 montrait toujours les boutons masqués par Safari. La première correction avait seulement rendu le contenu défilant, sans séparer le pied d'actions de la zone scrollable.
- **Correction réelle :** carte d'accueil limitée à `100svh` (repli `100vh`), disposition en colonne ; texte et actualités dans `.welcome-content` défilant ; trois actions sorties dans `.welcome-actions` fixe et pleine largeur sur mobile, cibles tactiles 44 px minimum.
- **Fichiers modifiés :** `index.html`, `contextual_tutorials.test.js`. Aucun changement du moteur, de l'économie, des règles ou des sauvegardes.
- **Validation :** suite complète #52170328125 sur SHA `3a4e9a91d6683a07c55bcbd0a4b068b80e64441c` : **460 réussis / 0 échec / 0 ignoré**. Le nouveau test de séparation du texte défilant et des actions fixes est passé.
- **Déploiement :** Render confirme le SHA `3a4e9a91d6683a07c55bcbd0a4b068b80e64441c` LIVE.
- **Rapport :** `SUIVI/LIVRAISON_BLOC1_V380_2026-12-27.md`.
- **Limite :** pas de contrôle direct de l'interface Safari sur l'appareil physique ; demander à l'utilisateur de rouvrir le site et vérifier que les boutons restent visibles pendant que le texte défile.
- **Bloc 1 uniquement ; Bloc 2 non commencé ; pourcentage officiel inchangé.** Aucun coût, paiement ou paramètre de facturation touché.


## V381 — mesure de la zone réellement visible de Safari iOS · 27 décembre 2026

- **Retour utilisateur :** la capture après V380 montrait encore la fenêtre sous la barre inférieure Safari ; les actions étaient invisibles. Les hauteurs CSS `100svh` / `100vh` ne correspondaient donc pas à la zone visible dans sa configuration.
- **Correction réelle :** lecture de `window.visualViewport.height` et `offsetTop` à l'ouverture, mise à jour des variables CSS de la modale lors des événements `resize` et `scroll` du viewport visuel, retrait des écouteurs à la fermeture. Le texte continue de défiler séparément des actions fixes.
- **Fichiers modifiés :** `index.html`, `contextual_tutorials.test.js`. Aucun changement du moteur, de l'économie, des règles ou des sauvegardes.
- **Validation :** suite complète #52171048948 sur SHA `1e3487c171ba86897f760bf462ea07cc214aa2ac` : **460 réussis / 0 échec**.
- **Déploiement :** Render confirme ce SHA LIVE.
- **Rapport :** `SUIVI/LIVRAISON_BLOC1_V381_2026-12-27.md`.
- **Limite :** aucune manipulation physique de l'iPhone ; le prochain retour utilisateur doit confirmer la géométrie réelle. Si le défaut persiste, mesurer les valeurs du viewport directement sur Safari au lieu de changer encore les hypothèses CSS.
- **Bloc 1 uniquement ; Bloc 2 non commencé ; pourcentage officiel inchangé.** Aucun coût, paiement ou paramètre de facturation touché.


## V382 — première scène en planche BD et narration vocale observable · 27 décembre 2026

- **Retour utilisateur :** l'interface actuelle ne correspond pas à l'ambition BD ; le bouton « Écouter » ne donne aucun résultat.
- **Scène :** remplacement de la grille de bâtiments par une première illustration SVG panoramique avec contours encrés, trame BD, sentier, arbres, bâtiments, deux personnages, bulle et huit hotspots interactifs. Les huit lieux conservent leurs actions existantes. Ce n'est qu'un premier socle visuel : pas encore une succession de planches richement illustrées.
- **Voix :** relance explicite de la synthèse vocale, reprise du moteur, choix d'une voix française si disponible, retours de statut démarrage/lecture/fin et message d'erreur visible. Statut accessible via `aria-live`.
- **Tests :** #52173267357 **461/461** ; #52173267351 SUCCESS ; #52173267353 SUCCESS ; #52173267385 SUCCESS. SHA applicatif `161812930e89dc449690e25f88d62766f7aa9c69`.
- **Déploiement :** Render confirme le SHA applicatif LIVE.
- **Rapport :** `SUIVI/LIVRAISON_BLOC1_V382_2026-12-27.md`.
- **Limite :** la synthèse vocale est testée par simulation, pas sur le haut-parleur de l'iPhone ; la prochaine ouverture doit permettre d'observer le statut et toute erreur. Pas de test visuel physique iPhone.
- **Bloc 1 uniquement ; Bloc 2 non commencé.** Aucune règle économique, donnée de sauvegarde ou mécanique moteur modifiée. Aucun coût ou changement de facturation.


## V383 — dialogues individuels dans la planche d'accueil · 28 décembre 2026

- **État vérifié au démarrage :** dépôt public ; branche `develop/bloc1-v136`, tête `5951734991d925ac2bf8d120250e659c718cf6af`. Continuité V374 et rapports V380–V382 relus. La scène V382 utilisait une synthèse vocale commune déclenchée depuis le bouton général, sans bouton individuel dans chaque case.
- **Modification applicative :** `index.html` ajoute un contrôle de lecture à chacune des cases Grand Schtroumpf, Schtroumpfette et Schtroumpf à lunettes. Une fonction commune sélectionne explicitement la réplique et le personnage avant d'appeler la synthèse vocale existante. `welcome_bubble.test.js` ajoute un test de contrat des trois contrôles.
- **Correction CI :** le premier run complet a échoué à cause des apostrophes dans les gestionnaires inline (`Unexpected identifier 'Grand'`). Les arguments ont été corrigés avec `&quot;`. La nouvelle exécution complète est verte.
- **Tests finaux sur SHA exact `f126f91f9288f26c41334f0704476243300b293a` :** suite complète 463/463, 0 échec, 0 ignoré ([workflow #52188095971](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52188095971)); régressions Bloc 1 SUCCESS ([workflow #52188096060](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52188096060)); provisions d'animaux en expédition et validation de recherche active SUCCESS.
- **Fichiers applicatifs modifiés :** `index.html`, `welcome_bubble.test.js`. Rapport détaillé : `SUIVI/LIVRAISON_BLOC1_V383_2026-12-28.md`.
- **Déploiement :** Render LIVE pour `f126f91f9288f26c41334f0704476243300b293a` (`dep-dcoptqh42hec73dmk010`).
- **Limite :** les boutons utilisent la synthèse vocale du navigateur et ses réglages de hauteur ; ils ne fournissent pas de véritables enregistrements de comédiens distincts. L'écoute réelle sur iPhone reste à valider.
- **Périmètre :** Bloc 1 uniquement, Bloc 2 non commencé, règles et paramètres économiques inchangés, pourcentage officiel inchangé, aucune dépense ni modification de facturation.
- **Prochaine priorité :** valider le parcours jouable de première partie de bout en bout (affectation, production, chantier, résolution mensuelle, sauvegarde et reprise).


## V385 — contrat de résolution mensuelle du village · 28 décembre 2026

- **État initial :** tête de branche vérifiée `2556b1b8e1451cceb1e769f7812b1861df375558`. Continuité V380–V384, code de la boucle mensuelle et tests de construction/économie/sauvegarde relus.
- **Travail concret :** ajout de `player_month_cycle_wiring.test.js` avec trois contrats : ordre production → chantier → missions → calendrier ; blocage d'un second passage lorsqu'un événement attend une décision ; rollover des douze mois et limite de 50 années.
- **Commit applicatif/tests :** `360f6485bdd74385ea39dd16d3e65a0572fed70b`.
- **Rapport :** `SUIVI/LIVRAISON_BLOC1_V385_2026-12-28.md` (commit `eb6d64bfb92b7368eeb460b03113892b3e015ffd`).
- **Fichier applicatif/test ajouté :** `player_month_cycle_wiring.test.js`. Aucun code moteur ou économie modifié.
- **Tests :** le push déclenche la suite complète GitHub Actions et les régressions Bloc 1 selon leurs filtres. Statut final à vérifier ; aucun résultat n'est anticipé dans ce rapport.
- **Prochaine priorité :** tests d'intégration du parcours de première partie avec production, chantier joueur, événement et sauvegarde/reprise.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé ; règles économiques et pourcentage officiel inchangés ; aucune dépense ni modification de facturation.


## V386 — correction des contrats de tests du cycle mensuel et de la narration · 28 décembre 2026

- **État réel au démarrage :** branche `develop/bloc1-v136`, tête `27df4c760fa7663829f58ff07d164766cc3c8401`. Rapport V385 et historique complet relus. La suite V385 #52201710711 a échoué sur quatre tests (3 contrats mensuels, 1 assertion de sélecteur vocal) ; 463 réussis, 4 échoués, 0 ignoré.
- **Diagnostic par journaux :** les trois tests mensuels cherchaient une fin de fonction `render` alors que `nextMonth` se termine avant `showEvent`. Le test vocal ne reflétait pas fidèlement le sélecteur réel `document.querySelector('.narrator-play, .comic-voice-button')`. Le moteur et les mécaniques mensuelles observés sont cohérents ; les assertions de test étaient mal délimitées.
- **Corrections publiées :** `player_month_cycle_wiring.test.js` utilise désormais `showEvent` comme borne de fin ; `welcome_bubble.test.js` vérifie explicitement le sélecteur exact réellement employé.
- **Commits :** `8c0ea046b92f8afaba2126735588e1d557be9d64` (contrats mensuels) puis `4ebe5e52d01ad6eca1bb686cc9ff66987f0a7836` (assertion narration). Tête relevée après écriture à confirmer dans le contrôle final.
- **Tests :** le run antérieur #52201710711 est formellement en échec : 463/467 réussis, 4 échecs. Les deux fichiers corrigés sont poussés via l'API Contents. Aucun run de validation post-correction n'est encore remonté par l'API des runs pour le SHA de correction ; aucun succès n'est revendiqué. Node local non disponible dans cette exécution.
- **Prochaine action :** relancer la suite complète sur le SHA final corrigé et vérifier le statut terminal et les journaux. Si le push API Contents ne déclenche pas les workflows (événement Actions non créé), il faudra déclencher le workflow existant avec une autorisation Actions write.
- **Périmètre :** Bloc 1 uniquement ; aucun changement moteur, règles, économie ou sauvegardes ; Bloc 2 non commencé ; pourcentage officiel inchangé ; aucune dépense ni modification de facturation.


## V387 — réparation des contrats CI mensuels et narration · 28 décembre 2026

- **État initial vérifié :** branche `develop/bloc1-v136`, tête `c3718fd6fae600715512501ee6ddafa335c6f21e`. Continuité V385/V386 et rapport V386 relus.
- **Diagnostic confirmé dans les journaux du workflow #52209633131 :** 464/467 réussis, 3 échecs. Deux contrats mensuels avaient une borne de fonction incorrecte (`render` au lieu de `showEvent`) ; trois assertions vocales regex étaient sur-échappées.
- **Corrections :** `player_month_cycle_wiring.test.js` utilise `showEvent` pour isoler les trois contrats de `nextMonth`. `welcome_bubble.test.js` vérifie les trois retours vocaux avec `String.includes` exact.
- **Commits :** `d65236b45aa3d9ceb2005c31ac95f1ead18fcd58`, puis `2869ec91d794ff30472e490492a62e0e7c6678e3`. Tête de branche confirmée sur le second.
- **CI post-correction :** workflow complet #52216771372 déclenché sur SHA exact `2869ec91d794ff30472e490492a62e0e7c6678e3`; encore `queued` lors du rapport. Résultat final non disponible, aucun succès anticipé.
- **Fichiers modifiés :** `player_month_cycle_wiring.test.js`, `welcome_bubble.test.js`, présent rapport, suivi horaire.
- **Prochaine priorité :** vérifier les journaux et le résultat terminal de #52216771372, puis intégrer le parcours de première partie (affectation, production, chantier, événement, sauvegarde/reprise).
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé ; règles économiques inchangées ; pourcentage officiel inchangé ; aucune dépense ni modification de facturation.


## V388 — couverture des prérequis de construction joueur · 28 décembre 2026

- **État initial :** branche `develop/bloc1-v136`, tête initiale `91efa6d28e8e4535a8747c3ac1383baa9282393d`. Continuité V385–V387 relue.
- **CI précédente vérifiée :** run #52216771372, SHA `2869ec91d794ff30472e490492a62e0e7c6678e3`, statut `completed/success`. Journaux : 467 tests réussis, 0 échec, 0 ignoré.
- **Travail :** ajout de `player_construction_requirements.test.js`, trois contrôles ciblés sur (1) délégation du chantier maison et règle des deux bâtisseurs, (2) suspension d'un chantier ordinaire sans bâtisseur, (3) enregistrement du bâtiment puis effacement du chantier à l'achèvement.
- **Commit test :** `bd620d975ffda681acbfac96778d8c4887d5971e`. Rapport : `SUIVI/LIVRAISON_BLOC1_V388_2026-12-28.md`.
- **CI après ajout :** déclenchée par le push du fichier de test ; statut final et nombre exact à confirmer sur le SHA courant. Ne pas confondre la réussite précédente (467) avec la validation incluant les trois nouveaux tests.
- **Fichiers modifiés :** ajout du test et du présent rapport ; suivi horaire complété.
- **Prochaine priorité :** vérifier la CI post-ajout puis compléter les tests intégrés du parcours affectation → production → chantier → événement → sauvegarde/reprise.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé ; règles économiques et pourcentage officiel inchangés ; aucune dépense ni modification de facturation.


## V389 — correction du contrat de test de chantier sans bâtisseur · 28 décembre 2026

- **État initial vérifié :** branche `develop/bloc1-v136`, tête `9961449b9aea61358637201b87cf4998e15578e7`. Continuité V385–V388 et rapport V388 relus.
- **CI V388 vérifiée :** workflow #52223792838 terminé en échec sur `bd620d975ffda681acbfac96778d8c4887d5971e` ; journaux détaillés : 469 réussis, 1 échec, 0 ignoré. Le seul échec est le test « ordinary player construction pauses without an active builder » : le test cherchait littéralement `if(builders<1)return`, alors que le code réel utilise `if(builders<1){...return;}`. Le moteur bloque bien le chantier avant la décrémentation ; l'assertion était trop restrictive.
- **Correction publiée :** dans `player_construction_requirements.test.js`, le test repère maintenant le garde réellement présent `if(builders<1){` puis vérifie que la décrémentation arrive après celui-ci. Aucun changement de comportement moteur ou de règle économique.
- **Commit correctif :** `f6a834803131805e56280633f7fd9f0be5b36dac`.
- **Tests :** le test V388 avait 469/470 réussis ; nouvelle suite déclenchée par le push correctif. Son statut terminal et le nombre final restent à relever sur le SHA exact du nouveau run ; aucun succès n'est anticipé.
- **Fichiers modifiés :** `player_construction_requirements.test.js`, présent rapport V389 et historique horaire.
- **Prochaine priorité :** une fois CI verte, compléter le parcours d'intégration joueur affectation → production → chantier → événement → sauvegarde/reprise, en commençant par un test de production mensuelle liée aux affectations réelles.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé ; règles économiques et pourcentage officiel inchangés ; aucune dépense ni modification de facturation.

## V390 — tests d'exécution du cycle de construction des maisons joueur · 28 décembre 2026

- **État initial vérifié :** branche `develop/bloc1-v136`, tête `188c7a0abbebe157149e85562b5fdee02a1e4676`. Continuité V384–V389 et rapports V388/V389 relus.
- **CI V389 vérifiée :** workflow #52231071160 terminé avec succès sur SHA `f6a834803131805e56280633f7fd9f0be5b36dac`. Journaux : 470 réussis, 0 échec, 0 ignoré.
- **Travail :** ajout de `player_house_construction_runtime.test.js`, trois tests qui exécutent réellement `SmurfEngine.advanceHouseConstruction` : absence de mutation avec 0/1 bâtisseur, progression d'un mois avec 2 bâtisseurs, achèvement attribuant exactement une maison et empêchant une double attribution.
- **Commit test :** `6927be3ee421eb74eb643bcbdc1d879070bbd5fc`. Workflow complet #52238814269 déclenché sur ce SHA exact ; statut `queued` lors du rapport, résultat terminal à confirmer.
- **Fichiers :** ajout du test runtime et du présent rapport V390.
- **Prochaine priorité :** lire le résultat et les journaux du workflow #52238814269 ; poursuivre ensuite les tests runtime de production mensuelle joueur et de sauvegarde/reprise.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé ; règles économiques et pourcentage officiel inchangés ; aucune dépense ni modification de facturation.


## V391 — normaliser le mois de production aux frontières de l'année · 28 décembre 2026

- **État réel :** dépôt public et branche `develop/bloc1-v136` vérifiés. Tête documentaire au début : `04cae71ad5c97c7dac47a56292ff516e81eb1f2e`. README, V389/V390, moteur, contrats économiques et workflow complet relus.
- **CI V390 vérifiée :** #52238814269 SUCCESS sur SHA `6927be3ee421eb74eb643bcbdc1d879070bbd5fc` : **473/473**, 0 échec, 0 ignoré.
- **Défaut corrigé :** le calcul de saison dans `monthly()` ne ramenait pas l'index du mois dans la plage 0–11. Un mois 12 ou -1 produisait une saison invalide et pouvait corrompre le rendement de production cultivée.
- **Code :** `engine.js` normalise maintenant le mois entier de manière cyclique avant de sélectionner la saison. Les rendements et les spécialités de faction restent inchangés.
- **Tests :** trois tests runtime ajoutés dans `monthly_building_economy_contract.test.js` : mois 12 → printemps, mois -1 → hiver, maintien des spécialités Amazones et peuple noir.
- **Commits :** moteur `37d7c04162ae8138423737b584bcede66a7df88b` ; tests finaux `758f334a2f774881d59104b36d53705f37203e01`.
- **CI du SHA final :** suite complète #52243184334 et régressions affectations/repos #52243184572 déclenchées automatiquement, toutes deux `in_progress` lors de la rédaction. Résultats finaux à confirmer ; aucun succès anticipé.
- **Tests locaux :** Node.js 22.16.0 disponible, mais checkout du dépôt absent de l'environnement local ; les tests du fichier n'ont pas été lancés localement.
- **Prochaine priorité :** tests runtime d'une boucle joueur réelle affectation → production → chantier → sauvegarde/reprise.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé ; règles économiques validées et pourcentage officiel inchangés ; aucune dépense ni modification de facturation.


## V392 — corriger les assertions de production mensuelle · 28 décembre 2026

- **État initial :** branche `develop/bloc1-v136`, tête `758f334a2f774881d59104b36d53705f37203e01`. Rapport V391 et journaux des workflows relus.
- **Résultat intermédiaire V391 :** workflow régressions #52243184572 : 268/270. Deux assertions ajoutées demandaient `gatheredFoodProd`, variable interne absente du contrat de retour public de `monthly()`. Le moteur retourne `foodProd` et `gardenFoodProd` ; les calculs étaient présents, les assertions ne respectaient pas l'API.
- **Correction :** les tests vérifient maintenant `foodProd` et `gardenFoodProd`, sans élargir l'API moteur.
- **Commit correctif :** `ac75bb067af923dbeb1acee6c09bacc9db073205`.
- **CI relancée sur le SHA exact :** suite complète #52243280894 et régressions affectations/repos #52243280881, toutes deux `queued` lors de la rédaction. Résultats finaux à confirmer.
- **Prochaine priorité :** une fois les workflows verts, compléter le parcours joueur réel affectation → production → chantier → sauvegarde/reprise.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé ; règles économiques et pourcentage officiel inchangés ; aucune dépense ni modification de facturation.

## V393 — test intégré du parcours joueur affectation → production → maison → sauvegarde · 28 décembre 2026

- **État initial vérifié :** branche `develop/bloc1-v136`, tête `7dd74b67e5cb2dac1ff89a4eac00787b9d61dd32`. V391/V392 et leurs rapports relus ; V392 CI confirmée verte sur `ac75bb067af923dbeb1acee6c09bacc9db073205` : suite complète #52243280894, 476/476 réussis ; régressions #52243280881, 270/270 réussis.
- **Travail concret :** ajout de `player_economy_construction_save_integration.test.js`. Le test utilise l'API réelle `assignPerson` pour affecter une jardinière et deux bâtisseurs, vérifie le plafond de 60 % de main-d'œuvre, exécute deux productions mensuelles, vérifie les deux étapes de construction de maison, puis sauvegarde et recharge via `writeSaveToStorage` / `readSaveFromStorage`.
- **Ajustements du test :** première exécution #52244029788 : 476 réussis / 1 échec. Le journal a montré que l'assertion de rendement ne tenait pas compte du coefficient du jardin et de la compétence du personnage. Les données de test et l'attendu ont été corrigés sans toucher au moteur ni aux règles.
- **Commit du test intégré corrigé :** `f1bd155b92118a3a20df17ae11deb13d68d65ca4`.
- **Validation finale :** suite complète #52244108419 SUCCESS sur le SHA corrigé `f1bd155b92118a3a20df17ae11deb13d68d65ca4` : 118 fichiers exécutés, **477/477**, 0 échec, 0 annulé, 0 ignoré.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé ; règles économiques et pourcentage officiel inchangés ; aucune dépense ni modification de facturation.
- **Prochaine action :** ajouter le scénario complémentaire de sauvegarde/reprise pendant un chantier encore en cours, sans perdre les affectations ni la progression restante.

## V394 — vérifier la reprise d'un chantier après sauvegarde intermédiaire · 28 décembre 2026

- **État initial :** V393 confirmé vert : workflow complet #52244108419 sur SHA `f1bd155b92118a3a20df17ae11deb13d68d65ca4`, **477/477**, 0 échec, 0 annulé, 0 ignoré.
- **Travail concret :** extension du test intégré `player_economy_construction_save_integration.test.js`. Après le premier mois de chantier, le village est sauvegardé puis relu ; le test vérifie que le chantier conserve son mois restant et que les affectations des deux bâtisseurs sont intactes. Le deuxième mois est ensuite joué depuis l'état rechargé et doit achever la maison une seule fois.
- **Commit :** `4db9ee52e3d701cfcae6e101f9fe11f1b015ee36`.
- **CI finale :** suite complète #52244285015 SUCCESS sur le SHA exact `4db9ee52e3d701cfcae6e101f9fe11f1b015ee36` : **477/477**, 0 échec, 0 annulé, 0 ignoré.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé ; règles économiques et pourcentage officiel inchangés ; aucune dépense ni modification de facturation.

## V395 — retour vocal indépendant pour chaque case de la BD d'accueil · 28 décembre 2026

- **État réel vérifié :** branche `develop/bloc1-v136`. V394 relu et CI confirmée : workflow complet #52244285015 SUCCESS sur `4db9ee52e3d701cfcae6e101f9fe11f1b015ee36`, **477/477**, 0 échec, 0 annulé, 0 ignoré.
- **Défaut reproduit dans la narration :** le statut vocal des trois personnages était recherché dans la case locale, alors que le seul élément `aria-live` était dans le pied de fenêtre. La case activée ne recevait donc pas son propre retour de démarrage/lecture/fin. Le libellé du bouton était aussi remplacé par un texte générique.
- **Correction interface :** chaque case Grand Schtroumpf, Schtroumpfette et Schtroumpf à lunettes dispose maintenant de sa propre zone `role=status` / `aria-live=polite`. La fonction de narration résout cette zone dans le panneau du bouton activé et restaure le libellé initial du personnage à la fin ; le bouton conserve un état distinct pendant la lecture. Le statut est visuellement lisible sous chaque bouton.
- **Tests corrigés et renforcés :** les contrats de narration et d'introduction ont été alignés sur la signature réelle avec déclencheur ; les sélecteurs de la fenêtre d'accueil ne dépendent plus d'une chaîne HTML sur-échappée ; un test runtime vérifie que le retour reste attaché au bouton Schtroumpfette sélectionné pendant démarrage, lecture et fin.
- **Fichiers modifiés :** `index.html`, `contextual_tutorials.test.js`, `welcome_bubble.test.js`.
- **Historique des échecs intermédiaires :** premier workflow de narration #52248049979 : 472 réussis / 5 échecs ; deuxième #52261861621 : 477 réussis / 1 échec. Les journaux ont permis de corriger les sélecteurs obsolètes et une assertion qui cherchait le bouton BD dans le seul extrait de la fonction de lecture.
- **Validation finale :** suite complète #52262059861 SUCCESS sur le SHA exact `01d0c4a9754214a1fa23a79572fc1274a3144265` : **478/478**, 0 échec, 0 annulé, 0 ignoré. Checkout du commit exact, Node.js 22, étape de test et conservation du journal terminés avec succès.
- **Commits de correction :** interface et statut local `d98322f861330f71c949a5839e362da4c358aaa8` ; tests contextualisés `e3c4ee8aaefce1c72c6486336a843b88104fd4eb`, `4f302386238e6799fd81437ec4dbce12a5a3a71c`, `b1e7612af281e16cc7df49bd7101a845ad08fbf1`, `b3add7007bcf73148618f41068dc15058fc6f3ad`, `01d0c4a9754214a1fa23a79572fc1274a3144265` ; style `bab154056062cf552202725c75b53d64c94038ed`.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé ; règles économiques, sauvegardes et pourcentage officiel inchangés ; aucune dépense ni modification de facturation.
- **Prochaine priorité :** étendre le test d'interaction vocale aux trois déclencheurs réels et vérifier la fermeture de l'introduction pendant une lecture en cours, sans interrompre les tutoriels ni laisser une voix orpheline.


## V404 — sécuriser les transitions de narration et fermer proprement l'accueil · 28 décembre 2026

- **État réel :** branche `develop/bloc1-v136` vérifiée. Le jalon précédent V403 et son périmètre ont été relus. Tête applicative testée : `f1355fe668e760f1a27448c320860f2a9197ff7e`.
- **Code :** le changement d'écran vers l'accueil et l'ouverture d'un tutoriel interrompent la narration précédente, afin qu'une voix ne continue pas derrière un nouvel écran.
- **Test d'intégration ajouté :** les trois boutons réels de la planche d'accueil sont exercés séparément. Le test vérifie le bon dialogue, le statut vocal local, puis la fermeture pendant la lecture : annulation navigateur, effacement du narrateur et des contrôles, restauration du bouton et neutralisation d'un callback tardif.
- **Corrections de harnais :** les runs intermédiaires ont révélé des dépendances DOM manquantes et une assertion de transition tutoriel obsolète après l'ajout de l'arrêt préventif. Les tests ont été corrigés à partir des journaux ; aucune règle économique ni donnée de sauvegarde n'a été modifiée.
- **Validation finale :** workflow complet [#52293412808](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52293412808), SUCCESS sur le SHA exact `f1355fe668e760f1a27448c320860f2a9197ff7e` : **489/489**, 120 fichiers, 0 échec, 0 annulation, 0 test ignoré.
- **Rapport :** `SUIVI/LIVRAISON_BLOC1_V404_2026-12-28.md`, commit documentaire `66cb9f12003e28f717183e2a6f4ea248fd152bed`.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé ; règles économiques, sauvegardes et pourcentage officiel inchangés ; aucune dépense ni modification de facturation.
- **Prochaine priorité :** reprendre le parcours fonctionnel joueur du Bloc 1 — affectations, production mensuelle, constructions, sauvegarde/reprise — et éviter de multiplier les retouches de narration déjà couvertes.


## V405 — sécuriser l'imputation des provisions d'un animal en expédition · 28 décembre 2026, 15h05

- **État initial vérifié :** branche `develop/bloc1-v136`, tête initiale `96123d630930ccc56b4f55328961a58a28e04a22`. Dépôt public, droits push disponibles. README, présent suivi, rapport V404 et référentiel de périmètre Bloc 1 relus. La suite V404 #52293412808 est SUCCESS sur le SHA exact `f1355fe668e760f1a27448c320860f2a9197ff7e` (489/489).
- **Défaut ciblé :** `chargeExpeditionAnimalExtension()` utilisait `find()` sur les identifiants canoniques et historiques ; une collision entre alias pouvait sélectionner arbitrairement un animal et lui facturer les provisions.
- **Correction moteur :** recherche exhaustive des correspondances d'identité ; rejet `duplicate_identity` si plusieurs animaux correspondent ou si le seul animal est déjà en conflit ; absence de prélèvement avant validation de l'identité. Identifiant historique unique conservé.
- **Tests ajoutés :** `animal_mission_provision_identity_guard.test.js` couvre collision canonique/historique sans mutation, identité déjà mise en quarantaine sans mutation et charge normale de l'animal historique unique.
- **Commits :** moteur `29f13b664bc654233bf173219c2920f41ea48352` ; test initial `3cc16f9b27ad9e10e83d81eb9d8e68f598a39199` ; correction de l'attente de test (le coût réel du hibou est 0,5 et non 0,8) `827f857018fc6887e1c1a4f2bccacdd76c1e7b70`.
- **CI intermédiaire :** full-suite #52311334400 sur SHA `3cc16f9b27ad9e10e83d81eb9d8e68f598a39199` : FAILURE 491/492. Le journal a isolé une seule attente incorrecte du nouveau test (coût du hibou attendu 0,8 au lieu du coefficient existant 0,5) ; les 491 autres tests ont réussi. Aucun défaut moteur supplémentaire observé dans ce run.
- **Relance :** full-suite #52311458451 sur SHA exact `827f857018fc6887e1c1a4f2bccacdd76c1e7b70` ; checkout et Node.js 22 réussis, étape d'exécution en cours au moment de cette entrée. Résultat final non revendiqué.
- **CI ciblées sur le SHA moteur `29f13b664bc654233bf173219c2920f41ea48352` :** full-suite #52311313626 SUCCESS ; affectations/repos #52311313437 SUCCESS ; identité animale #52311313436 SUCCESS ; recherche active #52311313397 SUCCESS ; provisions expédition #52311313714 SUCCESS ; identité mensuelle #52311313388 SUCCESS.
- **Fichiers modifiés :** `engine.js`, nouveau `animal_mission_provision_identity_guard.test.js`, présent suivi et rapport V405.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé ; règles/coûts validés inchangés ; aucun pourcentage officiel modifié ; aucune dépense ni modification de facturation.
- **Suite :** relever la fin de #52311458451 et son journal sur le SHA exact ; corriger toute régression éventuelle puis relancer la suite complète avant clôture V405.


## V405 — validation finale de la suite complète · 28 décembre 2026

- Full-suite #52311458451 : **SUCCESS 492/492**, 121 fichiers de tests, 0 échec, 0 annulation, 0 ignoré.
- Checkout exact confirmé dans le journal : `827f857018fc6887e1c1a4f2bccacdd76c1e7b70`. Node.js 22 et toutes les étapes du job réussis ; résumé TAP récupéré et vérifié.
- Le test de coût animal initialement erroné a été corrigé pour respecter le coefficient hibou existant (0,5). Aucun coefficient de jeu n'a été changé.
- Rapport `SUIVI/LIVRAISON_BLOC1_V405_2026-12-28.md` complété avec le résultat final.
- Tête de branche après les mises à jour documentaires : commit du rapport V405 (aucun code ni test modifié après le SHA testé).
- Bloc 1 uniquement ; Bloc 2 non commencé ; pourcentage officiel inchangé ; aucune dépense ni modification de facturation.
- Prochaine priorité : poursuivre l'audit fonctionnel des coûts mensuels des animaux et de l'entretien des bâtiments, sans modifier les coefficients gelés.


### V407 — addendum de correction du test et état CI au 28 décembre 2026

- La première suite complète #52326220886 sur SHA `b133d288364f8dc7b0d16c1ccd11b40cda8f8c9d` a échoué à 495/496. Le journal a isolé une attente de test incorrecte : la santé de départ restaurée à 100 reste plafonnée à 100 après le soin (+1), et non 81. Le moteur n'a pas été modifié après cet échec ; seule l'assertion du test a été corrigée.
- Correction du test : commit `209793153757b5fd273a76d071f2b75398688f4d`. La suite complète #52326408500 sur ce SHA exact était encore en attente (queued) au dernier contrôle ; résultat non revendiqué.
- Le run complet #52326200815 sur le SHA moteur `8d05f563d13a0d73ab09d418566102a7d2817115` a réussi (494 tests ; journal consulté). Les workflows ciblés sur ce même SHA ont également terminé en succès.
- Pourcentage officiel inchangé jusqu'à validation complète de la livraison V407.


## V408 — roster joueur conforme à la faction choisie · 28 décembre 2026, 17h31

- **État initial vérifié :** branche `develop/bloc1-v136`, tête initiale `184bd55980696e3fdf9c0b5b40340faf1c663a58`. README et suivi relus. La suite V407 #52326408500 est désormais SUCCESS sur le SHA exact `209793153757b5fd273a76d071f2b75398688f4d` (workflow complet).
- **Défaut constaté :** la fonction de création d'une nouvelle partie utilisait systématiquement le roster bleu pour le village joueur, même lorsque la faction choisie était noire ou Amazones. Les rosters noirs/Amazones n'étaient utilisés que pour les factions IA. Le choix de faction n'était donc pas respecté pour les habitants initiaux du joueur.
- **Correction code :** le roster bleu canonique reste inchangé pour `blue`; les nouvelles parties `black` et `girls` initialisent désormais leurs habitants depuis leurs rosters dédiés `makeAIResidents(f)`. Identifiants, état de santé et structure des habitants restent initialisés comme avant.
- **Fichier modifié :** `index.html`.
- **Commit code :** `dd49bd595397d1a7ec3921ea73c6b5efc98f0fa4`.
- **Validation :** les workflows GitHub Actions déclenchés sur le SHA exact `dd49bd595397d1a7ec3921ea73c6b5efc98f0fa4` comprennent la suite complète #52337432182 et les trois suites ciblées #52337432143, #52337432132, #52337432359. Ils étaient encore en attente au moment de cette entrée ; aucun résultat de test n'est revendiqué ici.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé ; règles économiques et pourcentage officiel inchangés ; aucune dépense, facturation ou paramètre de paiement modifié.
- **Prochaine action :** relever les résultats et journaux des workflows du SHA exact ; corriger toute régression éventuelle. Ensuite ajouter un test de non-régression explicite couvrant la création des trois factions.


## V409 — test de non-régression du roster joueur des trois factions · 28 décembre 2026

- **État initial vérifié :** branche `develop/bloc1-v136`, tête V408 `80f34e517de611b9977fc85c145491b9a374a84e`. La suite complète V408 #52337432182 est confirmée SUCCESS sur le SHA code `dd49bd595397d1a7ec3921ea73c6b5efc98f0fa4` : journal TAP consulté, **496/496**, 0 échec. Les trois workflows ciblés V408 sont également SUCCESS sur ce SHA.
- **Travail concret :** ajout de `player_faction_startup_roster.test.js`. Le test exécute la vraie fonction `fresh(f)` extraite de `index.html`, avec uniquement les services moteur externes remplacés par des stubs déterministes. Il vérifie les 15 habitants du joueur, les identifiants, les identités attendues et les profils de faction bleue/noire/Amazones, ainsi que la présence exacte des deux autres peuples en IA et leurs identifiants distincts.
- **Historique des essais :** première suite #52344039796 sur `67ad65b8d33dfbaad51d22e4d92020cc30d6942a` : échec du nouveau test uniquement (496 tests préexistants non signalés en échec ; l'erreur était une séquence d'échappement dans le harnais VM, avant exécution des assertions métier). Correction du harnais et du motif de contrôle des identifiants noirs, commit final du test `869ce14d27ad42aa07855588e581ae7d0ebf2188`.
- **Validation en cours :** suite complète #52344130927 déclenchée sur le SHA exact `869ce14d27ad42aa07855588e581ae7d0ebf2188`. Au moment de cet addendum, le workflow est `in_progress`; aucun résultat final n'est revendiqué.
- **Fichier modifié :** nouveau `player_faction_startup_roster.test.js`. Aucun changement du moteur, des règles de jeu, des coefficients économiques ou des pourcentages.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé ; aucune dépense, facturation ou modification des paramètres de paiement.
- **Prochaine action :** consulter le statut final et le journal du workflow #52344130927 sur ce SHA exact ; corriger toute assertion révélée puis relancer la suite complète.

- **Validation finale :** workflow complet #52344130927 SUCCESS sur le SHA exact `869ce14d27ad42aa07855588e581ae7d0ebf2188`. Journal du job consulté : 124 fichiers de tests découverts, **497/497 réussis**, 0 échec, 0 annulation, 0 test ignoré. Checkout du commit exact, Node.js 22, exécution et conservation du journal réussis.
- **Conclusion V409 :** le test de démarrage des trois factions est intégré et validé. Le pourcentage officiel reste inchangé : l'ajout d'un test de non-régression ne clôt pas à lui seul un bloc fonctionnel complet.


## V410 — rendre visible l’origine des habitants dans le village et leur fiche · 28 décembre 2026, 18h27

- **État initial vérifié :** dépôt public, droits push confirmés ; branche `develop/bloc1-v136`, tête initiale `b709ba59f697b74e5eaeb642c5f80d585615d11f`. README et historique complet du suivi relus. La livraison V409 reste validée à 497/497.
- **Constat :** les habitants du bandeau animé du village et la liste « Organiser les habitants » montraient noms, métiers et compétences, mais pas leur origine. Les personnages officiels, adaptations à confirmer et créations du prototype pouvaient donc être confondus visuellement.
- **Code modifié :** `index.html`. Ajout d'un libellé d'origine explicite et prudent pour les valeurs connues : personnage officiel, création du prototype, adaptation à confirmer, personnage propre au jeu, personnage du prototype IA ; valeur inconnue affichée comme « Origine à documenter ». Le bandeau du village expose ce statut dans son libellé accessible et son info-bulle ; la fiche de gestion l'affiche avec le rôle. Le rendu du bandeau garde sa table de correspondance locale afin de rester autonome pour les tests historiques qui isolent cette fonction.
- **Test ajouté :** `resident_origin_display.test.js`, couvrant les six catégories (dont l'inconnue), le rendu du village et la fiche de gestion.
- **Itérations et régressions :** les premières suites ont révélé que le renderer historique est exécuté isolément par deux tests existants ; une dépendance à un helper global a cassé ces tests. Le renderer a été rendu autonome. Les premières versions du nouveau test avaient aussi un motif de recherche source trop échappé ; il a été corrigé. Les échecs intermédiaires sont conservés dans l'historique GitHub, non masqués.
- **Commits :** code `db4f77d84bbe0ada5938ed749459ad18ea08ac2f`, autonomie renderer `fb27a191eff84b4b113d7cdf9b8f0f944572ddfc`, test final `ba708d2f29f4264b820778f5a093a35728f7029e`.
- **CI :** suites complètes sur les commits intermédiaires #52347761909 et #52347804531 ont échoué sur les incompatibilités du harnais décrites ci-dessus. La suite finale #52347898449 a été déclenchée sur le SHA exact `ba708d2f29f4264b820778f5a093a35728f7029e` ; résultat final et journaux à relever avant de déclarer V410 validée. Les workflows ciblés sur `fb27a191eff84b4b113d7cdf9b8f0f944572ddfc` sont en cours ou terminés selon leur job ; ils ne remplacent pas la suite finale.
- **Périmètre :** Bloc 1 uniquement ; aucun changement économique, sauvegarde ou règle de jeu ; Bloc 2 non commencé ; pourcentage officiel inchangé ; aucune dépense, facturation ou modification des paramètres de paiement.
- **Prochaine action :** consulter le statut final et le journal complet de #52347898449 sur le SHA exact ; corriger toute assertion révélée et relancer si nécessaire.

- **Validation finale V410 :** workflow complet #52347898449 terminé SUCCESS sur le commit de code/test exact `ba708d2f29f4264b820778f5a093a35728f7029e`. Le job `full-node-test-suite` a été consulté : checkout du SHA exact, 125 fichiers de tests découverts, **499/499 réussis**, 0 échec, 0 annulation, 0 test ignoré. Le journal TAP complet a été récupéré.
- **Résultat :** le bandeau animé du village et la fiche « Organiser les habitants » distinguent désormais l'origine des personnages sans présenter les créations du prototype comme des personnages officiels. Les deux tests historiques du renderer restent compatibles ; la suite finale est verte.
- **Clôture V410 :** tâche d'affichage et test de non-régression terminés et vérifiés. Le pourcentage officiel du Bloc 1 reste inchangé, car cette tâche ne clôt pas le bloc fonctionnel complet.
- **Suite proposée :** audit du parcours de sauvegarde/rechargement des champs d'identité des habitants (faction, origine, rôle, traits et compétences), avec test de round-trip, avant tout changement de schéma.


## V411 — identité de faction des nouveaux habitants · 28 décembre 2026, 18h36

- **État initial vérifié :** dépôt public, droits push actifs ; branche publiée `develop/bloc1-v136`, tête initiale `b7ee5b8b00751c931852b621779ccf5812ac9a36`. Historique V410 et README relus. La suite V410 #52347898449 est SUCCESS sur le SHA exact `ba708d2f29f4264b820778f5a093a35728f7029e`, 499/499.
- **Défaut reproduit dans le code :** `addResident()` attribuait systématiquement l'emoji bleu `🧢` lorsqu'un nouvel arrivant n'avait pas d'emoji fourni, y compris dans les villages noirs et Amazones. Il ne renseignait pas non plus l'origine du personnage, ce qui le faisait apparaître comme « Origine à documenter » dans la fiche des habitants.
- **Correction moteur :** `engine.js` choisit maintenant l'identité visuelle par défaut selon la faction (`blue` 🧢, `black` 🌑, `girls` 🌸), en conservant la priorité d'un emoji explicitement fourni. Un nouvel arrivant créé par le jeu reçoit l'origine `adaptation_univers_jeu`; une origine explicite fournie reste prioritaire. Les rôles, affectations initiales, caractéristiques de travail, capacités de logement et règles d'arrivée restent inchangés.
- **Tests ajoutés :** `new_resident_faction_identity.test.js` vérifie les trois factions, les emojis, l'origine par défaut, le maintien des champs explicites, la collision d'identifiant et le plafond de logement.
- **Fichiers modifiés :** `engine.js`, nouveau `new_resident_faction_identity.test.js`.
- **Commits :** moteur `e4296092e114166a22940037961e18b9dd355665`; test `e7afd6b95b853cea16ef7d4deee3a8acb71010c0`.
- **CI ciblée :** provisions animaux #52349092403 SUCCESS sur le commit moteur `e4296092e114166a22940037961e18b9dd355665`. Les autres suites ciblées et la suite complète #52349092455 sur ce même SHA étaient encore en cours au contrôle.
- **CI complète avec le nouveau test :** workflow #52349115587 déclenché sur le SHA exact `e7afd6b95b853cea16ef7d4deee3a8acb71010c0`; état `in_progress` au moment de cette entrée. Résultat final non revendiqué ; journaux à relever avant clôture.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé ; aucune règle économique ni aucun coefficient modifié ; pourcentage officiel inchangé ; aucune dépense, facturation ou modification de paiement.
- **Prochaine action :** consulter les statuts finaux et journaux des workflows sur les SHAs exacts, corriger toute régression révélée et relancer la suite complète si nécessaire.

- **Correction du test après CI :** le premier run complet #52349115587 sur `e7afd6b95b853cea16ef7d4deee3a8acb71010c0` a terminé FAILURE à 501/502. Le journal a isolé une seule erreur d'attente dans le test ajouté : le calcul de capacité utilise `max(pop, people.length)`, donc le logement de deux maisons autorisait encore une troisième arrivée. Le moteur n'était pas en échec ; les deux tests d'identité précédents et les 501 autres tests ont réussi. L'assertion a été corrigée pour vérifier la troisième arrivée autorisée puis la quatrième refusée.
- **Commit de correction test :** `c3e643769d738a1ffc38e26105adb06938d2d683`.
- **Relance complète :** workflow #52349253917 déclenché sur ce SHA exact ; état `in_progress` au contrôle suivant. Aucun succès final n'est revendiqué tant que le journal n'a pas été consulté.


- **Reprise V411 — correction de capacité et nouvelle validation :** la suite complète #52349253917 a terminé FAILURE sur le SHA exact `c3e643769d738a1ffc38e26105adb06938d2d683`, avec 501/502. Le journal TAP confirme que les deux tests d'identité/faction passent ; l'unique échec est encore l'assertion de capacité du test, pas le moteur. Le scénario avait quatre places (2 maisons × 2 habitants) : après la population initiale et deux arrivées, une quatrième personne devait encore être acceptée ; le refus ne devait intervenir qu'à la cinquième.
- **Correction du scénario :** `new_resident_faction_identity.test.js` vérifie maintenant la quatrième arrivée acceptée puis la cinquième refusée. Commit `59fc4b361e560b8854f28373485402e7ff2503b5`.
- **Nouvelle CI complète :** workflow #52358040909 déclenché sur le SHA exact `59fc4b361e560b8854f28373485402e7ff2503b5`, statut QUEUED au dernier contrôle. Validation finale en attente ; aucun succès revendiqué.
- **Périmètre inchangé :** Bloc 1 uniquement ; Bloc 2 non commencé ; règles économiques et pourcentage officiel inchangés ; aucune dépense ni modification de facturation.
- **Prochaine action :** consulter #52358040909, son checkout et le journal TAP final ; si succès, clôturer V411 puis choisir le prochain défaut vérifiable de Bloc 1.


## V412 — préserver l'identité des habitants au rechargement · 28 décembre 2026, 20h08

- **État initial vérifié :** branche publiée `develop/bloc1-v136` présente. README et historique complet de `SUIVI/AVANCEMENT_HORAIRE.md` relus ; aucun fichier de continuité séparé n'est référencé dans le README. V411 confirmée par la suite complète #52358040909 : SUCCESS, 502/502 sur le SHA exact `59fc4b361e560b8854f28373485402e7ff2503b5`, checkout et journal TAP contrôlés.
- **Défaut ciblé :** au chargement, `index.html` fabriquait les identifiants manquants sous la forme `blue-*` sans tenir compte de la faction réellement sauvegardée. Une ancienne sauvegarde noire ou Amazones pouvait donc recevoir des identifiants incohérents.
- **Correction moteur :** ajout de `normalizeSavedResidents(state)` dans `engine.js`. Les identifiants manquants sont maintenant dérivés de la faction sauvegardée (blue/black/girls), ou de blue uniquement si la faction est inconnue. Un `personId` historique est conservé comme identifiant de repli. Les champs explicitement sauvegardés (origine, rôle, métier, compétences, traits, santé, fatigue, mois d'arrivée et emoji) restent préservés ; les valeurs de santé/fatigue/statut/traits gardent les mêmes valeurs par défaut que l'ancien chargeur.
- **Intégration UI :** le chargeur de `index.html` appelle désormais le helper commun plutôt que de dupliquer sa normalisation locale.
- **Test ajouté :** `resident_identity_save_roundtrip.test.js` couvre les identifiants historiques des trois factions, la préservation des champs explicites et le round-trip sérialisation/parsing pour blue, black et girls.
- **Fichiers modifiés :** `engine.js`, `index.html`, nouveau `resident_identity_save_roundtrip.test.js`.
- **Commits :** moteur `528bfa6b23919121d67697d8a25d3a83a92b9b97` ; intégration `8eb68098f70698ff7206b1ef22d6bf336ae7b3fe` ; tests `fdc47771322e0053e06c47f483065bfe9c57defb`.
- **CI ciblées :** sur le commit moteur `528bfa6b23919121d67697d8a25d3a83a92b9b97`, affectations/repos #52365562383 SUCCESS, identité animale #52365562410 SUCCESS, provisions animales #52365562433 SUCCESS, identité mensuelle #52365562490 SUCCESS et recherche active #52365562350 SUCCESS. Sur le commit d'intégration `8eb68098f70698ff7206b1ef22d6bf336ae7b3fe`, les mêmes suites ciblées #52365571090, #52365571085 et #52365571121 sont SUCCESS.
- **Suite complète :** #52365600738 déclenchée sur le SHA exact du test `fdc47771322e0053e06c47f483065bfe9c57defb`. Checkout et Node.js 22 réussis ; étape « Run every repository test file » encore IN_PROGRESS lors de cette entrée. Aucun résultat final ni nombre de tests n'est revendiqué.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé ; règles économiques, coefficients et pourcentage officiel inchangés ; aucune dépense, facturation ou modification des paramètres de paiement.
- **Prochaine action :** relever le résultat final et le journal TAP de #52365600738 sur le SHA exact ; corriger toute régression éventuelle, puis relancer la suite complète avant de clore V412.


- **Validation finale V412 :** workflow complet #52365600738 SUCCESS sur le SHA exact `fdc47771322e0053e06c47f483065bfe9c57defb`. Journal du job `full-node-test-suite` consulté : checkout explicite du SHA, Node.js 22, étape complète terminée ; TAP **505/505 réussis**, 0 échec, 0 annulation, 0 ignoré. Le commit documentaire qui complète cette entrée ne modifie ni code ni tests.
- **Conclusion V412 :** normalisation faction-aware et préservation des champs d'identité validées par la suite complète. Aucun changement de règle de jeu, d'économie ou de coefficient. Pourcentage officiel du Bloc 1 inchangé : cette correction de compatibilité des sauvegardes ne clôt pas le bloc fonctionnel complet.
- **Prochaine priorité :** poursuivre le parcours de sauvegarde/reprise en contrôlant les champs d'identité et les réservations mission des habitants au rechargement, puis reprendre les scénarios fonctionnels de gestion des personnages et de l'économie.

## V413 — refuser les réservations de mission mal formées dans les sauvegardes · 28 décembre 2026, 20h30

- **État initial vérifié :** dépôt public ; branche publiée `develop/bloc1-v136`. V412 et README relus. La suite V412 #52365600738 est SUCCESS sur le SHA exact `fdc47771322e0053e06c47f483065bfe9c57defb` : journal GitHub récupéré, TAP 505/505, 0 échec, 0 annulation, 0 ignoré.
- **Défaut ciblé :** lors du chargement d'une sauvegarde, une propriété `team` présente mais non-tableau était remplacée silencieusement par `[]` par la migration des missions. Une réservation explicite mal formée pouvait donc être perdue sans signalement.
- **Correction moteur :** `parseSaveState()` rejette maintenant une équipe de mission explicitement non-tableau (`invalid_mission_team`), y compris dans les villages IA (`invalid_ai_mission_team`). L'absence de `team` reste compatible avec les anciennes sauvegardes et la migration reconstitue toujours le lien à partir de `person.missionId`. `serializeSaveState()` applique la même validation avant d'écrire une sauvegarde.
- **Tests ajoutés :** `mission_team_save_validation.test.js` couvre les sauvegardes joueur et IA mal formées, l'ancien format sans champ `team`, et les tableaux valides.
- **Fichiers modifiés :** `engine.js`, nouveau `mission_team_save_validation.test.js`, présent suivi.
- **Commits :** validation au chargement `a4018555ec6627edc66675979da334fadb59cda5` ; tests `339a637f429b1a9f182eafdbe2099fb2968ce8e9` ; validation à l'enregistrement `f4264b9920ba5e6d5bbc89c6c1f1c5cca2a6c071`.
- **CI :** workflows ciblés et full-suite #52369118749, #52369118771, #52369118780, #52369118789, #52369118796 et #52369118937 ont été créés sur le commit moteur initial `a4018555ec6627edc66675979da334fadb59cda5`; au dernier relevé, full-suite et plusieurs jobs étaient encore queued/in_progress. Ces runs ne couvrent pas encore le test ajouté ensuite ni le SHA final `f4264b9920ba5e6d5bbc89c6c1f1c5cca2a6c071`. Aucune validation finale n'est revendiquée.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé ; règles économiques et pourcentage officiel inchangés ; aucune dépense, facturation ou modification des paramètres de paiement.
- **Prochaine action :** obtenir une suite complète sur le SHA final `f4264b9920ba5e6d5bbc89c6c1f1c5cca2a6c071`, vérifier les journaux et corriger toute régression avant de clore V413.

- **Résultats CI complémentaires V413 :** les six workflows déclenchés sur le commit moteur initial `a4018555ec6627edc66675979da334fadb59cda5` sont désormais SUCCESS : suite complète #52369118749, affectations/repos #52369118771, identité animale #52369118780, recherche active #52369118789, provisions animaux #52369118796 et identité mensuelle #52369118937. Le journal de la suite complète confirme **505/505**, 0 échec, 0 annulation, 0 ignoré. Attention : ce commit précède le commit du nouveau test et le dernier durcissement de sérialisation ; il ne valide donc pas le SHA final ni le nouveau fichier de test. La validation exacte finale reste à obtenir.


## V414 — refuser les missions sans identité exploitable dans les sauvegardes · 28 décembre 2026, 21h24

- **État initial vérifié :** branche publiée `develop/bloc1-v136` présente ; README et suivi historique relus. V413 validée sur son SHA final `f4264b9920ba5e6d5bbc89c6c1f1c5cca2a6c071` par #52369168143 : SUCCESS, journal du job consulté, TAP 509/509, 0 échec. Les cinq workflows ciblés V413 ont également terminé SUCCESS.
- **Défaut ciblé :** les audits de réservations ignoraient les entrées de mission nulles, primitives ou sans identifiant. Une entrée mal formée pouvait donc traverser la validation si elle ne portait pas de réservation associée ; elle ne représente pas une mission jouable et peut masquer des données de sauvegarde endommagées.
- **Correction moteur :** ajout de `hasInvalidMissionRecords(state)`. Le parsing et la sérialisation refusent désormais les enregistrements de mission qui ne sont pas des objets non-tableaux avec un identifiant non vide. Les villages IA sont contrôlés avec un motif de refus distinct. Les identifiants numériques non nuls restent acceptés par conversion en chaîne ; les missions valides et les sauvegardes anciennes sans tableau de missions restent compatibles.
- **Tests ajoutés :** 3 tests dans `mission_team_save_validation.test.js` couvrent les entrées nulles, primitives, sans ID, les missions IA et le refus avant sérialisation. Les 4 tests V413 existants sont conservés.
- **Fichiers modifiés :** `engine.js`, `mission_team_save_validation.test.js`, présent suivi.
- **Commits :** moteur `fadd094c43f392007c77d3be5a71e24c36a45258` ; tests `e7dca2d033c8ec2ff5e6ea5e31df43b6ae6bb327`.
- **Validation complète :** workflow #52378587814 SUCCESS sur le SHA exact `e7dca2d033c8ec2ff5e6ea5e31df43b6ae6bb327`. Checkout explicite de ce SHA confirmé dans les logs, Node.js 22, toutes les étapes réussies. Journal TAP récupéré : **512/512 réussis**, 0 échec, 0 annulation. Aucun test local n'a été revendiqué ; le workflow GitHub a exécuté toute la suite.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé ; règles économiques, coefficients et pourcentage officiel inchangés ; aucune dépense, facturation ou modification des paramètres de paiement.
- **Prochaine priorité :** poursuivre l'audit des invariants métier des personnages en mission (disponibilité, réservations, transitions départ/retour) sans changer les règles déjà validées, puis attaquer un chantier économie/personnages fonctionnel plutôt que d'empiler uniquement des contrôles de sauvegarde.

## V415 — vraie planche d’introduction et portraits de factions · 28 décembre 2026, 21h49

- **État initial vérifié :** dépôt arnorafter/jeu-schtroumpfs, branche publiée develop/bloc1-v136 ; README, moteur engine.js et suivi historique relus. Le dernier jalon présent dans le suivi avant cette exécution était V414. Le jeu affichait encore une introduction composée d’émojis ; le roster noir utilisait une lune comme avatar, et le rendu des habitants réutilisait les mêmes pictogrammes au lieu de représenter visuellement la faction.
- **Livraison visuelle :** ajout de assets/planche-trois-peuples.svg, une planche originale en trois cases illustrant le village bleu, le clan noir à la peau anthracite et les Amazones dans la forêt. L’image est intégrée à l’introduction d’une nouvelle partie, au-dessus des quatre cases narratives existantes.
- **Portraits de faction :** création de assets/avatar-bleu.svg, assets/avatar-noir.svg et assets/avatar-amazone.svg. Le sélecteur de peuple, la rangée des habitants du village et la liste latérale affichent désormais le portrait associé à la faction active. Les personnages noirs sont rendus en anthracite, et non en bleu ou en simple pictogramme de lune.
- **Compatibilité préservée :** les quatre cases narratives, les trois commandes vocales historiques, leurs libellés et les dialogues de l’introduction ont été conservés après les premiers tests de régression. Le rendu isolé des habitants garde son fonctionnement autonome pour les tests et les cas de village vide.
- **Fichiers modifiés :** index.html ; ajout de assets/planche-trois-peuples.svg, assets/avatar-bleu.svg, assets/avatar-noir.svg, assets/avatar-amazone.svg et faction_comic_visuals.test.js.
- **Commits applicatifs et tests :** planche 4ad7ef0bfda4b3890f810248ecddb1fab91d2589 ; portraits a7960b0b88ed79ab19a2b71834552e72eaebdca0, d3d61edf94f969a9eb917618873e3eb159bebafe, 7b1ac26a12b638cf53a1db3f75004ab26225a60b ; intégration introduction cccb4fb79d89b7e7bf804ccca42faae80a31f320 ; intégration portraits 17e585f9953b5114243e20275e04f75a65f45c2f ; compatibilité narrative et rendu 20eed4533550491a81ee91230296855975e77446 ; test visuel final 7322313eebf63f3f3166465e28840a244622b269.
- **Régressions et corrections :** la première suite #52392198804 a révélé six tests existants en échec (attentes de texte et de narration conservées à tort supprimées, plus dépendance au résolveur d’avatar dans un test isolé). Après restauration des quatre cases et déplacement du choix d’avatar dans le rendu résident, la suite #52392429615 a révélé une seule assertion erronée dans le nouveau test ; celle-ci a été corrigée. Ces échecs intermédiaires ne sont pas présentés comme des validations.
- **Validation complète finale :** workflow GitHub Actions #52392561644 SUCCESS sur le SHA exact 7322313eebf63f3f3166465e28840a244622b269. Le journal confirme le checkout de ce SHA, Node.js 22 et **527/527 tests réussis**, 0 échec, 0 annulation, 0 ignoré. https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52392561644
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé. Aucune règle économique, aucun coefficient et aucune donnée de sauvegarde n’ont été modifiés. Le pourcentage officiel reste inchangé : cette livraison améliore l’identité visuelle, mais ne clôt pas à elle seule le Bloc 1. Aucune dépense, facturation ou modification de paiement.
- **Prochaine priorité :** étendre cette direction artistique aux écrans jouables du village et aux personnages affichés en interaction, puis poursuivre les fonctionnalités complètes de gestion des personnages et de l’économie. Ne pas considérer la planche d’accueil comme une BD complète du jeu.


## V418 — annuler les sauvetages IA dont l'équipe perd une réservation · 29 décembre 2026

- **État initial vérifié :** branche `develop/bloc1-v136` présente ; suivi V417 relu ; moteur et tests de sauvetage récupérés. Le workflow `bloc1-regressions.yml` déclenche sur push de `engine.js` et permet également le lancement manuel.
- **Défaut corrigé :** `advanceAIRescueMission()` pouvait faire progresser un sauvetage après la perte ou le transfert de réservation d'un membre de l'équipe. Le contrôle final de résolution refusait ensuite l'équipe, laissant la mission dans un état bloqué et ses réservations restantes actives.
- **Correction moteur :** toute équipe explicitement renseignée et non vide doit conserver des index entiers, uniques, présents et réservés par la mission. Sinon le sauvetage est clôturé sans résolution, sans libération du prisonnier et sans récompense ; seules les réservations encore détenues par cette mission sont libérées. Le compagnon n'est libéré que si la mission le possède. Les missions historiques sans équipe explicite conservent leur chemin existant.
- **Test ajouté :** `ai_prisoner_rescue.test.js` — perte d'une réservation au profit d'une autre mission ; vérifie l'annulation, la préservation de la réservation étrangère, la libération du seul coéquipier encore possédé, l'absence de transfert du prisonnier et l'absence de consommation supplémentaire.
- **Workflow :** ajout du test à `.github/workflows/bloc1-regressions.yml` (déclenchement sur changement du test et exécution dans la suite ciblée).
- **Fichiers modifiés :** `engine.js`, `ai_prisoner_rescue.test.js`, `.github/workflows/bloc1-regressions.yml`, présent suivi.
- **Commits créés :** moteur `b59d8591dfb6d1df9fce325e9cef6d7f101d548e` ; test `409bdf30241d760932791c500cf465d6288197e5` ; workflow `12150bf1e73e846578c683db0041f385762a0baf`.
- **Validation ciblée :** workflow #52463746445 SUCCESS sur le SHA exact `12150bf1e73e846578c683db0041f385762a0baf` (checkout confirmé dans les logs) ; 277/277 tests réussis, dont le nouveau scénario `AI rescue with a lost team reservation`, 0 échec/annulation/ignoré. Journaux récupérés et contrôlés. [Workflow](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52463746445).
- **Validation complète moteur :** workflow #52463737637 SUCCESS sur le SHA exact `b59d8591dfb6d1df9fce325e9cef6d7f101d548e` ; 527/527 tests réussis, 0 échec/annulation/ignoré. Le commit testé contient la correction moteur ; le test dédié a ensuite été validé dans la suite ciblée ci-dessus. [Workflow](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52463737637).
- **Suite complète incluant le nouveau fichier :** workflow #52463741757 déclenché sur le commit de test `409bdf30241d760932791c500cf465d6288197e5`, actuellement en cours ; son résultat final reste à confirmer.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé ; règles économiques, coût de lancement, durée, coefficients de sauvetage et récompenses inchangés ; pourcentage officiel inchangé. Aucune dépense ni modification de facturation/paiement.
- **Prochain travail :** vérifier la CI V418 sur le SHA final, puis tester le cas d'une équipe de sauvetage avec animal réservé à une autre mission et le cycle multi-mois/sauvegarde.


## V419 — sécuriser l’identité du compagnon au retour des expéditions IA · 29 décembre 2026

- **Rattrapage de continuité :** le journal récupéré au début de cette exécution s'arrêtait à V418 alors que le moteur et les tests contenaient déjà les livraisons V419 à V421. Les jalons intermédiaires sont consignés ici sans modifier les entrées historiques précédentes.
- **Correction :** une expédition IA ne peut plus être validée ni récompensée si son compagnon assigné a disparu, si son identité est devenue ambiguë, s'il est redevenu disponible ou s'il est réservé par une autre mission. L'annulation préserve toute réservation étrangère ou ambiguë et ne libère que les ressources appartenant à la mission.
- **Commits connus :** moteur `6e1a7fad478a621d82613850f8e86a99f35c8a23` ; tests `38558f590e033967d5651a7b3cef0680faad340d`.
- **CI enregistrée :** suite complète #52475121993, **532/532** ; Bloc 1 #52475122045, **281/281** ; identité mensuelle #52475121959, **82/82** ; provisions animaux #52475122177, **49/49**. Ces résultats correspondent aux SHA et exécutions archivés pour ce jalon.
- **Périmètre :** Bloc 1 ; aucune modification des règles économiques.

## V420 — vérifier le compagnon des expéditions du joueur avant toute progression · 29 décembre 2026

- **Correction :** le contrôle d'identité et de réservation du compagnon est appliqué aux expéditions du joueur avant météo, retraite, incidents, progression ou attribution de récompense. Une réservation perdue, absente, ambiguë ou appartenant à une autre mission entraîne une annulation sans récompense ; seule la réservation effectivement détenue par la mission est libérée.
- **Tests :** extension de `player_expedition_production_wiring.test.js` pour contrôler l'ordre de validation et la préservation des réservations étrangères.
- **Périmètre :** Bloc 1 ; les règles de mission, coûts, provisions et récompenses restent inchangés.

## V421 — garantir l'intégrité de l'équipe des expéditions du joueur · 29 décembre 2026

- **Correction moteur :** avant tout effet de mission, les index de l'équipe sont contrôlés : entiers, uniques, présents et toujours réservés par la mission. Une équipe invalide annule l'expédition sans récompense ; seules les réservations encore détenues par cette mission sont libérées.
- **Compatibilité :** les anciennes sauvegardes sans tableau `team` ne provoquent pas d'erreur de lecture ou de retour.
- **Tests :** contrôles de l'ordre des validations, des libérations limitées à la mission propriétaire et du retour des missions historiques sans tableau d'équipe.
- **Validation complète connue :** SHA exact `2a8bdd43caafead1cdc7bfe32cfa2cd98daffe91`, workflow #52484052465 SUCCESS, **538/538** ; Bloc 1 #52484052383 SUCCESS, **287/287**.
- **Périmètre :** Bloc 1 ; pourcentage officiel inchangé.

## V422 — réconcilier un personnage déjà rentré avec sa détention résiduelle · 29 décembre 2026

- **État initial vérifié :** branche publiée `develop/bloc1-v136` ; code de retour des sauvetages, tests de résolution et journal horaire consultés. Le journal présent dans le dépôt ne comportait pas encore les entrées V419 à V421 ; elles sont rétablies ci-dessus à partir des livraisons et validations déjà connues, sans écraser les anciennes entrées.
- **Défaut corrigé :** `completeRescueReturn()` pouvait clôturer une mission dès qu'un personnage était déjà présent au village, tout en laissant sa fiche de prisonnier chez la faction détentrice. La mission ne réconciliait donc pas les deux états.
- **Correction moteur :** si le personnage est déjà au village, une unique fiche de détention résiduelle correspondant à sa faction propriétaire est supprimée sans recréer le résident ; l'événement est consigné des deux côtés et les identifiants/noms de résident secouru sont stabilisés. Si plusieurs fiches correspondantes existent, le moteur refuse la résolution avec `duplicate_prisoner_records` sans mutation. Le retour vérifie également que la faction détentrice correspond à `mission.targetFaction`.
- **Tests ajoutés :** trois cas dans `prisoner_rescue_resolution.test.js` : réconciliation sans doublon, refus de fiches de détention ambiguës sans mutation, refus d'une faction détentrice incorrecte sans mutation.
- **Workflow :** ajout du fichier de test à `.github/workflows/bloc1-regressions.yml`, dans les chemins déclencheurs et la commande de régression ciblée.
- **Commits :** moteur `2fdb2276804535b5737f69ed53894e7ab8c72497` ; tests `7e0248189e3b081c94294b660baa5b55bd281e93`, puis assertions corrigées `7716920f8c516e7e5c47f1b6ea19145a7201c9de` ; workflow `0f3266bf7d408a5f6c6b7ade795e04421e68d8eb`.
- **Validation finale sur le SHA exact `7716920f8c516e7e5c47f1b6ea19145a7201c9de` :** suite complète #52485306554 SUCCESS, **541/541**, 0 échec ; régressions Bloc 1 #52485306426 SUCCESS, **298/298**, 0 échec. Les journaux ont confirmé le checkout de ce SHA et l'exécution des trois nouveaux tests.
- **Échecs intermédiaires :** les premières exécutions sur les commits de test antérieurs ont échoué sur deux assertions de test (ordre du journal de relations et cible non renseignée dans le fixture). Les assertions ont été corrigées, puis les deux workflows finaux ci-dessus ont réussi ; seuls ces résultats finaux sont retenus.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé ; règles économiques, coefficients, coûts, durée et récompenses inchangés ; pourcentage officiel inchangé. Aucune dépense ni modification de facturation ou de paiement.
- **Prochaine priorité :** poursuivre la vérification des transitions des personnages après libération, capture, échange et attente de logement, puis revenir à un chantier fonctionnel de gestion des personnages et de l'économie.



## V423 — refuser les détentions ambiguës lors d'une libération ou d'un échange · 29 décembre 2026

- **État initial vérifié :** branche publiée `develop/bloc1-v136` ; journal horaire relu jusqu'à V422 ; `engine.js`, `prisoner_capture_release_exchange.test.js`, `prisoner_rescue_resolution.test.js`, `save_rescue_mission_roundtrip_three_factions.test.js` et workflow Bloc 1 relus. Les cycles de sauvetage et les attentes de logement sur plusieurs mois sont déjà couverts pour les trois factions ; la priorité utile suivante est l'intégrité de la détention dans les libérations et échanges directs.
- **Défaut :** `resolvePrisonerRelease()` et `resolvePrisonerExchange()` sélectionnaient le premier enregistrement correspondant avec `findIndex`. En présence de plusieurs fiches de détention pour le même identifiant et la même faction propriétaire, une libération ou un échange pouvait donc déplacer un résident tout en laissant une détention résiduelle.
- **Correction moteur :** les deux fonctions recensent désormais tous les enregistrements correspondants avant toute mutation. Zéro correspondance conserve les erreurs existantes (`not_found` / `not_mutual`) ; plusieurs correspondances renvoient `duplicate_prisoner_records` sans transfert de rançon, suppression de fiche, restauration de résident ni modification de l'autre faction. L'échange valide les deux côtés avant de toucher l'un ou l'autre.
- **Fichiers modifiés :** `engine.js`, `prisoner_capture_release_exchange.test.js`, `.github/workflows/bloc1-regressions.yml`.
- **Tests ajoutés :** 3 cas : détention dupliquée lors d'une libération avec rançon, duplication côté A d'un échange, duplication côté B d'un échange. Chaque test vérifie l'absence totale de mutation.
- **Correction des tests :** les deux premiers essais d'intégration ont échoué car les fixtures dupliquaient la fiche dans la mauvaise faction détentrice. Les journaux ont permis d'identifier le mauvais côté ; les fixtures ont été corrigées, sans modifier la règle moteur.
- **Validation ciblée finale :** workflow #52491639668 SUCCESS sur le SHA exact `2cce57a56a3138c115287a9badd2711939cc70aa`, **312/312**, 0 échec. Le journal confirme le checkout du SHA et le passage des trois nouveaux tests.
- **Validation complète finale :** workflow #52491639628 SUCCESS sur le même SHA exact `2cce57a56a3138c115287a9badd2711939cc70aa`, **544/544**, 0 échec. Le journal confirme le checkout du SHA et les trois nouveaux tests.
- **Résultats intermédiaires non retenus :** les runs #52491501946 et #52491489037 ont échoué à cause des fixtures mal orientées (310/312 et 542/544). Après correction, les deux runs finaux ci-dessus sont verts.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé ; règles de capture, capacité de logement, coûts, rançons, valeurs économiques et récompenses inchangés ; avancement officiel inchangé. Aucune dépense, facturation ou modification des paramètres de paiement.
- **Prochaine priorité :** poursuivre l'audit des invariants de détention et de restauration des personnages à travers capture, libération, échange et sauvegarde ; ensuite revenir à une tâche fonctionnelle de gestion des personnages/économie, sans modifier les règles validées.




## V431 — le village devient une planche de BD interactive · 29 décembre 2026
- **Demande intégrée :** généraliser la présentation en planches de bande dessinée interactives dans tout le jeu ; le village doit montrer visuellement les maisons, potagers, réserves, atelier, cuisine, infirmerie, tour de guet et explorations.
- **État initial vérifié :** branche `develop/bloc1-v136` ; l'écran du village utilisait huit boutons de bâtiments dessinés en CSS avec des pictogrammes, des onglets et des encadrés de gestion classiques. Les fonctions de gestion et d'ouverture des lieux existaient déjà.
- **Livraison visuelle :** création de `assets/planche-village-interactive.svg`, une planche originale en huit scènes dessinées, et intégration dans `index.html`. Chaque case est maintenant une zone cliquable superposée à la planche : maisons, potagers, réserves, atelier, cuisine, infirmerie, tour de guet et explorations. Les actions existantes sont conservées ; la case Exploration ouvre la carte.
- **Direction artistique commune :** premières règles de style BD appliquées au bandeau narratif, aux indicateurs, aux onglets, aux cartes de contenu, aux panneaux latéraux et aux boutons d'action. Les panneaux de gestion restent des informations du jeu, mais sont maintenant présentés comme des cases/cartouches de BD.
- **Fichiers modifiés :** `assets/planche-village-interactive.svg`, `index.html`.
- **Périmètre :** Bloc 1 uniquement ; aucun changement aux règles du moteur, à l'économie, aux coûts, aux coefficients ou aux sauvegardes. Aucun pourcentage global augmenté : les autres onglets doivent encore être transformés en véritables planches illustrées propres à leurs scènes ; cette livraison est la première étape de la refonte générale.
- **Validation :** présence de la planche SVG, du lien image dans le rendu du village et des huit zones interactives vérifiées sur la branche. Aucun test automatisé moteur revendiqué pour cette livraison CSS/SVG ; déploiement à confirmer après commit du journal.
- **Coût :** aucune dépense, aucune activation de facturation, aucun changement de moyen de paiement.
- **Suite prioritaire :** remplacer les listes/cartes de Construction, Exploration, Habitants, Diplomatie, Recherche, Bilan et Chronique par des planches BD dédiées, avec cases cliquables et dialogues illustrés, sans perdre les contrôles ni les informations utiles.



## V432 — habitants présentés en cases de BD · 29 décembre 2026
- **Périmètre :** Bloc 1 — Personnages et économie ; aucune règle économique ni donnée de sauvegarde modifiée.
- **État initial :** l'onglet Habitants affichait une liste de fiches de gestion classiques. Chaque fiche contenait les affectations, traits, compétences, santé, fatigue et statut de mission.
- **Modification :** les fiches des habitants sont maintenant présentées comme des cases de BD avec un cartouche de dialogue adapté à leur état (expédition, repos forcé, repos ou activité). Les informations et contrôles existants sont conservés : affectation de métier, édition des traits, compétences, état de santé, fatigue et mission. Le style est responsive et utilise les mêmes contours, bulles et fonds que la planche du village.
- **Fichier modifié :** `index.html`.
- **Contrôles de cohérence effectués :** le rendu contient toujours les appels `assign(i, value)` et `assignTrait(i, trait, checked)` ; le panneau de personnages contient toujours la liste des 11 postes et les détails de compétences/santé/fatigue. Le changement est limité au balisage de présentation et au CSS.
- **Tests GitHub Actions :** lancés sur le commit exact `f9f5f70fd160fb4070c9d5e62e74e79ed551f10d` après modification de `index.html`. Résultats en attente à l'heure de cette entrée : workflow Bloc 1 régressions #52541212451 ; suite complète #52541212271 ; validation recherche active #52541212266 SUCCESS ; provisions des animaux en expédition #52541212323 SUCCESS. Le statut final des deux suites principales sera ajouté après lecture des journaux.
- **Déploiement :** Render LIVE pour le commit `f9f5f70fd160fb4070c9d5e62e74e79ed551f10d`, déploiement `dep-dcps6e7b9u1s738uo9lg`.
- **Avancement officiel :** inchangé ; les autres rubriques ne sont pas encore toutes converties en planches BD dédiées.
- **Coût :** aucune dépense, aucune activation de facturation, aucun changement de paiement.
- **Prochaine priorité :** transformer la rubrique Construction en séquence BD illustrée avec étapes de chantier et choix cliquables, puis Exploration, Relations, Recherche et Chronique, sans perdre les fonctions.



## V433 — rétablir les huit lieux interactifs et le laboratoire · 29 décembre 2026
- **Défaut détecté par la suite complète :** le contrôle existant `village scene displays eight interactive places and keeps their real state` a échoué sur V432/V431 : le nouveau plateau avait remplacé le laboratoire par le bouton d'exploration, et ne satisfaisait plus les contrats d'interface attendus (Cantine, Laboratoire, Terrain à bâtir, Un village à faire grandir).
- **Correction :** la planche conserve huit lieux d'action : Maisons, Cantine, Potagers, Réserves, Atelier, Laboratoire, Infirmerie et Tour de guet. Chaque case appelle maintenant `openVillagePlace(id)`, y compris le laboratoire. L'exploration reste accessible via un bouton narratif distinct sous la planche et ouvre la carte. Les libellés de chantier et de croissance sont rétablis. La classe de compatibilité `village-place` est conservée.
- **Fichier modifié :** `index.html`.
- **Tests antérieurs :** sur V432, le workflow Bloc 1 #52541212451 a réussi (**324/324**). La suite complète #52541212271 a échoué (**555/556**) sur un seul contrat UI : laboratoire manquant dans la planche. Les deux autres workflows du commit V432 (#52541212266 et #52541212323) ont réussi.
- **Revalidation demandée :** les quatre workflows ont été relancés sur le commit correctif exact `eeeb52efced591b7c40b311709b34b95f2567002` : Bloc 1 régressions #52541432589 ; provisions animaux #52541432653 ; recherche active #52541432641 ; suite complète #52541432756. Résultats finaux à compléter après lecture des journaux.
- **Périmètre :** Bloc 1 uniquement ; aucun changement moteur, économie, coût, coefficient, sauvegarde ou règle de faction. Pourcentage officiel inchangé.
- **Déploiement :** en cours de construction au moment de cette entrée.
- **Coût :** aucune dépense ni activation de facturation ; aucun paramètre de paiement modifié.



## V434 — compatibilité CSS des cases de village · 29 décembre 2026
- **Régression précise après V433 :** le contrat UI vérifiait que les boutons de lieux commençaient leur attribut de classe par `class="village-place`. Le rendu avait bien la classe, mais en seconde position derrière `village-comic-hotspot`, ce qui faisait échouer le test de compatibilité.
- **Correction :** ordre des classes corrigé en `class="village-place village-comic-hotspot"`. Aucun changement de comportement ni de règle.
- **Fichier :** `index.html`.
- **Échecs intermédiaires documentés :** V432 avait omis le lieu Laboratoire ; V433 l'a réintégré et a rétabli les huit lieux ainsi que le bouton d'exploration séparé. La suite complète a alors isolé un second écart purement contractuel sur l'ordre des classes. Ces deux causes ont été corrigées, sans modifier les tests.
- **Commit de validation courant :** `09fc13c127633d8da9d3376ab515f5be10fc4aab`.
- **Tests sur ce commit :** Bloc 1 #52541597445 ; provisions animaux #52541597544 ; recherche active #52541597537 ; suite complète #52541597558. À cette entrée, les runs sont encore en cours/queue ; les statuts finaux seront consultés avant clôture de l'exécution.
- **Déploiement :** Render en cours pour ce commit au moment de cette entrée.
- **Avancement officiel :** inchangé ; aucune clôture du Bloc 1 revendiquée.
- **Coût :** aucune dépense, aucune activation de facturation, aucun changement de paiement.



### V434 — résultats finaux vérifiés
- **Commit testé :** `09fc13c127633d8da9d3376ab515f5be10fc4aab`. Les journaux GitHub Actions confirment le checkout de ce commit exact.
- **Bloc 1 régressions #52541597445 :** SUCCESS, **324/324**, 0 échec (job #162560566232).
- **Suite complète #52541597558 :** SUCCESS, **556/556**, 0 échec (job #162560566719). Le test UI des huit lieux, qui échouait dans les deux itérations intermédiaires, passe maintenant.
- **Recherche active #52541597537 :** SUCCESS (job #162560566334).
- **Provisions animaux en expédition #52541597544 :** SUCCESS (job #162560566574).
- **Déploiement Render :** LIVE sur le commit `09fc13c127633d8da9d3376ab515f5be10fc4aab`, déploiement `dep-dcps7fp5efls738p12fg`.
- **Conclusion :** régression corrigée et validations finales vertes. Les résultats d'échec précédents restent dans l'historique et ne sont pas effacés.


## V435 — planche BD interactive de construction · 29 décembre 2026
- **État initial vérifié :** dépôt public `arnorafter/jeu-schtroumpfs`, branche publiée `develop/bloc1-v136`. Le commit de tête avant cette livraison était `bc457095d76c6d2260632e23e7f8fb96b8a7dd41` (V434 — résultats finaux vérifiés). Le suivi V434, le moteur, le rendu du village, la rubrique Construction et le workflow `.github/workflows/bloc1-regressions.yml` ont été relus.
- **Priorité reprise :** le suivi V432/V433 demandait explicitement de transformer Construction en séquence BD illustrée avec choix cliquables, sans perdre les contrôles ni les informations.
- **Livraison visuelle :** création de `assets/planche-construction.svg`, planche originale en cinq cases dessinées : matériaux, plan du chantier, travail des bâtisseurs, suivi de progression et bâtiment terminé. Intégration dans l'onglet Construire avec cinq zones interactives superposées, chacune lançant le bâtiment correspondant.
- **Compatibilité :** les cartes détaillées et leurs coûts/durées sont conservés ; la fonction `build(id)`, la file unique, les tutoriels, le débit des matériaux et la progression mensuelle restent les mécanismes existants. Les cinq hotspots sont désactivés pendant un chantier en cours. Aucun changement de règle économique ni de sauvegarde.
- **Fichiers modifiés :** `assets/planche-construction.svg` (créé) et `index.html` (intégration + CSS responsive).
- **Commits :** planche `c8ddc99e765918a98028f3e070e2e28cc4f88049` ; intégration `1d310ff5b0461254f973d0b5f5bfcb5c7339a7db`.
- **Contrôle pré-CI :** relecture des sources avant modification et remplacement exact du bloc `if(tab==='build')`. L'intégration appelle les cinq identifiants déjà acceptés par `build()` : house, garden, workshop, infirmary, watch. Aucun test automatisé n'est déclaré réussi à cette étape.
- **CI :** les workflows déclenchés par le commit final `1d310ff5b0461254f973d0b5f5bfcb5c7339a7db` doivent être relevés (statuts, SHA checkout, résultats et journaux) avant clôture de la livraison.
- **Déploiement :** automatique via le push sur la branche publiée ; statut Render à confirmer.
- **Avancement officiel :** inchangé. Cette livraison améliore une rubrique, mais ne clôt pas le Bloc 1.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé. Aucune dépense, activation de facturation ou modification des paramètres de paiement.
- **Prochaine priorité :** après CI verte, convertir la carte Exploration en véritable planche BD tout en gardant visibles les destinations découvertes, routes, risques, compagnons et expéditions en cours.

### V435 — vérification finale
- **Commit code testé :** `1d310ff5b0461254f973d0b5f5bfcb5c7339a7db`. Les deux journaux de test confirment explicitement le checkout de ce SHA exact sur `develop/bloc1-v136`.
- **Régressions Bloc 1 #52548011175 :** SUCCESS, **324/324**, 0 échec ; job `162582675951`.
- **Suite complète #52548011116 :** SUCCESS, **556/556**, 0 échec ; job `162582676891`.
- **Recherche active #52548011073 :** SUCCESS.
- **Provisions animaux #52548011281 :** SUCCESS ; le journal du job `162582676917` confirme le checkout du SHA exact et **49/49** tests réussis, 0 échec.
- **Contrôle après commit :** la planche SVG et sa référence dans `index.html` sont présentes sur la branche ; les cinq actions `house`, `garden`, `workshop`, `infirmary`, `watch` sont reliées à `build(id)` ; les cartes de coûts et durées existantes restent présentes.
- **Render :** service statique `jeu-schtroumpfs`, déploiement `dep-dcpsnuk9v7es73fdplpg` en statut **LIVE**. Il sert le commit de suivi `2ed0394f728796cd359a5801fa44883bd3bb399c`, qui inclut le code V435 testé.
- **Conclusion :** livraison V435 validée par les quatre workflows ; aucun échec sur le SHA code testé. Les déploiements intermédiaires sont désactivés automatiquement au profit du déploiement LIVE final.
- **Avancement officiel :** inchangé ; aucun pourcentage ajouté. Bloc 1 reste ouvert ; Bloc 2 non commencé.


## V436 — planche BD du carnet d'exploration · 29 décembre 2026
- **État réel au démarrage :** dépôt public, droits push disponibles, branche publiée `develop/bloc1-v136`. Dernier commit de branche : `a6f213d0c3d261f1be089edebfd8145e77b17d94`. Historique V435 et livraison de continuité V141 relus. La carte Exploration possédait déjà les chemins réels, régions découvertes/inconnues, compagnons, itinéraires calculés, risques et expéditions actives.
- **Tâche :** donner une entrée visuelle BD à cette carte sans remplacer ni simuler les données de jeu existantes.
- **Livraison :** création de `assets/planche-exploration.svg`, quatre cases originales (départ, compagnon, découverte, retour). Intégration dans `index.html` au-dessus de la carte dynamique, avec légende précisant que destinations, chemins, risques et équipes proviennent de l'état réel du jeu.
- **Fichiers modifiés :** `assets/planche-exploration.svg` (créé) ; `index.html` (intégration et CSS responsive).
- **Commits :** illustration `144ac5110390ddff5bb68de78e3a8b78d5dfe75b` ; intégration `2c216020ca194ed9a298fb45ba782afa43bef089`.
- **Contrôle source :** le bloc Exploration existant a été relu avant modification. Carte, graphe d'itinéraires, destinations, compagnons, réservations, expéditions et boutons restent présents sous la nouvelle planche. Aucun changement de règle économique, personnage, sauvegarde ou simulation.
- **CI déclenchée par le push du commit d'intégration :** régressions #52551693055 ; recherche active #52551693056 ; provisions animales #52551692949 ; suite complète #52551693061. Tous doivent être vérifiés sur le SHA exact avant conclusion.
- **Avancement officiel :** inchangé ; livraison visuelle d'une rubrique, pas clôture du Bloc 1. Bloc 2 non commencé.
- **Coût :** aucune dépense, facturation ou modification des paramètres de paiement.

### V436 — résultats finaux et déploiement vérifiés
- **Commit code exact testé :** `2c216020ca194ed9a298fb45ba782afa43bef089`. Les quatre journaux confirment explicitement le checkout de ce SHA.
- **Régressions Bloc 1 #52551693055 :** SUCCESS, **324/324**, 0 échec ; job `162595424937`.
- **Suite complète #52551693061 :** SUCCESS, **556/556**, 0 échec ; job `162595424890`.
- **Recherche active #52551693056 :** SUCCESS, **25/25**, 0 échec ; job `162595425612`.
- **Provisions animaux #52551692949 :** SUCCESS, **49/49**, 0 échec ; job `162595424797`.
- **Render :** service statique `jeu-schtroumpfs`, déploiement `dep-dcpt15bbc2fs73ac69a0` en statut **LIVE** sur le commit de suivi `8beae388bb900610ee81a9533b0bd659a84a19bd`, qui inclut le code V436 testé.
- **Conclusion :** les quatre workflows sont verts ; aucune régression observée par les suites exécutées. La planche BD est ajoutée au-dessus de la carte interactive réelle ; les contrôles de destinations, compagnons, routes, risques et expéditions restent dans le moteur existant.
- **Avancement officiel :** inchangé. Bloc 1 reste ouvert ; Bloc 2 non commencé.
- **Coût :** aucune dépense, activation de facturation ou modification des paiements.


## V437 — dialogues vivants selon le métier et la personnalité · 29 décembre 2026
- **État initial vérifié :** dépôt public, branche publiée `develop/bloc1-v136`, commit précédent de code V436 `2c216020ca194ed9a298fb45ba782afa43bef089`. Le README, le suivi complet (dont V435/V436), le workflow Bloc 1 et les rendus Village/Habitants/Exploration ont été relus. La fiche Habitants montrait déjà les traits, compétences, métiers, santé, fatigue et états de mission/repos, mais la réplique était presque toujours générique.
- **Tâche Bloc 1 :** rendre les cases-dialogues des habitants plus incarnées, sans modifier les règles, les affectations ou les sauvegardes.
- **Code :** ajout de `residentDialogue(x)` dans `index.html`. La priorité est donnée aux états de mission et de repos, puis à des traits distinctifs (curieux, prudent, généreux, farceur, grognon, courageux), puis au métier effectif (jardinier, cueilleur, bâtisseur, soigneur, cuisinier, éclaireur, chercheur, garde, artisan). Une réplique neutre reste disponible pour les autres profils. La sortie est échappée avant insertion HTML.
- **Fichier modifié :** `index.html` uniquement. Blob avant modification `d4b6cbb086e64826fd90d4b7955fbfa2cf8ae191`, blob après `3201ff60df95d62be971b7e225504d1be38174f4`.
- **Commit :** `7436ac2bfe6bcfb75e45086e3fc343f711f04ceb`.
- **Compatibilité :** aucun changement au moteur, à l'économie, aux métiers, aux profils, aux données persistées ou aux calculs mensuels. Le dialogue lit uniquement l'état résident déjà utilisé par la fiche.
- **CI GitHub Actions :** déclenchée sur le commit exact `7436ac2bfe6bcfb75e45086e3fc343f711f04ceb`. Recherche active #52564056023 SUCCESS ; provisions animales #52564056010 SUCCESS. Régressions affectations/repos #52564056028 et suite complète #52564056110 étaient encore en cours à l'écriture initiale de cette entrée ; résultats et journaux à compléter après leur terminaison.
- **Avancement officiel :** inchangé ; une amélioration de présentation/lecture des personnages ne clôt pas le Bloc 1. Bloc 2 non commencé.
- **Coût :** aucune dépense, activation de facturation ou modification des paiements.
- **Prochaine priorité :** vérifier les quatre workflows et le déploiement, puis poursuivre la narration BD des interactions du village sans transformer les rubriques en simples listes.

### V437 — vérification finale
- **SHA code testé :** `7436ac2bfe6bcfb75e45086e3fc343f711f04ceb`. Les quatre journaux de jobs confirment explicitement le checkout de ce commit exact sur `develop/bloc1-v136`.
- **Recherche active #52564056023 :** SUCCESS, **25/25**, 0 échec ; job `162638548980`.
- **Provisions animaux #52564056010 :** SUCCESS, **49/49**, 0 échec ; job `162638548611`.
- **Régressions affectations/repos #52564056028 :** SUCCESS, **324/324**, 0 échec ; job `162638551137`.
- **Suite complète #52564056110 :** SUCCESS, **556/556**, 0 échec ; job `162638548798`.
- **Avertissement non bloquant :** Node affiche `DEP0169` concernant `url.parse()` dans l'environnement de test ; les quatre jobs terminent SUCCESS avec zéro test en échec. Aucun lien démontré avec la modification de dialogue.
- **Render :** service statique `jeu-schtroumpfs`, déploiement `dep-dcpu0029lscs73euvfbg` en statut **LIVE**, commit de suivi `aef318cea8065cc3e5ea9df2b24ccb654a4286e8` contenant le code V437 testé.
- **Conclusion :** livraison V437 validée par les quatre workflows ; le dialogue varie désormais selon les traits et le métier effectif, tout en respectant mission et repos prioritaires. Aucun changement de mécanique ou de données sauvegardées.
- **Avancement officiel :** inchangé ; Bloc 1 reste ouvert ; Bloc 2 non commencé.
- **Coût :** aucune dépense, facturation ou modification des paramètres de paiement.
- **Prochaine priorité :** approfondir les interactions racontées en cases BD dans les lieux du village, avec conséquences liées aux états réels des habitants.


## V438 — le village panoramique devient l'écran principal · 29 décembre 2026
- **État réel au démarrage :** dépôt public `arnorafter/jeu-schtroumpfs`, branche publiée `develop/bloc1-v136`. Dernier commit de continuité V437 relu : `a027e5ec8b088381bbbe1446bd748fd72efa20d3`. README, historique complet V435–V437, rendu principal `index.html`, SVG village interactif et workflow `bloc1-regressions.yml` relus avant modification.
- **Demande intégrée :** remplacer la succession de cases BD par une grande vue d'ensemble du village, avec les lieux installés dans des maisons-champignons clairement nommées ; un clic doit ouvrir une page dédiée au bâtiment et ses actions.
- **Illustration créée :** `assets/village-panorama.svg`, paysage original horizontal 1500×850 : clairière, reliefs, bosquets, ruisseau, chemins et huit maisons-champignons de silhouettes/couleurs distinctes. Les libellés sont inscrits directement sur les toits : MAISONS, CANTINE, POTAGERS, RÉSERVES, ATELIER, LABORATOIRE, INFIRMERIE, TOUR DE GUET.
- **Navigation principale :** `renderVillageScene()` affiche la grande planche panoramique au lieu de huit vignettes. Huit zones de clic transparentes sont positionnées sur les champignons et conservent les identifiants de lieux existants. Sur écran étroit, le panorama reste lisible par défilement horizontal.
- **Page dédiée au lieu :** `openVillagePlace(id)` ouvre désormais une vraie page plein écran dans l'application, avec retour explicite au village, titre et illustration, description, données actuelles issues de la partie (habitants, niveaux, réserves, sécurité, projet actif) et raccourci vers l'onglet d'actions existant. Les tutoriels de première visite sont conservés.
- **Compatibilité :** les huit identifiants `homes`, `kitchen`, `garden`, `warehouse`, `workshop`, `laboratory`, `infirmary`, `watch` restent raccordés à leurs onglets d'action actuels. Aucun changement de règles économiques, de calcul mensuel, d'affectation, de sauvegarde ou de simulation. Le laboratoire reste honnêtement présenté comme lieu à développer physiquement ; ses recherches restent pilotées dans l'onglet Recherche existant.
- **Fichiers modifiés :** `assets/village-panorama.svg` (créé) ; `index.html` (panorama, zones interactives, pages plein écran, CSS responsive) ; `village_panorama_navigation.test.js` (nouveau contrat de test) ; `.github/workflows/bloc1-regressions.yml` (ajout du test ciblé).
- **Commits principaux :** illustration `9ce6c4d563dc140c0f0d0de8056c838fe62c559d` ; intégration et navigation `28ead002e49b32d2345e7aa594098a318d58aed5`, corrections et contrat de compatibilité jusqu'à `f7a8a400ab92d4c7a57bbe25d601d23658f687a6` ; tests finalisés sur le commit `946b37ebcd8a0b0825b30ffcb3268af55d52ac39`.
- **Débogage transparent :** les premiers essais CI ont détecté (1) un appel à `esc` dans le renderer isolé par le test existant, (2) le contrat de compatibilité qui exigeait la classe `village-place` et le texte historique « Un village à faire grandir », et (3) un matcher trop strict dans le nouveau test. Ces trois points ont été corrigés. Les runs intermédiaires en échec ne sont pas effacés de l'historique ; seuls les résultats du SHA final ci-dessous valident la livraison.
- **Avancement officiel :** inchangé. Cette amélioration d'interface ne clôt pas le Bloc 1. Bloc 2 non commencé.
- **Coût :** aucune dépense, activation de facturation ou modification des paramètres de paiement.

### V438 — tests finaux et déploiement vérifiés
- **Commit exact testé :** `946b37ebcd8a0b0825b30ffcb3268af55d52ac39`. Les deux journaux confirment explicitement le checkout de ce SHA sur `develop/bloc1-v136`.
- **Suite complète #52574573876 :** SUCCESS, **559/559**, 0 échec ; job `162675215205`.
- **Régressions Bloc 1 #52574574139 :** SUCCESS, **327/327**, 0 échec ; job `162675216881`. Les trois nouveaux tests panorama/navigation sont compris dans les 327.
- **Contrôle final du dépôt :** huit libellés sont présents dans le SVG ; `index.html` référence le panorama ; les huit hotspots conservent les identifiants métier et ouvrent la page dédiée ; les données de page sont liées à l'état courant ; les onglets d'action existants restent la destination des boutons.
- **Render :** service statique `jeu-schtroumpfs`, déploiement `dep-dcpuq7jsgfls73d64t30`, commit `946b37ebcd8a0b0825b30ffcb3268af55d52ac39`, statut **LIVE**.
- **Conclusion :** le nouvel écran principal est livré et validé par les deux workflows sur le SHA exact. Le joueur voit le village entier et entre dans chaque bâtiment depuis son champignon.
- **Avancement officiel :** inchangé ; Bloc 1 reste ouvert ; Bloc 2 non commencé.
- **Coût :** aucune dépense, facturation ou modification des paramètres de paiement.


## V439 — planches BD dynamiques dans les huit lieux du village · 29 décembre 2026

- **État initial vérifié :** branche `develop/bloc1-v136`, continuité V438 relue dans le suivi ; état du moteur et de l'interface `index.html`, SVG panoramique, workflow Bloc 1 et tests de navigation consultés.
- **Tâche Bloc 1 :** les pages des huit champignons affichaient une description et des statistiques, mais aucune scène racontée à partir de l'état réel du village. La priorité V438 demandait explicitement de relier les interactions des lieux à l'état des habitants.
- **Livraison interface :** ajout de `renderVillagePlaceComic(id)`. Chacun des huit lieux affiche maintenant une planche originale en trois cases : un habitant réel (nom, métier et réplique issue de son état), la situation réelle du lieu (stocks, service, niveau, projet, santé ou sécurité), puis une conséquence/conseil calculé à partir de ces données.
- **Couverture :** Maisons, Cantine, Potagers, Réserves, Atelier, Laboratoire, Infirmerie et Tour de guet. Les scènes réagissent aux valeurs courantes ; par exemple pénurie alimentaire, capacité de logement, progression du projet de recherche, santé moyenne et couverture de garde.
- **Sécurité / compatibilité :** nom et réplique de l'habitant échappés avant insertion HTML ; aucune ressource distante ; aucune règle économique, aucun coefficient de production, coût, durée ou effet de faction modifié. Les boutons d'action et les tutoriels de lieu restent en place. Mise en page trois cases sur grand écran, empilée sur mobile.
- **Fichiers modifiés :** `index.html` ; nouveau `village_place_comic.test.js` ; `.github/workflows/bloc1-regressions.yml` (déclenchement et exécution du nouveau test) ; présent fichier de suivi.
- **Commits :** interface `8828bc28ae1b1b331aed34aecc8724b7e2992ac1` ; test `32038f82ac2457ca57aee1115c4bdea67ed14474` ; workflow `49c019067c3260ee2ecfe2505b026c75749a7131`.
- **Tests GitHub Actions :**
  - Suite complète #52576639080, commit testé `32038f82ac2457ca57aee1115c4bdea67ed14474` : **SUCCESS, 563/563**, 0 échec, 0 annulé, 0 ignoré.
  - Régressions Bloc 1 #52576647509, commit testé `49c019067c3260ee2ecfe2505b026c75749a7131` : **SUCCESS, 331/331**, 0 échec.
  - Recherche active #52576632782, commit testé `8828bc28ae1b1b331aed34aecc8724b7e2992ac1` : **SUCCESS, 25/25**, 0 échec.
- **Déploiement :** Render `jeu-schtroumpfs`, commit `49c019067c3260ee2ecfe2505b026c75749a7131`, déploiement `dep-dcpuvhrki81s73bbgl9g` : **LIVE**.
- **Avancement officiel :** inchangé. La planche dynamique améliore les huit pages de lieu mais ne clôt pas le Bloc 1. Bloc 2 non commencé.
- **Coût :** aucune dépense, facturation ou modification des paramètres de paiement.
- **Travail restant avant clôture Bloc 1 :** consolider les systèmes encore incomplets au-delà de l'interface (notamment recherche et état/réparation des bâtiments), en retrouvant d'abord les décisions et paramètres historiques validés plutôt qu'en inventant de nouveaux coefficients. Vérifier ensuite sauvegardes, trois factions et simulations longues.


## V440 — narration BD sûre pour les habitants en mission ou en conflit d’identité · 29 décembre 2026

- **État initial vérifié :** dépôt public `arnorafter/jeu-schtroumpfs`, branche de travail publiée `develop/bloc1-v136`. README, historique V439, `index.html`, `village_place_comic.test.js` et workflow `.github/workflows/bloc1-regressions.yml` relus. La suite ciblée inclut déjà `village_place_comic.test.js`.
- **Tâche Bloc 1 :** compléter les tests de la narration BD des lieux sur deux états limites qui influencent directement la représentation des personnages : un habitant en mission et une liste ne contenant que des identités en conflit.
- **Modification :** ajout de deux tests de contrat dans `village_place_comic.test.js`. Le premier vérifie qu'un habitant uniquement disponible via le dernier recours narratif est présenté avec sa réplique d'expédition, et non comme un travailleur disponible. Le second vérifie qu'un habitant marqué `identityConflict` n'est jamais affiché et que la narration utilise le repli neutre du village.
- **Fichier modifié :** `village_place_comic.test.js` uniquement ; aucun code moteur, aucune règle économique, aucun coefficient ni aucune sauvegarde modifiés.
- **Commit :** `684ed43b9f2ccbe669029ae9a89a92bd391fe892`.
- **Validation locale :** aucun runtime Node local n'a été exécuté dans cette session. Le workflow GitHub existant couvre ce fichier, mais l'interrogation des runs associés au SHA exact n'a retourné aucun run au moment de ce relevé ; aucun PASS CI n'est donc revendiqué. Vérification CI à reprendre sur ce SHA exact.
- **Pourcentage officiel :** inchangé. Aucun jalon du Bloc 1 n'est clôturé par ces tests complémentaires.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé ; aucune dépense, facturation ou modification des paramètres de paiement.
- **Prochain travail :** obtenir et contrôler les résultats GitHub Actions du SHA `684ed43b9f2ccbe669029ae9a89a92bd391fe892`, puis poursuivre l'audit fonctionnel des systèmes Bloc 1 encore incomplets (recherche et cycle de vie/réparation des bâtiments) en s'appuyant sur les décisions historiques validées.


### V440 — rectification du fixture et seconde validation CI

- Le premier passage sur `684ed43b9f2ccbe669029ae9a89a92bd391fe892` a révélé un défaut dans le test ajouté, pas dans le moteur : le renderer isolé utilisait un faux `residentDialogue` constant, qui ne reproduisait pas la réplique réelle d'un habitant en mission. Résultat initial : suite complète **564/565**, régressions ciblées **332/333** ; le scénario d'identité en conflit réussissait.
- **Correction du test :** le fixture reproduit maintenant la branche mission de `residentDialogue` lorsqu'un `missionId` est présent. Aucun changement de code applicatif.
- **Commit corrigé :** `b6797741efd7334af4281605a8cbf54dea4a3f87`.
- **CI de reprise sur ce SHA exact :** régressions Bloc 1 #52584986446 (run 596) et suite complète #52584986959 (run 436) créées ; checkout exact et installation Node terminés ; exécution des tests encore en cours au relevé. Aucun résultat final PASS revendiqué. Vérifier les deux conclusions et journaux avant clôture.
- **Avancement officiel :** inchangé ; aucun pourcentage ajouté. Bloc 1 seulement ; Bloc 2 non commencé.


### V440 — validation finale CI sur le code corrigé

- **SHA exact testé :** `b6797741efd7334af4281605a8cbf54dea4a3f87`. Les deux journaux confirment le fetch et le checkout de ce SHA sur `develop/bloc1-v136`.
- **Régressions Bloc 1 #52584986446 (run 596), job `162711414656` : SUCCESS — 333/333, 0 échec, 0 annulé, 0 ignoré.** Les tests 331 et 332 couvrent respectivement l'habitant en mission et l'identité en conflit.
- **Suite complète #52584986959 (run 436), job `162711417285` : SUCCESS — 565/565, 0 échec, 0 annulé, 0 ignoré.** Le journal conserve l'intégralité du résultat TAP.
- **Premier essai conservé dans l'historique :** les runs #52584883570 et #52584883573 ont échoué sur le faux dialogue constant du fixture. Le fixture a été corrigé puis les deux suites ont été rejouées sur le SHA final ; aucun échec résiduel.
- **Avancement officiel :** inchangé ; cette couverture supplémentaire ne clôt pas une tâche de suivi pondérée. Bloc 1 toujours ouvert ; Bloc 2 non commencé.


## V441 — clôture fonctionnelle du cycle de recherche et de son registre · 29 décembre 2026

- **État initial vérifié :** branche publiée `develop/bloc1-v136`. README et historique V440 relus. Le fichier `SUIVI/CONTINUITE.md` n'existe pas sur cette branche (404) ; les décisions et priorités disponibles ont été reprises depuis `SUIVI/AVANCEMENT_HORAIRE.md`. Fichiers `engine.js`, `index.html`, `research_ledger_save_migration.test.js`, `research_ledger_ui_contract.test.js`, `active_research_workforce.test.js`, `ai_research_workforce_priority.test.js` et workflow Bloc 1 inspectés.
- **Constat :** le registre était sauvegardé et alimenté par les chercheurs, mais un projet pouvait dépasser 100 %, rester sélectionné indéfiniment et continuer à réserver inutilement des travailleurs. Le catalogue ne contient actuellement qu'un projet, `forest_study`. Aucun document de conception consulté ne fournit un catalogue, des coûts ou des effets technologiques validés ; ils n'ont donc pas été inventés.
- **Modification moteur :** progression plafonnée à 100 %. À l'atteinte du seuil, le projet reçoit `completed: true`, un déblocage portant son identifiant et son nom est ajouté une seule fois, puis `activeProjectId` est remis à `null`. Le résultat mensuel expose `completedResearchProjectId`. Les mois suivants n'affectent plus de travailleur au projet achevé ; sa progression et son déblocage restent persistés dans le registre existant.
- **Test ajouté :** `active_research_workforce.test.js` couvre le passage de 99,9 à 100 %, le statut terminé, le déblocage unique, la libération du poste de recherche et l'absence de progression/fatigue supplémentaire au mois suivant.
- **Fichiers applicatifs/tests modifiés :** `engine.js`, `active_research_workforce.test.js`. Aucun changement à `index.html`, aux coûts, coefficients économiques, règles de faction ou sauvegardes historiques.
- **Commit de code et test :** `c6b2ac326b3f1bd6405f1b3e18b66b943058ea18`. Le workflow a checkout ce SHA exact sur `develop/bloc1-v136`.
- **CI GitHub Actions sur le SHA exact :**
  - Validation recherche active #52592618560 (run 216), job `active-research` : **SUCCESS**.
  - Suite complète du dépôt #52592618500 (run 438), job `full-node-test-suite` : **SUCCESS** ; étape « Run every repository test file » et conservation du journal terminées avec succès. Artifact `bloc1-full-test-log` conservé.
  - Régressions Bloc 1 #52592618545 (run 598), job `legacy-rest-regressions` : **SUCCESS** ; étape « Run focused Bloc 1 regression tests » terminée avec succès.
- **Avancement officiel :** aucun pourcentage global modifié. Le cycle technique du registre de recherche est désormais clôturé pour le projet actuellement défini. Le catalogue de recherches supplémentaires, coûts et effets demeure à spécifier avant d'être implémenté ; ce n'est pas introduit ici faute de règles validées.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé. Aucune dépense, facturation ni modification des paramètres de paiement.
- **Prochain travail Bloc 1 :** cycle de vie, état et réparation des bâtiments, en recherchant les règles historiques avant toute modification.


## V442 — intégrité des états de bâtiments dans les sauvegardes · 29 décembre 2026

- **État initial :** branche `develop/bloc1-v136`, historique V441 relu. `SUIVI/CONTINUITE.md` absent (404). Les contrats existants `building_condition_save_migration.test.js`, `monthly_building_economy_contract.test.js`, `building_services_three_faction_contract.test.js` et le workflow de régressions ont été examinés.
- **Constat :** la migration V16 initialise les bâtiments construits à 100 % et conserve les états existants, mais le parseur acceptait des valeurs finies impossibles (inférieures à 0 ou supérieures à 100) pour les bâtiments du joueur comme pour ceux des factions IA.
- **Correction :** le parseur de sauvegarde rejette désormais les états de bâtiment hors intervalle 0–100 avec les motifs déjà établis `invalid_building_condition` et `invalid_ai_building_condition`. Les valeurs valides existantes et la migration additive restent inchangées ; aucune dégradation, réparation automatique, coût ou coefficient nouveau n'est introduit.
- **Tests ajoutés :** `building_condition_save_migration.test.js` couvre les bornes négatives et supérieures à 100 pour le joueur et l'IA.
- **Fichiers applicatifs/tests :** `engine.js`, `building_condition_save_migration.test.js`.
- **Commit code/tests :** `89e76925aeb5e4b9f1349a206938d90275a64be8`.
- **CI déclenchée sur ce SHA exact :** suite complète #52597070625 (run 440) et régressions Bloc 1 #52597070718 (run 600). Les deux ont confirmé le checkout du SHA ; exécution encore en cours lors de la rédaction initiale de cette entrée. Conclusions finales à ajouter après vérification.
- **Avancement officiel :** inchangé. Ce correctif ferme un défaut d'intégrité des sauvegardes, mais ne prétend pas livrer le cycle de dégradation/réparation en jeu. Bloc 1 ouvert ; Bloc 2 non commencé.
- **Prochain travail :** auditer le raccordement réel de `buildingCondition` au cycle mensuel et à l'interface, puis spécifier uniquement à partir de règles déjà validées les éventuelles opérations de maintenance/réparation.
- **Coût :** aucune dépense, facturation ou modification des paramètres de paiement.


### V442 — résultats définitifs CI

- **SHA exact confirmé par les objets Actions :** `89e76925aeb5e4b9f1349a206938d90275a64be8`, branche `develop/bloc1-v136`.
- **Suite complète #52597070625 (run 440), job `full-node-test-suite` : SUCCESS.** Checkout, Node.js 22, étape « Run every repository test file » et archivage du journal : succès.
- **Régressions Bloc 1 #52597070718 (run 600), job `legacy-rest-regressions` : SUCCESS.** Checkout, Node.js, étape « Run focused Bloc 1 regression tests » : succès.
- Les deux exécutions sont terminées avec conclusion `success`; aucun échec résiduel signalé par les jobs.


## V443 — initialisation des états de bâtiments dans le cycle mensuel · 29 décembre 2026

- **État initial vérifié :** branche publiée `develop/bloc1-v136`, README et historique V442 relus. `SUIVI/CONTINUITE.md` absent (404). Les contrats de maintenance mensuelle, services des trois factions, migration de sauvegarde et le workflow de régressions ont été inspectés.
- **Constat :** V442 avait sécurisé la migration des sauvegardes, mais `buildingCondition` n'était consulté que dans le chemin de sauvegarde. Un nouvel acteur vivant exécutant `monthly()` sans avoir été préalablement chargé depuis une sauvegarde ne recevait aucun état initial pour ses bâtiments construits. Le moteur ne comporte toujours aucune règle validée de dégradation ni d'action de réparation ; aucune cadence, pénalité ou dépense de réparation n'a été inventée.
- **Correction moteur :** à l'entrée de `monthly()`, chaque bâtiment construit (niveau strictement positif) reçoit un état initial de 100 uniquement si son entrée est absente. Les états déjà présents, y compris les bâtiments endommagés à 0 ou 72 et les enregistrements explicites d'anciens bâtiments, sont conservés. Les bâtiments au niveau zéro ne reçoivent pas de nouvel état. La règle est commune au village bleu, à la faction noire et aux Schtroumpfettes.
- **Tests ajoutés :** `monthly_building_economy_contract.test.js` vérifie l'initialisation des trois factions, la conservation d'un état endommagé, l'absence de création pour un bâtiment non construit et la conservation des enregistrements explicites. Les coefficients d'entretien et les services restent inchangés.
- **Fichiers modifiés :** `engine.js`, `monthly_building_economy_contract.test.js`.
- **Commit code/tests :** `0a1ac13a7d69c9690d33cf78c5ffdb754faaf0e0` (le changement moteur est dans son parent immédiat `1daea70ef071c1c84acefda8de86d3daf4012e1c)).
- **CI GitHub Actions :** les runs #52607402864 (suite complète, run 442) et #52607402684 (régressions Bloc 1, run 602) ont checkout le commit exact `0a1ac13a7d69c9690d33cf78c5ffdb754faaf0e0` sur `develop/bloc1-v136`. Job `full-node-test-suite` : **SUCCESS**, étapes de tests et d'archivage du journal terminées. Job `legacy-rest-regressions` : **SUCCESS**, étape de tests ciblés terminée. Artifact `bloc1-full-test-log` conservé (ID 18179639524).
- **Avancement officiel :** inchangé. L'initialisation en mémoire est raccordée, mais la dégradation et la réparation jouables ne sont pas livrées et restent à définir/valider. Bloc 1 ouvert ; Bloc 2 non commencé.
- **Prochain travail :** auditer les contrats de construction et les ressources disponibles pour déterminer si une règle de réparation a déjà été validée ; sinon, conserver explicitement ce manque sans fabriquer de coûts ou coefficients. Poursuivre les autres contrôles économiques des trois factions.
- **Coût :** aucune dépense, facturation ou modification des paramètres de paiement.


## V444 — état initial appliqué immédiatement à la fin des constructions · 29 décembre 2026

- **État initial vérifié :** branche publiée `develop/bloc1-v136`, README et historique V443 relus. `SUIVI/CONTINUITE.md` absent (404) ; le journal horaire reste le document de continuité disponible. Les contrats `monthly_building_economy_contract.test.js`, `building_condition_save_migration.test.js`, `ai_specialized_building_development.test.js`, `ai_construction_month_loop_wiring.test.js` et `three_faction_autonomous_building_simulation.test.js` ont été examinés.
- **Constat :** les constructions terminées par le joueur et les constructions IA ajoutaient bien le bâtiment à `buildings`, mais ne créaient pas immédiatement son entrée dans `buildingCondition`. L'état initial à 100 n'était ajouté qu'au passage mensuel suivant. L'interface pouvait donc observer un bâtiment nouvellement construit sans état de conservation pendant un cycle.
- **Correction moteur IA (`engine.js`) :** à la fin d'une construction IA d'un bâtiment (hors maison), création de l'entrée à 100 si absente. Les enregistrements explicites préexistants sont préservés. Les maisons continuent d'utiliser le compteur `houses` et ne reçoivent pas de faux identifiant de bâtiment.
- **Correction construction joueur (`index.html`) :** la finalisation d'un chantier initialise immédiatement `state.buildingCondition[id]` à 100 si absent, après incrément du niveau et avant clôture du chantier. Un état explicite existant n'est pas écrasé.
- **Tests :** assertions ajoutées dans `ai_specialized_building_development.test.js` pour l'initialisation immédiate du bâtiment IA et la préservation d'un état existant ; nouveau `building_condition_construction_completion.test.js` vérifiant le branchement joueur et la cohérence du défaut 100 côté joueur/IA. Le nouveau fichier est ajouté au déclencheur et à la commande du workflow ciblé `.github/workflows/bloc1-regressions.yml`.
- **Fichiers modifiés :** `engine.js`, `index.html`, `ai_specialized_building_development.test.js`, `building_condition_construction_completion.test.js`, `.github/workflows/bloc1-regressions.yml`.
- **Commit final code/tests/workflow :** `25cdc7322fa735ea9231a36ff12fef8bc0257229`. Les fichiers ont été relus après écriture sur la branche publiée.
- **CI GitHub Actions :** régressions Bloc 1 #52616391454 (run 606), job `legacy-rest-regressions` : **SUCCESS**. Le journal de checkout confirme explicitement le fetch du SHA exact `25cdc7322fa735ea9231a36ff12fef8bc0257229` sur `develop/bloc1-v136`. Node.js configuré ; commande ciblée terminée avec **341 tests réussis, 0 échec, 0 annulé, 0 ignoré**. Le journal confirme l'exécution des trois nouveaux cas de construction/conservation.
- **Limite de validation :** le workflow de suite complète du dépôt n'a pas été déclenché sur ce push ; seul le workflow ciblé de régressions est disponible pour cette livraison. Ne pas présenter ces 341 tests comme la suite totale du dépôt.
- **Règles préservées :** aucun taux de dégradation, coût, matériau de réparation ou coefficient nouveau. Aucun changement de maintenance, de production, de capacité, de migration historique ou d'équilibrage des factions.
- **Avancement officiel :** inchangé. Le raccordement de l'état initial au moment de construction est terminé et vérifié ; le cycle de dégradation/réparation reste non défini par les règles disponibles. Bloc 1 ouvert ; Bloc 2 non commencé.
- **Prochain travail :** poursuivre l'audit des contrats économiques et de bâtiments déjà validés, sans inventer de règle de dégradation/réparation ; vérifier les autres chemins de construction et les simulations des trois factions.
- **Coût :** aucune dépense, facturation ou modification des paramètres de paiement.


## V445 — simulation de construction vérifiée pour les trois factions · 29 décembre 2026

- **État initial vérifié :** branche publiée `develop/bloc1-v136` présente. README et journal horaire relus ; `SUIVI/CONTINUITE.md` reste absent (404). Les contrats de maintenance, l'initialisation mensuelle, les constructions IA, le raccordement de la boucle mensuelle et la simulation autonome des trois factions ont été inspectés.
- **Constat / objectif :** les tests V444 couvraient l'initialisation immédiate d'un bâtiment IA sur des cas isolés, mais la simulation autonome sur trois ans ne contrôlait pas cette garantie au moment réel de chaque fin de chantier, pour chacune des trois factions.
- **Modification de test :** dans `three_faction_autonomous_building_simulation.test.js`, chaque achèvement d'un bâtiment spécialisé (hors maison, qui reste suivie par `houses`) vérifie désormais que `buildingCondition[id]` vaut immédiatement 100. L'assertion est exécutée au fil des 36 mois simulés pour les villages bleu, noir et Amazones. Aucune règle économique, aucun coût, coefficient ou comportement de jeu n'a été changé.
- **Commit test :** `6f7b80ffacda437d9b570e45fe8c133fc2715c9d`. Le fichier a été relu sur la branche publiée après écriture.
- **CI ciblée Bloc 1 :** run #607, ID `52622486310`, job `legacy-rest-regressions` ID `162840267573` : **SUCCESS**, 341 tests réussis, 0 échec, 0 annulé, 0 ignoré. Le journal du job confirme le checkout de `develop/bloc1-v136` et l'exécution de la simulation trois factions.
- **Suite complète :** run #447, ID `52622485782`, job `full-node-test-suite` ID `162840267215` : **SUCCESS**. Les logs confirment 135 fichiers de tests découverts, **573 tests réussis, 0 échec**, durée 12,05 s. L'artifact `bloc1-full-test-log` (ID 18186353286) a été conservé.
- **Correspondance du code testé :** les deux runs ont pour SHA exact `6f7b80ffacda437d9b570e45fe8c133fc2715c9d`, branche `develop/bloc1-v136`.
- **Avancement officiel :** inchangé ; ce travail renforce la couverture de régression et ne clôt pas à lui seul le Bloc 1. Bloc 1 ouvert ; Bloc 2 non commencé.
- **Prochain travail :** poursuivre l'audit des autres chemins de construction et des transitions économiques réellement présentes, sans inventer de règles de dégradation ou de réparation.
- **Coût :** aucune dépense, facturation ou modification des paramètres de paiement.


## V446 — parité des contrats de construction joueur / IA · 29 décembre 2026

- **État initial vérifié :** branche `develop/bloc1-v136` relue ; journal horaire consulté ; `SUIVI/CONTINUITE.md` toujours absent (404). Audit des seuls points d'entrée construction du joueur (`build`, `advanceConstruction`) et des fonctions IA (`startAIConstruction`, `advanceAIConstruction`) dans `index.html` et `engine.js`.
- **Constat :** les coûts et durées partagés sont actuellement alignés dans le code, mais le contrôle de régression ne comparait explicitement que l'atelier. Un futur changement pouvait donc désynchroniser la maison, l'infirmerie ou la tour de guet sans alerte.
- **Modification :** ajout dans `ai_specialized_building_development.test.js` d'un test qui lit les contrats réels du moteur et de l'interface et compare, pour maison, atelier, infirmerie et tour de guet, les coûts bois/pierre/fibres et la durée de construction. Le potager n'est pas comparé car il n'existe pas dans le plan de construction autonome IA. Aucun coût, durée, effet ou règle de jeu n'a été modifié.
- **Commit final de test :** `dd491132bde96279421c289d0243a6a272d93586`. Le fichier final a été relu sur la branche publiée ; le test ajouté y est présent.
- **CI ciblée Bloc 1 :** run #609, ID `52622954375`, job `legacy-rest-regressions` ID `162841865518` : **SUCCESS**, 342 tests réussis, 0 échec. Le nouveau test apparaît comme test 42 dans les logs.
- **Suite complète :** run #449, ID `52622954380`, job `full-node-test-suite` ID `162841863488` : **SUCCESS**, 135 fichiers découverts, **574 tests réussis, 0 échec**. Le nouveau test apparaît comme test 72. Artifact `bloc1-full-test-log` ID 18185449878 conservé.
- **Correspondance :** les deux workflows ont testé le SHA exact `dd491132bde96279421c289d0243a6a272d93586` sur `develop/bloc1-v136`.
- **Avancement officiel :** inchangé ; ce verrouillage de parité complète les tests, mais ne suffit pas à clôturer le Bloc 1. Bloc 1 ouvert ; Bloc 2 non commencé.
- **Prochain travail :** poursuivre l'audit des autres transitions de l'économie et des constructions, notamment la cohérence des sauvegardes et de l'évolution des niveaux de potager, sans ajouter de paramètres non validés.
- **Coût :** aucune dépense, facturation ou modification des paramètres de paiement.


## V447 — verrouillage de la sauvegarde des potagers multi-niveaux · 29 décembre 2026

- **État initial vérifié :** branche publiée `develop/bloc1-v136` présente. README, journal horaire, moteur, interface, test de migration des états de bâtiments et workflow ciblé relus. `SUIVI/CONTINUITE.md` absent (404).
- **Constat :** les potagers sont les seuls bâtiments explicitement multi-niveaux dans l'interface de construction : chaque chantier achevé incrémente `buildings.garden`. La migration et la sauvegarde couvraient déjà les valeurs de bâtiments, mais aucun test dédié ne verrouillait simultanément la conservation des niveaux de potager et de leurs états pour les trois factions.
- **Modification :** ajout d'un test de cycle réel `writeSaveToStorage` / `readSaveFromStorage` dans `building_condition_save_migration.test.js`. Il vérifie les niveaux 4 (joueur), 3 (faction noire) et 2 (Amazones), ainsi que les états de conservation respectifs, sans perte ni normalisation destructive. Aucun coût, rendement, durée ou règle économique n'a été changé.
- **Fichier modifié :** `building_condition_save_migration.test.js`.
- **Commit code/test :** `baa10f189b40ce455d5ce8cda2b102007b2d24fa`. Commit et diff vérifiés via GitHub ; fichier relu sur la branche publiée, blob `44b63d10ed530b1d13b195a06188dc93d0fe29a3`.
- **Tests :** le workflow ciblé est configuré pour se déclencher sur ce fichier. À l'heure de cette entrée, l'API GitHub n'a pas encore exposé de run associé à ce SHA ; aucun résultat de test n'est donc revendiqué. La validation CI reste à confirmer et le test ne doit pas être considéré comme livré/vérifié avant ce retour.
- **Avancement officiel :** inchangé. Ce verrouillage de sauvegarde est un contrôle de régression supplémentaire, pas la clôture du Bloc 1. Bloc 1 ouvert ; Bloc 2 non commencé.
- **Prochain travail :** confirmer la CI sur le SHA exact `baa10f189b40ce455d5ce8cda2b102007b2d24fa`, puis poursuivre l'audit des effets économiques réels du niveau de potager et de leur persistance après plusieurs cycles mensuels, sans inventer de coefficients.
- **Coût :** aucune dépense, facturation ou modification des paramètres de paiement.


### V447 — complément de validation CI

- **Régressions Bloc 1 :** run #610, ID `52627903866`, job `legacy-rest-regressions` ID `162858610325` : exécution terminée avec succès. Les logs téléchargés donnent **343 tests réussis, 0 échec, 0 annulé, 0 ignoré**.
- **Suite complète :** run #450, ID `52627904009`, job `full-node-test-suite` ID `162858610956` : le job avait terminé le checkout et Node.js 22, mais l'étape de test était encore en cours lors du dernier relevé ; les logs de ce job n'étaient pas encore accessibles (404 BlobNotFound). Aucun résultat complet n'est revendiqué à ce stade.
- **SHA testé :** les deux runs sont associés au commit code/test exact `baa10f189b40ce455d5ce8cda2b102007b2d24fa`. Le commit de suivi documentaire ultérieur n'est pas le SHA testé.


## V448 — validation des états de bâtiment avant écriture de sauvegarde · 30 décembre 2026

- **État initial vérifié :** branche publiée `develop/bloc1-v136` présente ; README, journal horaire, moteur, interface et tests de migration consultés. `SUIVI/CONTINUITE.md` absent (404), comme lors des vérifications précédentes.
- **Constat reproductible :** le parseur de sauvegarde refusait les valeurs de `buildingCondition` hors plage ou de mauvais type, mais `serializeSaveState` ne réalisait pas ce même contrôle. L'API d'écriture pouvait donc accepter et stocker une sauvegarde que le lecteur rejetterait ensuite. Cela concernait l'état du joueur et celui des factions IA.
- **Correction :** le sérialiseur applique désormais les mêmes contrôles de structure, de type numérique fini et d'intervalle 0–100 que le parseur, avec les raisons `invalid_building_condition` et `invalid_ai_building_condition`. Aucune règle d'usure, coût, production ou économie n'a été changée.
- **Tests ajoutés :** rejets des états invalides joueur et IA (null, tableau, texte, valeurs sous 0 ou au-dessus de 100, valeurs non finies) ; vérification que l'écriture invalide ne remplace jamais une sauvegarde existante.
- **Fichiers modifiés :** `engine.js`, `building_condition_save_migration.test.js`.
- **Commits :** moteur `04a84fc85e7d972a5c406523f842cceea1a96ffe` ; tests `be8ad2f2ef52d6049166113d635be8dcc6fa5989`. Le second commit est celui utilisé par les workflows.
- **CI déclenchée sur SHA exact `be8ad2f2ef52d6049166113d635be8dcc6fa5989` :** Bloc 1 run #612 (ID `52636449552`) et suite complète run #452 (ID `52636449641`). Les deux jobs avaient démarré et étaient en cours au moment de la rédaction de cette entrée ; aucun résultat n'est anticipé ni revendiqué ici.
- **Avancement officiel :** inchangé. Bloc 1 reste ouvert ; Bloc 2 non commencé.
- **Prochain travail :** confirmer les deux workflows et leurs journaux, puis reprendre la vérification des transitions économiques mensuelles sans inventer de règles.
- **Coût :** aucune dépense, facturation ou modification des paramètres de paiement.


### V448 — complément de validation CI

- **Régressions Bloc 1 :** run #612, ID `52636449552`, job `legacy-rest-regressions` ID `162887279957` : **SUCCESS**, **346 tests réussis, 0 échec, 0 annulé, 0 ignoré**.
- **Suite complète :** run #452, ID `52636449641`, job `full-node-test-suite` ID `162887280699` : **SUCCESS**, **578 tests réussis, 0 échec, 0 annulé, 0 ignoré**.
- **Correspondance SHA :** les journaux des deux jobs confirment le checkout de `develop/bloc1-v136` sur le SHA exact `be8ad2f2ef52d6049166113d635be8dcc6fa5989`, qui inclut la correction du sérialiseur et les trois tests ajoutés.
- **Conclusion :** validation ciblée et suite complète réussies ; la correction est vérifiée sur le commit livré. Avancement officiel inchangé ; Bloc 1 ouvert ; Bloc 2 non commencé.


## V449 — couverture de l'économie mensuelle des potagers · 30 décembre 2026

- **État initial vérifié :** dépôt public `arnorafter/jeu-schtroumpfs`, branche publiée `develop/bloc1-v136` ; permissions de lecture/écriture confirmées. Dernier commit au démarrage : `ae146e50865ae6977251f9f8b77e21bbb2147e50`. Le journal horaire a été relu. `SUIVI/CONTINUITE.md` est absent (404) ; aucune continuité manquante n'a été reconstituée par supposition.
- **Audit du moteur :** `engine.js` expose `monthly()`. Le calcul existant applique les rendements saisonniers `[5,6,3,1]`, le bonus de 10 % par niveau de potager à la seule récolte cultivée et le bonus printanier Amazones de `0.33` par jardinier avant le multiplicateur de potager. La cueillette reste indépendante. Ces paramètres validés ont été conservés ; aucun changement de production ou de coût n'a été apporté au moteur.
- **Tests ajoutés :** nouveau fichier `monthly_garden_economy.test.js`, avec deux contrats : 12 combinaisons faction/saison (bleus, noirs, Amazones × quatre saisons) et contrôle du bonus par niveau (0, 1, 2, 4) sans multiplication de la cueillette.
- **Correction du test pendant l'exécution :** les premiers essais ont utilisé par erreur `people: []`, ce qui active le chemin de calcul basé sur les résidents et ignore le tableau de postes. Les journaux du run #453 ont montré les deux échecs attendus de ce montage de test. Le test a été corrigé pour omettre `people` et exercer le chemin historique par postes ; les runs finaux ci-dessous valident le test corrigé. Les runs intermédiaires échoués ne sont pas masqués.
- **Fichiers modifiés :** `monthly_garden_economy.test.js`, `.github/workflows/bloc1-regressions.yml`, `.github/workflows/full-suite.yml`. Aucun changement de `engine.js`.
- **Commits :** ajout initial du test `4a8727d33d3c40b6bfa417387ca2c93f3c462744`, correction de l'assertion `de0cc91ebecdccefff0eafdc2bb4991ffc69e6ce`, correction du chemin de simulation `76146b2e60a883a3e3d2a942fe894ef649fab737`, intégration du nouveau test dans le workflow ciblé `a36a1a0629260c264835a26bd6800fd6cffe69aa`, harmonisation des déclencheurs `353380ecce94972f4de52c874daed61266b9498a`, puis commit final testé `3b5a00c2ae61c16c206e3a51c0da464a78af1742`.
- **CI sur le même SHA exact `3b5a00c2ae61c16c206e3a51c0da464a78af1742` :**
  - Bloc 1 run #615, ID `52639995781`, job `legacy-rest-regressions` ID `162899140315` : **SUCCESS**, 348 tests réussis, 0 échec, 0 annulé, 0 ignoré.
  - Suite complète run #456, ID `52639995751`, job `full-node-test-suite` ID `162899139884` : **SUCCESS**, 580 tests réussis, 0 échec, 0 annulé, 0 ignoré.
  - Les journaux de ces deux jobs confirment l'exécution des deux nouveaux tests et les résultats ci-dessus. Les deux workflows ont checkout la branche publiée et le SHA exact indiqué.
- **Avancement officiel :** inchangé. Cette couverture de tests valide les règles existantes, mais ne clôt pas le travail sur les personnages et l'économie. Bloc 1 ouvert ; Bloc 2 non commencé.
- **Prochain travail :** tester les stocks et plafonds alimentaires sur des séquences de 12 mois avec production, consommation et entrepôt, puis étendre aux trois factions sans changer les coefficients validés.
- **Coût :** aucune dépense, activation de facturation ou modification des paramètres de paiement.


## V450 — contrat annuel de stockage et de consommation alimentaire · 30 décembre 2026

- **État initial vérifié :** dépôt public `arnorafter/jeu-schtroumpfs`, branche `develop/bloc1-v136`, HEAD initial V449 `e40484fca279db62df1d5bc8bd0c55fad3f31e46`. Journal horaire relu ; `SUIVI/CONTINUITE.md` absent (404).
- **Audit du moteur :** `monthly()` calcule le stock mensuel comme stock précédent + production alimentaire - population consommante, puis borne le résultat entre 0 et la capacité. Capacité existante : `90 + 30 × entrepôts + 15 × service de gestionnaire`. Les coefficients et règles existants sont conservés ; aucun changement moteur ou de règle économique.
- **Test annuel ajouté :** `monthly_food_storage_annual_contract.test.js` exécute 12 mois pour les trois factions (`blue`, `black`, `girls`), trois niveaux d'entrepôt (0, 1, 3) et deux situations (stock excédentaire avec débordement ; stock initial nul avec déficit). Il vérifie chaque mois la consommation égale à la population, la capacité et la couverture de gestionnaire, le stock borné, le déficit alimentaire et, sur l'année, l'identité de conservation : stock initial + production - consommation = stock final + débordements - demande non satisfaite.
- **Limite de portée explicite :** ce contrat isole le registre alimentaire via le chemin historique d'affectations `jobs` et remet la fatigue globale à zéro à chaque mois. Il ne prétend donc pas valider la dynamique annuelle des affectations individuelles, de la fatigue ou de l'IA ; c'est le prochain axe de test.
- **Fichiers modifiés :** ajout de `monthly_food_storage_annual_contract.test.js` ; mise à jour de `.github/workflows/bloc1-regressions.yml` pour inclure ce test dans les régressions ciblées ; mise à jour de `.github/workflows/full-suite.yml` pour déclencher aussi la suite complète lorsque le workflow ciblé change.
- **Commits :** test `b109ffce4b8b89b1e9f935bc50bc158b8dbd188c` ; workflow ciblé `336b95b7a4b248f397231f7a63cd92d1bcb0b994` ; commit final testé `54772a012f693eb53417eccf3ab7ecd68383d3f4`.
- **CI finale sur le SHA exact `54772a012f693eb53417eccf3ab7ecd68383d3f4` :**
  - Régressions Bloc 1 #617, run `52640771934`, job `162901717590` : **SUCCESS, 349/349**, zéro échec, zéro annulation, zéro test ignoré.
  - Suite complète #458, run `52640772019`, job `162901717857` : **SUCCESS, 581/581**, zéro échec, zéro annulation, zéro test ignoré.
  - Les journaux des deux jobs confirment le checkout du SHA exact et l'exécution du nouveau contrat annuel.
  - Liens : [régressions Bloc 1](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52640771934) · [suite complète](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52640772019).
- **Avancement officiel :** inchangé ; ce contrat de non-régression ne clôt pas à lui seul Bloc 1. Bloc 1 reste ouvert ; Bloc 2 non commencé.
- **Prochain travail :** étendre le même bilan annuel au chemin des habitants réels (affectations, fatigue et plafond de main-d'œuvre) et aux simulations IA des trois factions, en comparant les stocks réellement persistés aux bilans mensuels.
- **Coût :** aucune dépense, facturation ou modification des paramètres de paiement.


## V451 — simulation alimentaire avec habitants réels et allocation IA · 30 décembre 2026

- **État initial vérifié :** dépôt public `arnorafter/jeu-schtroumpfs`, branche `develop/bloc1-v136`, HEAD au début de l'exécution `e4edadcda7da55f804f1db6edc072502d8b0a72b`. Journal horaire V450 relu. `SUIVI/CONTINUITE.md` absent (404).
- **Travail concret :** extension de `monthly_food_storage_annual_contract.test.js` avec une deuxième simulation annuelle qui utilise 15 vrais objets habitants par faction, `initializeAIFaction()`, `allocateAI()` puis `monthly()` à chaque mois. La fatigue des habitants évolue naturellement ; elle n'est pas remise à zéro entre les mois.
- **Couverture :** 3 factions (`blue`, `black`, `girls`) × 3 niveaux d'entrepôt (0, 1, 3) × 2 stocks initiaux (0 et 82) × 12 mois, soit 216 transitions mensuelles. Contrôles : effectif réel, plafond de travail à 60 % de la population (9 actifs maximum pour 15 habitants), production/consommation, stock borné par la capacité, fatigue et facteurs de travail finis, puis conservation du bilan annuel avec débordement et demande alimentaire non satisfaite.
- **Nettoyage du test :** simplification du suivi du stock précédent afin que chaque transition utilise explicitement le stock réellement persisté au mois précédent. Aucun changement de règle ou de moteur.
- **Fichier modifié :** `monthly_food_storage_annual_contract.test.js`. Le moteur `engine.js` n'a pas été modifié.
- **Commits :** extension du test `b4b50d6bd0a78809c2377deee17e7382503b5d65`, clarification du suivi du stock `64b5b6da9a3baa3c86581c1974d018479691c857`.
- **CI finale sur le même SHA exact `64b5b6da9a3baa3c86581c1974d018479691c857` :**
  - Régressions Bloc 1 #619, run `52641361724`, job `162903710060` : **SUCCESS, 350/350**, zéro échec, zéro annulation, zéro test ignoré.
  - Suite complète #460, run `52641361772`, job `162903710162` : **SUCCESS, 582/582**, zéro échec, zéro annulation, zéro test ignoré.
  - Les journaux des deux jobs confirment le checkout du SHA exact et l'exécution du nouveau sous-test avec statut `ok`.
  - Liens : [régressions Bloc 1](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52641361724) · [suite complète](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52641361772).
- **Limites de portée :** le test couvre l'allocation réelle de l'IA et la fatigue des habitants, mais pas encore la consommation récurrente des animaux après le repas humain, les rations d'expédition, ni le cycle sauvegarde/rechargement au milieu de l'année. Ces interactions restent à couvrir avant de conclure sur l'économie annuelle complète.
- **Avancement officiel :** inchangé ; Bloc 1 reste ouvert et Bloc 2 non commencé.
- **Prochain travail :** intégrer au même scénario annuel les animaux présents au village, leur coût de nourriture via `careAnimals()`, puis les sauvegardes/rechargements intermédiaires, en vérifiant le bilan de stock après chaque étape sans modifier les règles validées.
- **Coût :** aucune dépense, facturation ou modification des paramètres de paiement.

## V452 — bilan annuel nourriture des compagnons et reprise après sauvegarde · 30 décembre 2026

- **État initial vérifié :** dépôt public et écriture GitHub accessibles ; branche publiée `develop/bloc1-v136`. HEAD initial constaté : `507d063370030662a5fb3d6b9d8743594e495d08`. L'historique V451 relu : prochain axe explicitement demandé, intégrer les animaux présents au village à la consommation alimentaire annuelle et couvrir des sauvegardes/rechargements intermédiaires. `SUIVI/CONTINUITE.md` et `CONTINUITE.md` absents (404) ; aucune décision n'a été reconstituée par supposition.
- **Tâche Bloc 1 réalisée :** extension de `monthly_food_storage_annual_contract.test.js` avec une simulation de 12 mois pour chacune des trois factions, comprenant 15 habitants réels, allocation IA, deux compagnons (écureuil et cigogne), soins alimentaires mensuels via `careAnimals()` et sauvegardes/rechargements après chacun des trimestres.
- **Contrats vérifiés :** consommation humaine, demande alimentaire des animaux, coût effectivement payé, déficit animal non servi, stock réel après soins, conservation du bilan annuel avec débordement et déficit, persistance du stock, de l'état des animaux et de la fatigue des habitants à travers quatre cycles de sauvegarde.
- **Règles et moteur :** aucun changement à `engine.js`, aux coefficients, aux coûts, aux rendements, aux priorités IA ou aux règles économiques. Le scénario appelle les fonctions existantes `monthly()`, `allocateAI()`, `careAnimals()`, `writeSaveToStorage()` et `readSaveFromStorage()`.
- **Fichier modifié :** `monthly_food_storage_annual_contract.test.js` uniquement ; relecture après commit confirmée, blob `9c2a19a3510d98777be7aafac3384d62874800e4`.
- **Commit de test :** `e0d705514dab60c1351d6b709227b057ab8b2c89`.
- **Validation CI :** régressions Bloc 1 #620, run `52646108017`, job `162919691156` : **SUCCESS, 351/351**, zéro échec, zéro annulation, zéro ignoré. Suite complète #461, run `52646107978`, job `162919690686` : **SUCCESS, 583/583**, zéro échec, zéro annulation, zéro ignoré. Les deux journaux confirment le checkout de `develop/bloc1-v136` sur le SHA exact du commit de test ; le nouveau scénario passe dans les deux workflows (test 170 et test 280). Artifact complet conservé, ID `18197737300`.
- **Pourcentage officiel :** inchangé. Cette couverture clôt un axe de vérification, pas le Bloc 1 dans son ensemble.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé ; aucune dépense, activation de facturation ou modification des paramètres de paiement.
- **Prochain travail :** étendre le bilan aux transitions d'expédition et aux périodes où un compagnon est réservé hors du village, sans double-compter sa nourriture.

### V452 — complément de validation CI

- **Régressions Bloc 1 :** run #620, ID `52646108017`, job `162919691156` : **SUCCESS**, **351 tests réussis, 0 échec, 0 annulé, 0 ignoré**. Le nouveau scénario « twelve-month resident food ledger includes companion care and survives quarterly save reloads » est confirmé réussi (test 170).
- **Suite complète :** run #461, ID `52646107978`, job `162919690686` : **SUCCESS**, **583 tests réussis, 0 échec, 0 annulé, 0 ignoré**. Le même scénario est confirmé réussi (test 280). Artifact de journal complet conservé, ID `18197737300`.
- **SHA et branche testés :** les deux journaux confirment le checkout de `develop/bloc1-v136` sur le commit exact `e0d705514dab60c1351d6b709227b057ab8b2c89`. Le commit documentaire ultérieur n'est pas présenté comme ayant été testé.
- **Liens CI :** [régressions Bloc 1 #620](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52646108017) · [suite complète #461](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52646107978).
- **Conclusion :** scénario annuel avec compagnons et quatre cycles sauvegarde/rechargement vérifié par les deux workflows verts. Aucun échec ou test ignoré. Le pourcentage officiel reste inchangé.



## V453 — cycle alimentaire du compagnon pendant une expédition · 30 décembre 2026

- **État initial vérifié :** branche publiée `develop/bloc1-v136` présente. Journal horaire V452 relu. `SUIVI/CONTINUITE.md` absent (404). Fichiers de référence relus : `monthly_food_storage_annual_contract.test.js`, `animal_mission_lifecycle.test.js`, `animal_mission_duplicate_identity_contract.test.js`, `save_animal_reservation_integrity.test.js`, `engine.js`.
- **Tâche Bloc 1 :** ajout d'un contrat ciblé dans `monthly_food_storage_annual_contract.test.js` vérifiant qu'un compagnon réservé à une expédition ne reçoit pas les soins alimentaires du village et ne consomme aucune ration du stock villageois pendant son absence ; après libération par le retour de mission, il est repris dans le cycle de soins exactement une fois.
- **Assertions :** premier cycle : seul l'écureuil résident est nourri (coût 0,5), la cigogne en mission conserve intégralement son état et sa réservation ; retour : la réservation mission est effacée, la fatigue de retour est appliquée une seule fois ; cycle suivant : les deux animaux sont nourris (coût 1), les niveaux de confiance évoluent une fois et l'intégrité des réservations reste valide.
- **Règles et moteur :** aucune modification de `engine.js`, des coûts alimentaires, des soins ou des règles de mission. Test de contrat uniquement.
- **Fichier modifié :** `monthly_food_storage_annual_contract.test.js`.
- **Commit de test :** `3988ad703c6a53654fa5181d579a4693697edf44`.
- **CI GitHub Actions déclenchée automatiquement sur le push, SHA exact :**
  - Régressions Bloc 1 #621, run `52654983525` : en attente au moment de la rédaction de cette entrée.
  - Suite complète #462, run `52654983541` : en attente au moment de la rédaction de cette entrée.
  - Aucun résultat vert n'est revendiqué tant que les deux exécutions ne sont pas terminées et leurs journaux vérifiés.
- **Avancement officiel :** inchangé. Bloc 1 reste ouvert ; Bloc 2 non commencé.
- **Prochain travail :** après validation CI, élargir le test aux transitions multi-mois d'expédition avec plusieurs compagnons et sauvegarde/rechargement en cours de mission, sans modifier les règles.
- **Coût :** aucune dépense, activation de facturation ou modification des paramètres de paiement.


## V454 — corriger le coût alimentaire réel de la cigogne au retour d'expédition · 30 décembre 2026

- **État initial vérifié :** dépôt public, droits push présents ; branche publiée `develop/bloc1-v136`. V453 relu dans le journal ; `SUIVI/CONTINUITE.md` absent (404). Contrat annuel et fonctions `careAnimals()`, `releaseAnimalFromMission()` ainsi que `ANIMAL_SPECIES` dans `engine.js` inspectés.
- **Résultat de CI V453 récupéré :** les deux workflows ont terminé en échec sur le SHA exact `3988ad703c6a53654fa5181d579a4693697edf44`. Régressions Bloc 1 #621 : 351/352 réussis, 1 échec ; suite complète #462 : 583/584 réussis, 1 échec. Les journaux identifient le même défaut de test : le coût attendu au retour était fixé à 1, alors que le barème réel validé est écureuil 0,5 + cigogne 0,8 = 1,3. Aucun défaut moteur constaté dans ce scénario.
- **Correction :** mise à jour du seul contrat de test `monthly_food_storage_annual_contract.test.js` : coût attendu 1,3 et stock final 10,2 au lieu de 1 et 10,5. Les valeurs sont fondées sur `ANIMAL_SPECIES` dans le moteur, sans changer les règles.
- **Commit correctif :** `b8a69596635e36e70fe9a726c75d589b5b8089e6`; blob `eebab4124f2eb427c7c897128e95d7be2d739bbc`. Relecture et CI sur ce SHA à effectuer avant validation finale.
- **Fichiers modifiés :** `monthly_food_storage_annual_contract.test.js` (assertions corrigées) ; présent journal (entrée append-only).
- **Avancement officiel :** inchangé ; Bloc 1 reste ouvert, Bloc 2 non commencé.
- **Prochain travail :** confirmer les deux workflows sur le commit correctif ; puis étendre le scénario à une sauvegarde/reprise pendant l'absence de plusieurs compagnons.
- **Coût :** aucune dépense, facturation ou modification des paramètres de paiement.


## V455 — compagnons multiples en expédition : soins villageois et persistance · 30 décembre 2026

- **État initial vérifié :** dépôt public, droits push confirmés ; branche develop/bloc1-v136 présente, HEAD initial 0e0f4911824209ba54a72ae7aadb4db73ac06093. Journal relu jusqu'à V454 ; SUIVI/CONTINUITE.md absent (404). Fichiers inspectés : engine.js, monthly_food_storage_annual_contract.test.js, animal_mission_lifecycle.test.js, save_animal_reservation_integrity.test.js et workflows.
- **Validation V454 récupérée :** commit exact b8a69596635e36e70fe9a726c75d589b5b8089e6 ; régressions Bloc 1 #622 SUCCESS, job 162974893792, 352/352 ; suite complète #463, job 162974893868, succès. Checkout et Node 22 confirmés ; logs sans échec.
- **Tâche Bloc 1 :** compléter le contrat alimentaire multi-compagnons avec deux compagnons simultanément en expédition et un animal résident, sauvegardes/rechargements après deux cycles mensuels, puis retour d'un seul compagnon.
- **Test ajouté :** monthly_food_storage_annual_contract.test.js vérifie que seuls les animaux résidents sont nourris pendant l'absence, que les deux réservations et liens mission/animal persistent après chaque sauvegarde, qu'un seul retour réactive les soins pour le compagnon revenu, et que le second compagnon reste exclu. Vérification du coût, de la confiance, du stock et de l'audit des réservations.
- **Moteur et règles :** engine.js inchangé ; aucun coût, coefficient, calendrier ou comportement de mission modifié.
- **Fichier de code modifié :** monthly_food_storage_annual_contract.test.js ; commit 99c4a97ecc8fd5e8c9f1aa7f6ee4470cd7045839, blob c7caae09cbe843a2512f1fe99c8ffaf3264523d2.
- **CI déclenchée sur SHA exact 99c4a97ecc8fd5e8c9f1aa7f6ee4470cd7045839 :** régressions Bloc 1 #623, run 52670812991 ; suite complète #464, run 52670812872. Les deux étaient en cours au moment de cette entrée. Ne pas déclarer la tâche validée avant les statuts finaux et la lecture des journaux.
- **Pourcentage officiel :** inchangé ; Bloc 1 reste ouvert et Bloc 2 non commencé.
- **Prochain travail :** après CI verte, compléter la couverture avec le retour du second compagnon après un nouveau cycle et vérifier les réservations croisées lorsqu'un compagnon revient tandis que l'autre reste en mission.
- **Coût :** aucune dépense, facturation ou modification des paramètres de paiement.


### V455 — diagnostic CI et correction du contrat

- **Premier résultat CI sur 99c4a97ecc8fd5e8c9f1aa7f6ee4470cd7045839 :** régressions Bloc 1 #623 en échec, 352/353 réussis ; le journal identifie une assertion du nouveau test, qui attendait 7 au premier mois alors que le stock correct après une seule ration de 0,5 est 7,5. Aucun défaut moteur signalé. La suite complète #464 a également échoué sur ce même scénario.
- **Correction du test :** formule du stock corrigée en `8 - month * 0.5`, ce qui donne 7,5 après le premier mois et 7 après le deuxième. Le coût mensuel et les règles moteur restent inchangés.
- **Commit correctif :** `121ddc46b2ebc2116009574e868dbf3b002ce845`, blob `7371e0ed54a6bdf836aba8799c0def4a6e541b6e`. CI automatique sur ce nouveau SHA à récupérer ; aucune validation finale n'est revendiquée à ce stade.
- **Conclusion provisoire :** V455 n'est pas clôturée tant que les deux workflows du SHA correctif n'ont pas terminé avec succès et que leurs journaux n'ont pas été relus.


### V455 — relance CI sur le correctif

- SHA exact testé : `121ddc46b2ebc2116009574e868dbf3b002ce845`.
- Régressions Bloc 1 #624, run `52670890890`, job `163001666119` : checkout exact et installation Node réussis ; exécution encore en cours à la dernière vérification.
- Suite complète #465, run `52670890900`, job `163001665680` : checkout exact et installation Node 22 réussis ; exécution encore en cours à la dernière vérification.
- Les deux workflows ont été retrouvés dans les exécutions récentes de la branche et correspondent au SHA correctif. Statut final et logs post-exécution restent à récupérer ; aucune réussite finale n'est déclarée.


## V456 — retour échelonné du second compagnon après sauvegarde · 30 décembre 2026

- **État initial vérifié :** branche publiée `develop/bloc1-v136` ; journal relu jusqu'à V455 ; `SUIVI/CONTINUITE.md` absent (404). Contrats `monthly_food_storage_annual_contract.test.js`, moteur `engine.js` et workflows Bloc 1 / suite complète inspectés.
- **Validation V455 récupérée :** SHA exact `121ddc46b2ebc2116009574e868dbf3b002ce845`. Régressions Bloc 1 #624 : SUCCESS, job `163001666119`, **353/353**, zéro échec ; suite complète #465 : SUCCESS, job `163001665680`, **585/585**, zéro échec. Les journaux complets confirment les résumés TAP et les étapes checkout/Node.
- **Tâche Bloc 1 :** compléter le cycle des compagnons en expédition avec deux retours décalés, séparés par un cycle de soins au village et une sauvegarde/reprise.
- **Test ajouté :** `monthly_food_storage_annual_contract.test.js` vérifie le soin du seul résident pendant l'absence, le retour du premier compagnon, le soin des deux résidents, une sauvegarde/relecture, puis le retour du second compagnon et le soin des trois animaux. Les coûts, stocks, niveaux de confiance, identifiants de mission et audit d'intégrité sont contrôlés.
- **Fichier modifié :** `monthly_food_storage_annual_contract.test.js` uniquement ; aucun changement moteur, règle économique, coefficient ou interface.
- **Commit de code :** `941a9529e9d69c12ab88cbb2e020c2b6de0e0202`. La CI automatique sur ce SHA doit être relevée ; ne pas déclarer V456 validée avant les statuts finaux et la lecture des journaux des deux workflows.
- **Pourcentage officiel :** inchangé. Bloc 1 reste ouvert ; Bloc 2 non commencé.
- **Prochain travail :** valider V456 sur les deux workflows ; puis étendre le scénario à un retour avec stock insuffisant afin de vérifier la comptabilisation des soins manquants sans double débit.
- **Coût :** aucune dépense, facturation ou modification des paramètres de paiement.

## V457 — pénurie alimentaire lors des soins des compagnons · 30 décembre 2026

- **État initial vérifié :** dépôt public arnorafter/jeu-schtroumpfs, droits push présents ; branche develop/bloc1-v136 retrouvée. HEAD avant travail : 138c113c25dba101a1ab40ebfe366da2353d8c82. SUIVI/CONTINUITE.md absent (404). Journal historique relu jusqu'à V456.
- **Validation V456 vérifiée :** workflow Bloc 1 #625, run 52679221775, SUCCESS sur SHA 941a9529e9d69c12ab88cbb2e020c2b6de0e0202. Le précédent compte rendu avait annoncé à tort un identifiant de suite complète #466 ; seule l'exécution #625 est confirmée par la liste Actions récupérée dans cette vérification. Ne pas reprendre l'affirmation #466 comme preuve.
- **Tâche Bloc 1 :** ajout d'un contrat de pénurie alimentaire dans monthly_food_storage_annual_contract.test.js, sans changer le moteur ni les règles.
- **Scénario :** deux animaux (écureuil coût 0,5, cigogne coût 0,8), stock initial 0,6. Premier passage : un animal nourri, un en pénurie, coût exact 0,5 et stock 0,1. Second passage : stock insuffisant pour les deux rations, deux pénuries, coût nul et stock ramené à zéro sans devenir négatif.
- **Assertions :** nombre nourri/en pénurie, débit, stock, évolutions de confiance/santé/fatigue selon les règles actuelles, valeurs finies/non négatives et audit d'intégrité sans anomalie.
- **Fichier de code modifié :** monthly_food_storage_annual_contract.test.js uniquement. Commit de code : 67af7f2de314c0a4b1a0f05c60c43777d28b6f68. Aucun changement de engine.js, aucune règle, aucun coefficient, aucune interface.
- **Tests :** les workflows Actions existants doivent être relevés sur le SHA exact du commit de code. Statut final et journaux à confirmer ; aucun succès n'est revendiqué à cette étape.
- **Avancement officiel :** inchangé ; Bloc 1 reste ouvert ; Bloc 2 non commencé.
- **Prochain travail :** valider V457, puis couvrir la persistance d'un état de pénurie après sauvegarde/rechargement et le rétablissement des soins après réapprovisionnement.
- **Coût :** aucune dépense, activation de facturation ou modification des paramètres de paiement.


## V457 — diagnostic et correction de syntaxe du contrat de pénurie · 30 décembre 2026

- **État réel vérifié :** branche `develop/bloc1-v136` retrouvée. Le journal présent sur la branche s'arrête à V457 ; `SUIVI/CONTINUITE.md` est absent (404). Le commit V457 `67af7f2de314c0a4b1a0f05c60c43777d28b6f68` existe réellement.
- **CI V457 récupérée sur le SHA exact :** régressions Bloc 1 #626, run `52694260066`, job `163078146668` : **348/349 réussis, 1 échec** ; suite complète #467, run `52694260115`, job `163078147119` : **580/581 réussis, 1 échec**. Les deux journaux identifient la même erreur de syntaxe à la ligne 363 du fichier de test : les caractères littéraux `\\n\\n` avaient été insérés avant `test(...)`, au lieu de véritables retours à la ligne. Le checkout et Node.js 22 ont réussi ; il ne s'agit pas d'une indisponibilité de l'environnement.
- **Correction effectuée :** remplacement de cette séquence littérale par deux vrais retours à la ligne. Aucun changement de scénario, de barème, de moteur ou de règles économiques.
- **Fichier modifié :** `monthly_food_storage_annual_contract.test.js`. Commit correctif : `9aaaa50f9bda5be1843e6763837e3faaea985a7e` ; blob `d5419f1f225cfbd440bf43e1cc37798593534d5a`.
- **Validation :** les workflows existants doivent maintenant s'exécuter automatiquement sur le commit correctif ; leurs statuts finaux et journaux restent à récupérer. V457 n'est pas déclarée validée avant deux résultats verts sur ce SHA exact.
- **Avancement officiel :** inchangé. Bloc 1 reste ouvert ; Bloc 2 non commencé. Aucune dépense, facturation ou modification des paramètres de paiement.
- **Prochain travail :** confirmer la CI du correctif, puis ajouter la persistance d'un état de pénurie après sauvegarde/rechargement et le rétablissement des soins après réapprovisionnement.

## V457 — correction de l'assertion décimale du contrat de pénurie · 30 décembre 2026

- **État initial :** branche `develop/bloc1-v136` ; journal historique relu jusqu'à V457 ; fichier `monthly_food_storage_annual_contract.test.js` relu. Le fichier `SUIVI/CONTINUITE.md` est absent (404).
- **Résultats V457 précédents :** régressions Bloc 1 #627 et suite complète #468 terminées en échec sur le SHA `9aaaa50f9bda5be1843e6763837e3faaea985a7e`. Les deux jobs ont bien effectué le checkout exact et installé Node.js 22.
- **Diagnostic des journaux :** un seul test échoue : `monthly food shortage never creates negative stock and applies one penalty per unfed companion`. L'assertion stricte attendait `0.1`, tandis que les calculs IEEE-754 retournaient `0.09999999999999998`. Le moteur et les autres assertions sont inchangés.
- **Correction :** remplacer l'égalité stricte du stock résiduel par `Math.abs(actor.food-0.1)<1e-10`. Le seuil absorbe uniquement l'erreur d'arrondi flottant et conserve le contrôle de conservation de ration. Aucun changement de `engine.js`, des coûts alimentaires, de la santé ou de la confiance.
- **Fichier modifié :** `monthly_food_storage_annual_contract.test.js` ; commit `819f45d1ed98055e64d069394c24e7813c98f2dc`, blob `4376011ca6fe118e07feeaf8231759d2fd714118`. Relecture après écriture : assertion corrigée retrouvée sur la branche.
- **Validation :** les workflows push du dépôt doivent tester ce nouveau SHA ; au moment de cette entrée, aucune exécution associée n'était encore retournée. Ne pas déclarer V457 validée avant le succès des régressions Bloc 1 et de la suite complète sur le SHA exact.
- **Avancement officiel :** inchangé. Bloc 1 reste ouvert ; Bloc 2 non commencé. Aucune dépense, facturation ni modification des paramètres de paiement.
- **Prochain travail :** confirmer les deux workflows sur le commit `819f45d1ed98055e64d069394c24e7813c98f2dc`. Si verts, poursuivre V458 : sauvegarde/rechargement d'un village en pénurie, puis réapprovisionnement et reprise des soins sans double comptabilisation.

## V457 — correction de la seconde assertion de pénurie · 30 décembre 2026

- **État initial :** branche `develop/bloc1-v136` retrouvée ; journal relu jusqu'à la correction précédente ; contrat alimentaire relu ; `SUIVI/CONTINUITE.md` absent (404).
- **CI de la correction précédente :** régressions Bloc 1 #628 et suite complète #469 terminées en échec sur le SHA `819f45d1ed98055e64d069394c24e7813c98f2dc`. Checkout exact et Node.js 22 réussis dans les deux jobs. Un seul scénario échouait encore : après une première ration de 0,5 sur 0,6, la seconde ration complète de 0,8 est inabordable ; le moteur conserve correctement le reliquat `0.09999999999999998` au lieu de le débiter ou de créer un stock négatif.
- **Correction :** la seconde assertion stricte `actor.food === 0` a été remplacée par une comparaison tolérante autour de 0,1. L'assertion reflète la règle du moteur : une ration complète non finançable n'est pas débitée. Aucun code moteur ni coût de ration modifié.
- **Fichier :** `monthly_food_storage_annual_contract.test.js`, commit `587c7679651749226b296782c76c6ca7eb849a41`, blob `6d76f6f0fb94ac78c6304050b8586d9a3d387944`. Relecture après écriture confirmée.
- **Validation :** les workflows push doivent être vérifiés sur le SHA `587c7679651749226b296782c76c6ca7eb849a41`; aucun résultat final n'est revendiqué avant consultation des journaux.
- **Avancement officiel :** inchangé ; Bloc 1 ouvert, Bloc 2 non commencé. Aucune dépense ni modification de facturation/paiement.
- **Prochain travail :** valider les deux workflows sur ce SHA. Si verts, commencer V458 : sauvegarder/recharger un village en pénurie puis réapprovisionner et vérifier la reprise des soins sans double comptabilisation.


## V458 — persistance de la pénurie et reprise des soins après réapprovisionnement · 30 décembre 2026

- **État initial vérifié :** branche `develop/bloc1-v136` ; journal relu jusqu'à V457 ; fichier `SUIVI/CONTINUITE.md` absent (404). Le contrat alimentaire et le moteur `engine.js` ont été relus avant intervention.
- **Validation V457 :** commit de code `587c7679651749226b296782c76c6ca7eb849a41`. Workflow régressions Bloc 1 #629, run `52712355865`, job `163137472812` : **355/355 réussis**. Suite complète #470, run `52712355914`, job `163137474843` : **587/587 réussis**. Les deux jobs ont effectué le checkout du commit testé et exécuté Node.js ; les journaux confirment zéro échec. V457 est validée.
- **Travail V458 réalisé :** ajout d'un contrat couvrant la séquence complète : pénurie partielle, sauvegarde du village, rechargement, conservation du reliquat alimentaire et des états santé/confiance/fatigue, réapprovisionnement, puis retour aux soins normaux des deux compagnons sans double débit.
- **Règles vérifiées par le scénario :** une ration complète non finançable n'est pas débitée ; le reliquat de 0,1 est préservé ; après ajout de 1,2 unité, les rations de 0,5 et 0,8 sont débitées une seule fois ; les soins restaurent les statistiques conformément à `careAnimals`. Aucun changement de règle ou de moteur.
- **Fichier de code modifié :** `monthly_food_storage_annual_contract.test.js` uniquement. Commit `862359ef248e356b4b5b8a57e96680709c59ec99`, blob `a88f2eeab2bf67c5b7dd4f4caee05acf389ea83c`. Relecture après écriture confirmée.
- **Validation V458 en cours sur le SHA exact `862359ef248e356b4b5b8a57e96680709c59ec99` :** régressions Bloc 1 #630, run `52714921684`, job `163146028505` ; suite complète #471, run `52714921795`, job `163146028913`. Checkout et installation Node.js réussis ; étapes de tests encore en cours au moment de cette entrée. Aucun succès V458 revendiqué avant lecture des statuts finaux et journaux.
- **Avancement officiel :** pourcentage inchangé jusqu'à validation V458 ; Bloc 1 reste ouvert ; Bloc 2 non commencé.
- **Prochain travail :** récupérer les deux résultats et leurs journaux sur le SHA exact ; corriger toute régression avant d'ajouter un autre scénario Bloc 1.
- **Coût :** aucune dépense, activation de facturation ou modification des paramètres de paiement.


### V458 — résultats de validation confirmés · 30 décembre 2026

- **SHA testé :** `862359ef248e356b4b5b8a57e96680709c59ec99`, correspondant au commit V458 du contrat de sauvegarde/réapprovisionnement.
- **Régressions Bloc 1 #630 :** run `52714921684`, job `163146028505`, conclusion **success** ; journal final : **356 tests, 356 réussis, 0 échec**.
- **Suite complète #471 :** run `52714921795`, job `163146028913`, conclusion **success** ; journal final : **588 tests, 588 réussis, 0 échec**.
- **Exécution :** checkout exact, installation Node.js et étape de tests terminés avec succès dans les deux jobs. Journaux récupérés ; aucun échec ni régression détecté.
- **Conclusion :** V458 est validée. Le scénario de pénurie sauvegardée/rechargée puis de reprise après réapprovisionnement fonctionne conformément au moteur existant.
- **Avancement officiel :** aucun pourcentage modifié : un contrat de régression supplémentaire est terminé, mais cela ne justifie pas à lui seul une hausse du taux global du Bloc 1. Bloc 1 reste ouvert ; Bloc 2 non commencé.
- **Prochain travail :** poursuivre le Bloc 1 par un audit ciblé des cas limites de l'économie alimentaire des compagnons (stocks invalides, ordre des espèces, ration exacte au seuil), sans changer les règles sans preuve d'un défaut.
- **Coût :** aucune dépense, activation de facturation ou modification des paramètres de paiement.


## V459 — stocks invalides et seuil exact des rations · 30 décembre 2026

- **État initial :** branche `develop/bloc1-v136` vérifiée ; journal relu ; `SUIVI/CONTINUITE.md` absent (404). Relecture du contrat alimentaire et de `engine.js` avant choix de la tâche.
- **Constat moteur :** `careAnimals` normalise déjà un stock non fini à zéro et un stock négatif à zéro avant calcul. Le paiement d'une ration exige que le stock couvre son coût complet. Aucun changement de règle ni de moteur justifié.
- **Travail réalisé :** ajout de deux tests dans `monthly_food_storage_annual_contract.test.js` : (1) `NaN`, `Infinity`, `-Infinity`, stock négatif et chaîne invalide ne financent aucun soin et sont ramenés à zéro ; (2) le stock exactement égal à 0,5 pour un écureuil et 0,8 pour une cigogne finance une ration, tandis qu'un stock inférieur de 0,01 ne finance pas de ration partielle.
- **Commit code :** `91a585512e0d77d296618b07d7c5a9678c5b81cb`, blob `a2dd1f6892e7ad20e4dc8f4a1076a62753ddebaa`. Relecture après écriture confirmée.
- **Régressions Bloc 1 #631 :** run `52716421546`, job `163151106469`, checkout du SHA exact ci-dessus, conclusion **success** ; journal final **358 tests, 358 réussis, 0 échec**.
- **Suite complète #472 :** run `52716421558`, job `163151106346`, checkout du même SHA, conclusion **success** ; journal final **590 tests, 590 réussis, 0 échec**.
- **Conclusion :** V459 validée sur le commit exact ; aucune régression détectée. Aucune modification du moteur.
- **Avancement officiel :** pourcentage inchangé ; les cas de stocks invalides et de seuils exacts sont couverts, mais le Bloc 1 reste ouvert. Bloc 2 non commencé.
- **Prochain travail :** poursuivre l'audit des cas limites du cycle de vie économique des compagnons, notamment la priorité d'alimentation en cas de stock insuffisant et la stabilité de l'ordre des animaux. Ne modifier cette règle que si une décision de conception existante ou un défaut reproductible le justifie.
- **Coût :** aucune dépense, activation de facturation ou modification des paramètres de paiement.


## V460 — audit de priorité alimentaire des compagnons · 30 décembre 2026

- **État initial vérifié :** branche `develop/bloc1-v136` présente ; journal relu jusqu'à V459 ; `SUIVI/CONTINUITE.md` toujours absent (404). Moteur, contrat alimentaire et tests de soins/identité/mission relus.
- **Constat moteur :** `careAnimals(actor)` parcourt le tableau `actor.animals` sans tri ni rotation. Chaque ration complète est payée dans l'ordre de la liste.
- **Défaut reproductible :** avec 0,8 nourriture, [écureuil (0,5), cigogne (0,8)] nourrit l'écureuil et pénalise la cigogne ; l'ordre inverse nourrit la cigogne et pénalise l'écureuil. La priorité dépend donc de l'ordre d'enregistrement.
- **Recherche des contrats :** les tests existants couvrent les coûts, seuils, pénuries, sauvegardes et identités, mais aucun document/test consulté ne définit une priorité métier de distribution en pénurie. Les tests de pénurie existants caractérisent seulement l'ordre actuel.
- **Livrable :** création de `AUDIT_PRIORITE_ALIMENTATION_ANIMAUX_V460.md`, commit `19a9c380343e1ca1cf096e050e968de3ff0af02a`. Le rapport décrit le constat, l'exemple reproductible, les règles recherchées et les quatre politiques possibles.
- **Décision prudente :** aucun changement moteur ni règle inventée. Une décision de conception est nécessaire avant d'implémenter une priorité (ordre fixe, état de santé/confiance, rotation équitable ou ordre d'enregistrement explicite).
- **Tests :** pas de nouveau test exécuté pour cette livraison documentaire ; aucune modification de code. Les derniers tests de code confirmés restent V459 : 358/358 régressions Bloc 1 et 590/590 suite complète, sur le SHA `91a585512e0d77d296618b07d7c5a9678c5b81cb`.
- **Avancement officiel :** pourcentage inchangé ; Bloc 1 reste ouvert ; Bloc 2 non commencé.
- **Prochain travail :** poursuivre l'audit d'autres règles économiques/personnages indépendantes de cette décision, puis revenir à la priorité alimentaire lorsque la politique sera validée.
- **Coût :** aucune dépense, activation de facturation ou modification des paramètres de paiement.


## V461 — cohérence de la réserve alimentaire IA et des compagnons en quarantaine · 30 décembre 2026

- **État initial vérifié :** branche `develop/bloc1-v136` présente ; journal relu jusqu'à V460 ; `SUIVI/CONTINUITE.md` toujours absent (404). Relecture de `engine.js`, `careAnimals`, `allocateAI`, des contrats d'identité animale et des tests de réserve alimentaire.
- **Défaut établi par test rouge :** un compagnon déjà marqué `identityConflict` était exclu des soins mensuels et des missions, mais restait inclus dans `animalFoodDemand`. Avec 20 habitants et 32 nourritures, un faux besoin de réserve faisait passer l'allocation de 5 à 6 jardiniers. Le test a échoué sur le SHA `e4e3cee694591fac7e4de90efbbf9310006f4d1e` ; journal CI du run `52720173804`.
- **Deuxième cas couvert :** les identités animales dupliquées mais pas encore marquées en conflit au moment de `allocateAI` doivent également être ignorées, car le passage `careAnimals` les mettra en quarantaine plus tard dans le cycle mensuel.
- **Correction moteur :** le calcul de demande alimentaire construit un comptage des alias d'identité et exclut les compagnons en mission, déjà signalés en conflit ou impliqués dans une collision d'identité. Le calcul n'altère pas les enregistrements animaux ; il ne fait qu'aligner la prévision de réserve sur les règles de soins.
- **Tests ajoutés :** `ai_legacy_animal_food_reserve.test.js` couvre les compagnons explicitement mis en quarantaine et les doublons détectables avant la phase de soins. Le workflow Bloc 1 a été ajusté pour inclure explicitement ce contrat.
- **Commits :** test initial `e4e3cee694591fac7e4de90efbbf9310006f4d1e` ; extension doublons `7238b3cb5442f71859ea4f6919153a46230a54b1` ; correction moteur `4d1642a4e3f7ed5539e78c80e3472a25ebb32584` ; correction/validation du workflow `cc304659750c121df9cc8201bcb7f17752b7cd3b`. La tête de branche vérifiée est ce dernier SHA.
- **Régressions Bloc 1 :** run `52720364640`, job `163164318036`, checkout du SHA de tête `cc304659750c121df9cc8201bcb7f17752b7cd3b` : **362 tests, 362 réussis, 0 échec**.
- **Suite complète :** run `52720364647`, job `163164318131`, checkout du même SHA : **592 tests, 592 réussis, 0 échec**.
- **Vérification complémentaire :** les workflows ciblés identité animale, identité mensuelle, provisions d'expédition et recherche active ont également réussi sur le commit moteur `4d1642a4e3f7ed5539e78c80e3472a25ebb32584`.
- **Conclusion :** V461 validée sur la tête publiée ; l'IA ne réserve plus de nourriture pour des compagnons qu'elle ne peut pas soigner. Les règles de soins et les coûts par espèce restent inchangés.
- **Avancement officiel :** pourcentage inchangé ; Bloc 1 reste ouvert ; Bloc 2 non commencé.
- **Coût :** aucune dépense, activation de facturation ou modification des paramètres de paiement.


## V462 — réserve alimentaire IA et collisions d'identité canonique / historique · 30 décembre 2026

- **État initial vérifié :** dépôt public arnorafter/jeu-schtroumpfs, branche de travail publiée develop/bloc1-v136. Le journal horaire a été relu jusqu'à V461. SUIVI/CONTINUITE.md est absent de cette branche (404) ; aucune décision manquante n'a été reconstituée par supposition.
- **Validation V461 récupérée avant intervention :** commit cc304659750c121df9cc8201bcb7f17752b7cd3b. Régressions Bloc 1 #635 / run 52720364640, job 163164318036 : **362/362 réussis, 0 échec**. Suite complète #477 / run 52720364647, job 163164318131 : statut **success** ; checkout, Node.js 22 et exécution complète terminés. Les logs des deux jobs ont été récupérés ; le résumé ciblé affiche 362 tests réussis. L'entrée V461 précédente annonce 592 tests pour la suite complète ; son décompte détaillé n'a pas été extrait dans cette exécution.
- **Tâche Bloc 1 réalisée :** extension du contrat ai_legacy_animal_food_reserve.test.js pour couvrir une collision d'identité entre alias canoniques et historiques : le animalId du premier compagnon correspond au id du second. Les deux enregistrements doivent être exclus de la prévision de réserve, comme dans le cycle de soins mensuels ; l'allocation IA doit être identique à celle d'un village sans ces compagnons.
- **Assertions :** comparaison des affectations IA avec le village témoin ; vérification que le calcul de réserve ne modifie aucun enregistrement animal.
- **Fichier modifié :** ai_legacy_animal_food_reserve.test.js uniquement. Commit 8432f98e2ad00b8d0e4cefc9be120ff2c920f2a0, blob b6f2c33cd5349178a5a79f82366098f701d002e9. Commit créé sur develop/bloc1-v136.
- **Tests V462 :** interrogation GitHub Actions sur le SHA exact 8432f98e2ad00b8d0e4cefc9be120ff2c920f2a0 (événement push) : aucun workflow retourné. L'accès disponible permet de lire les runs et journaux mais ne fournit pas d'action de déclenchement manuel workflow_dispatch. Aucun test local n'a été lancé et aucun succès V462 n'est revendiqué. La CI V462 reste à exécuter sur ce SHA exact.
- **Périmètre :** aucun changement moteur, aucune règle économique inventée, aucune modification du choix de priorité alimentaire documenté en V460. Bloc 1 uniquement ; Bloc 2 non commencé. Pourcentage officiel inchangé.
- **Prochain travail :** déclencher/obtenir les deux workflows existants sur 8432f98e2ad00b8d0e4cefc9be120ff2c920f2a0 et lire leurs journaux. Ensuite, poursuivre un audit indépendant du Bloc 1 ; ne pas arbitrer la priorité alimentaire des compagnons sans décision métier validée.
- **Coût :** aucune dépense, activation de facturation ou modification des paramètres de paiement.

## V463 — quarantaine des collisions entre identifiant canonique et alias historique pendant les soins · 30 décembre 2026

- **État initial vérifié :** dépôt public `arnorafter/jeu-schtroumpfs`, branche publiée `develop/bloc1-v136`, tête V462 relue. Journal relu jusqu'à V462 ; `SUIVI/CONTINUITE.md` absent (404). Les contrats `animal_monthly_duplicate_identity_contract.test.js`, `animal_mission_duplicate_identity_contract.test.js`, `ai_legacy_animal_food_reserve.test.js`, le moteur `careAnimals()` et les deux workflows Bloc 1 ont été inspectés.
- **Validation V462 récupérée :** commit exact `8432f98e2ad00b8d0e4cefc9be120ff2c920f2a0`. Régressions Bloc 1 #636 / run `52721011200`, job `163166507704` : **363/363 réussis, 0 échec**. Suite complète #478 / run `52721011199`, job `163166507763` : **593/593 réussis, 0 échec**. Les deux jobs ont terminé en succès ; journaux récupérés.
- **Défaut de couverture ciblé :** les soins mensuels savaient mettre en quarantaine les doublons d'identifiant canonique, et V462 couvrait la détection des collisions canonique/alias historique dans la prévision de réserve IA. Aucun contrat ciblé ne vérifiait encore le même cas au moment de distribuer les rations mensuelles.
- **Travail V463 :** ajout d'un scénario dans `animal_monthly_duplicate_identity_contract.test.js` où le `animalId` historique d'un écureuil correspond à l'`id` canonique d'une cigogne. Les deux compagnons ambigus doivent être mis en quarantaine et ne recevoir ni ration ni évolution de santé/confiance/fatigue ; un troisième compagnon à identité unique doit être soigné normalement.
- **Fichier modifié :** `animal_monthly_duplicate_identity_contract.test.js` uniquement. Commit `de581ea824f7b1eb1f6543abb7ffa760c7add634`, blob `46e1b0d9d03d7684233eccb2d215914918712959`. Relecture après écriture confirmée.
- **Validation ciblée V463 :** workflow identité animale #101 / run `52728709787`, job `163192471527` : **19/19 réussis, 0 échec** ; le nouveau scénario est le test 19 et apparaît en succès dans le journal.
- **Régressions Bloc 1 V463 :** workflow #637 / run `52728709815`, job `163192470999` : conclusion **success** ; checkout du commit de code et exécution ciblée terminés.
- **Suite complète V463 :** workflow #479 / run `52728709766`, job `163192471283` : conclusion **success** sur le SHA exact `de581ea824f7b1eb1f6543abb7ffa760c7add634` ; checkout de ce commit et installation Node.js 22 confirmés dans le journal ; 137 fichiers de test découverts, **594/594 réussis, 0 échec, 0 ignoré**. Le job et la conservation du journal se sont terminés avec succès.
- **Périmètre :** test uniquement, aucun changement de moteur ni règle économique ; Bloc 1 uniquement ; Bloc 2 non commencé. Pourcentage officiel inchangé.
- **Prochain travail :** confirmer la suite complète V463 sur le SHA exact ; poursuivre ensuite l'audit des contrats de cohérence entre prévision alimentaire, quarantaine d'identité et soins mensuels, sans modifier la règle de priorité alimentaire documentée en V460.
- **Coût :** aucune dépense, activation de facturation ou modification des paramètres de paiement.


## V463 — priorité de santé IA sans capacité de soins · 30 décembre 2026

- **État initial vérifié :** branche `develop/bloc1-v136` présente. Journal relu jusqu'à V462. `SUIVI/CONTINUITE.md` reste absent (404). Les validations V462 ont été confirmées dans les journaux CI : commit `8432f98e2ad00b8d0e4cefc9be120ff2c920f2a0`, régressions Bloc 1 run `52721011200` : **363/363 réussis** ; suite complète run `52721011199` : **593/593 réussis**.
- **Anomalie Bloc 1 trouvée :** dans `allocateAI`, le critère de santé servant à départager les habitants à fatigue, rôle et compétences équivalents était désactivé dès qu'un besoin médical existait, même si le village ne possédait aucune infirmerie. Le commentaire moteur indiquait pourtant que cette neutralisation ne devait s'appliquer que pendant une récupération médicale active.
- **Test rouge reproductible :** ajout d'un cas où deux habitants équivalents ont respectivement 75 et 100 de santé, sans infirmerie. L'IA choisissait le premier (moins en santé) parce que `medicalNeed` supprimait le départage. Le test a échoué sur `5b2f2daaecbf6a81427c2b4f481264fb49ba4601`, run suite complète `52728772558` ; le journal indique `'rest' !== 'gardener'`.
- **Correction minimale :** le départage de santé est maintenant neutralisé uniquement lorsque `reserveHealer` est effectivement actif (besoin médical **et** infirmerie disponible). Sans capacité de soins, le départage normal favorise de nouveau l'habitant en meilleure santé. Les règles de seuils de santé, la capacité de travail, la priorité du soigneur et les coefficients de production ne changent pas.
- **Fichiers et commits :** test `ai_health_allocation.test.js`, commit `5b2f2daaecbf6a81427c2b4f481264fb49ba4601`, blob `e24f238db2520bd87dd400094a59d843326ff917`. Workflow Bloc 1 étendu pour exécuter ce contrat, commit `db8a2ea6ea76d76dc16275ab4aad0bf304fcb8d5`, blob `b4912eeefbc4193fa8d0ffd8fb8444b7693de5b0`. Correction moteur, commit validé `c4467dc46ca2a5dcc0adb929339909580b995549`, blob `b337b28f3c0e1d45334833598ac6601910e8a004`.
- **Régressions Bloc 1 :** run `52728909241`, job `163193131011`, checkout du SHA moteur `c4467dc46ca2a5dcc0adb929339909580b995549` : **369 tests, 369 réussis, 0 échec**.
- **Suite complète :** run `52728908961`, job `163193130662`, même SHA : **595 tests, 595 réussis, 0 échec**.
- **Contrôles complémentaires :** validation recherche active run `52728908996`, identité animale run `52728908963`, provisions animales en expédition run `52728908924`, identité mensuelle run `52728909009` : tous **success** sur le même SHA moteur.
- **Conclusion :** anomalie corrigée et testée en rouge puis en vert ; le départage de santé est cohérent avec la capacité réelle de traitement du village. Aucune règle médicale nouvelle n'a été créée.
- **Avancement officiel :** pourcentage inchangé ; Bloc 1 reste ouvert ; Bloc 2 non commencé.
- **Coût :** aucune dépense, activation de facturation ou modification des paramètres de paiement.

## V464 — cohérence des provisions d'expédition et financement réel de l'infirmerie · 30 décembre 2026

- **État initial vérifié :** dépôt public `arnorafter/jeu-schtroumpfs`, branche publiée `develop/bloc1-v136`. Tête finale contrôlée après les commits de correction : `71b69c00640432001de261ada1970c9e2b67f503`. Journal horaire relu ; `SUIVI/CONTINUITE.md` absent (404), donc aucune décision n'a été supposée depuis ce fichier.
- **Anomalie provisions trouvée :** `chargeExpeditionAnimalExtension()` retrouvait le compagnon à partir du seul `mission.animalId`. Elle ne vérifiait pas que le lien inverse `animal.missionId` désignait encore cette même mission. Un ancien pointeur de mission pouvait donc débiter la nourriture d'un compagnon désormais libre ou affecté ailleurs.
- **Test rouge reproductible :** ajout de deux contrats dans `animal_mission_provision_identity_guard.test.js` : compagnon réservé à M2 alors que M1 réclame une ration, puis compagnon sans réservation active. Sur le commit de test `d8e6da503e0cfcf1bb67335ccfbfeb5aa90cfc06`, la suite complète a échoué exactement sur ces deux cas (**597 tests, 595 réussis, 2 échecs**).
- **Correction moteur :** `chargeExpeditionAnimalExtension()` refuse maintenant le débit si l'identifiant de mission est absent/invalide ou si `String(companion.missionId) !== String(mission.id)`. Le refus renvoie `{ok:false,reason:'invalid_reservation'}` avant toute mutation des stocks ou provisions.
- **Workflow :** `.github/workflows/bloc1-regressions.yml` inclut désormais `animal_mission_provision_identity_guard.test.js` dans les filtres et dans la commande ciblée de régression.
- **Contrôle économique adjacent :** la CI a aussi exposé une incohérence entre dose médicale complète et consommation partielle de stock. La règle est maintenant tout-ou-rien : l'infirmerie ne traite que si le stock initial couvre la demande complète ; le seuil est arrondi à trois décimales pour éviter qu'une représentation flottante de 0,045 soit considérée supérieure à 0,045. La production de médicaments du mois reste créditée au stock, qu'un traitement soit financé ou non.
- **Contrats affinés :** `infirmary_medicine_funding_contract.test.js` distingue le stock initial, la production du mois et la consommation de la dose. `ai_health_allocation.test.js` conserve un résident malade en mission sans le compter comme soigneur ou comme capacité de travail disponible ; le scénario réserve bien un créneau de travail après déduction des membres en expédition.
- **Fichiers modifiés sur la série V464 :** `engine.js`, `animal_mission_provision_identity_guard.test.js`, `infirmary_medicine_funding_contract.test.js`, `ai_health_allocation.test.js`, `.github/workflows/bloc1-regressions.yml`. Les changements du suivi sont consignés dans ce fichier.
- **Validation ciblée finale :** workflow Bloc 1 #651 / run `52730422135`, job `163198268146`, checkout du SHA exact `71b69c00640432001de261ada1970c9e2b67f503` : **377/377 réussis, 0 échec, 0 ignoré**. Le journal confirme le succès des deux nouveaux tests de réservation, du cas de résident malade en mission et des contrats de financement de l'infirmerie.
- **Suite complète finale :** workflow #496 / run `52730422134`, job `163198268387`, même SHA exact : **600/600 réussis, 0 échec, 0 ignoré**. Les 137 fichiers de test ont été exécutés sous Node.js 22 ; le journal complet a été conservé comme artefact GitHub Actions.
- **Historique des échecs intermédiaires conservé :** les runs précédents sur `3cf06fc`, `43f9ba9` et `90ee5dc` ont révélé successivement des assertions de test à corriger (production de médicaments, seuil décimal, capacité de travail résiduelle en présence d'un membre en mission). Aucun de ces échecs n'est présenté comme une validation ; la validation finale est celle du SHA `71b69c0`.
- **Périmètre :** Bloc 1 uniquement — économie alimentaire des expéditions, intégrité des réservations animales, soins et capacité de travail. Bloc 2 non commencé. Aucun pourcentage officiel augmenté : les tests et corrections de cohérence ne clôturent pas à eux seuls le Bloc 1.
- **Prochain travail :** poursuivre l'audit du cycle complet d'une expédition (lancement, extension, retour, provisions restantes, libération et sauvegarde/rechargement), en vérifiant les débits et remboursements sans inventer de règle de remboursement.
- **Coût :** aucune dépense, activation de facturation ou modification des paramètres de paiement.


## V465 — financement intégral des soins à l'infirmerie · 30 décembre 2026

- **État initial vérifié :** branche `develop/bloc1-v136` ; tête validée `71b69c00640432001de261ada1970c9e2b67f503`. Le moteur, les tests de santé IA, le nouveau contrat de financement médical et le workflow Bloc 1 ont été relus. `SUIVI/CONTINUITE.md` reste absent (404).
- **Anomalie reproduite en rouge :** avec un service infirmier effectif de 0,9, le besoin mensuel en médicaments est de 0,045. Un stock initial de 0,044 suffisait auparavant à déclencher un soin complet et à faire avancer une maladie de deux mois, alors que le coût intégral n'était pas financé. Le test ciblé a échoué sur le SHA `384147e006c7f0f38f568f6d9bcc4238af61ed4d`, run suite complète `52729902657`.
- **Correction moteur :** le soin n'est accordé que si le stock couvre la dose complète calculée. Aucun reliquat n'est consommé si le stock est insuffisant ; les médicaments produits par le soigneur pendant le mois restent comptabilisés normalement. La dose est arrondie à trois décimales pour neutraliser les imprécisions binaires à la frontière du seuil. Coefficient de production médicale, couverture infirmière, effet du soin et progression naturelle de la maladie inchangés.
- **Fichier moteur :** `engine.js`, commit de correction `6a4f73c1689dfbabee914a9a7aeaa7d132a83a01`, puis précision de seuil `43f9ba9944da12587445af4e53a26e2027f16c66`. Blob moteur vérifié sur la tête finale : `2d27b31ac3675d6f81e1a23bf474a11533035d87`.
- **Contrat de régression :** `infirmary_medicine_funding_contract.test.js` vérifie le cas sous-financé (0,044 : aucun soin complet, aucune consommation) et le cas financé (0,05 : soin normal, consommation de 0,045). Le test tient compte de la production de médicaments du soigneur pendant le mois. Fichier présent sur la tête finale, blob `99e7c061898d81430ca503b14c3e04680357f0c1`. Le workflow Bloc 1 inclut ce contrat, blob `c4024fc550dd9258fa2565fa37207aa50737e577`.
- **Régression ciblée Bloc 1 :** run `52730422135`, job `163198268146`, checkout SHA `71b69c00640432001de261ada1970c9e2b67f503` : **377 tests, 377 réussis, 0 échec**.
- **Suite complète :** run `52730422134`, job `163198268387`, même SHA : **600 tests, 600 réussis, 0 échec**.
- **Validation V464 complémentaire :** le test de santé IA pour un résident malade en mission a été corrigé pour respecter le plafond de main-d'œuvre (quatre habitants théoriques, un en mission, un poste disponible). Cette correction est dans `ai_health_allocation.test.js`, commit `884debd8714f5fdf479d318d0ca50471020b4a23`, blob final `7829cb176aa05f9bad9de14229881eed97de8639`. Il passe dans les 377 tests ciblés et les 600 tests complets ci-dessus.
- **Conclusion :** le soin complet n'est plus accordé gratuitement contre un reliquat insuffisant ; la règle de soin financé est conservée. Les tests de V464 et V465 sont verts sur le SHA final cité.
- **Avancement officiel :** pourcentage inchangé ; Bloc 1 reste ouvert ; Bloc 2 non commencé.
- **Coût :** aucune dépense, activation de facturation ou modification des paramètres de paiement.


## V464 — contrat d'indépendance du financement de l'infirmerie · 30 décembre 2026

- **État initial vérifié :** dépôt public `arnorafter/jeu-schtroumpfs`, branche publiée `develop/bloc1-v136`. Tête précédente `71b69c00640432001de261ada1970c9e2b67f503`; CI de cette tête : régressions Bloc 1 et suite complète SUCCESS. `SUIVI/CONTINUITE.md` absent (404) ; décisions disponibles reprises du journal et du référentiel Bloc 1.
- **Tâche réalisée :** renforcer le contrat de financement de l'infirmerie pour garantir que la dose fixe de traitement (0,045) et l'effet médical existant ne dépendent pas de la compétence de production du soigneur. Deux villages identiques avec compétence 0 et 10 sont comparés, avec stock initial suffisant.
- **Fichier modifié :** `infirmary_medicine_funding_contract.test.js`. Aucun changement moteur, coefficient, coût ni règle métier.
- **Commit de test :** `1f9d3181d48d6a3305817c59200e920501d36f4e`.
- **CI :** régressions Bloc 1 run `52740027718` et suite complète run `52740027745`, tous deux déclenchés sur le SHA exact du test ; en attente au moment de cette entrée. Aucun PASS anticipé.
- **Avancement officiel :** inchangé ; Bloc 1 reste ouvert ; Bloc 2 non commencé.
- **Prochain travail :** relever les deux statuts finaux et les journaux du SHA `1f9d3181d48d6a3305817c59200e920501d36f4e`, corriger toute régression éventuelle, puis poursuivre les contrats de cohérence économique personnage/infrastructure.
- **Coût :** aucune dépense, facturation ou modification des paramètres de paiement.


## V465 — corriger le contrat d'infirmerie après un test rouge · 30 décembre 2026

- **Retour V464 :** les deux workflows sur le SHA `1f9d3181d48d6a3305817c59200e920501d36f4e` ont échoué. Régressions Bloc 1 run `52740027718` : 377/378 ; suite complète run `52740027745` : 600/601. Les journaux identifient un unique test rouge : le niveau de compétence du soigneur modifie aussi la couverture de service de l'infirmerie ; l'hypothèse d'une dose identique entre compétences 0 et 10 n'était donc pas isolée et ne constitue pas un invariant du moteur.
- **Correction du test :** comparaison de deux villages identiques avec stock de médecine initial de 0,05 et 1, tous deux suffisants pour financer le traitement. Le contrat vérifie que la dose et l'effet médical restent identiques lorsque le niveau de réserve varie au-dessus du seuil, sans modifier la compétence du soigneur ni les paramètres de service.
- **Fichier modifié :** `infirmary_medicine_funding_contract.test.js` uniquement. Commit correctif `dba1e35ec22ce091ea9588ae9f0c47a4f55298ca`.
- **CI V465 :** régressions Bloc 1 run `52740155548` et suite complète run `52740155555`, déclenchés sur le SHA exact `dba1e35ec22ce091ea9588ae9f0c47a4f55298ca`, encore en attente au moment de cette entrée.
- **Avancement officiel :** inchangé ; Bloc 1 ouvert ; Bloc 2 non commencé.
- **Prochain travail :** attendre et lire les journaux des deux workflows V465 ; si le test échoue encore, corriger sur preuve du journal avant toute conclusion. Aucun pourcentage ne sera augmenté sans validation verte.
- **Coût :** aucune dépense, activation de facturation ou modification des paramètres de paiement.


### Addendum V465 — validation finale · 30 décembre 2026

- Régressions Bloc 1 run `52740155548`, job `163231057946`, SHA testé `dba1e35ec22ce091ea9588ae9f0c47a4f55298ca` : **SUCCESS, 378/378, 0 échec**.
- Suite complète run `52740155555`, job `163231058181`, même SHA : **SUCCESS, 601/601, 0 échec**.
- Les journaux ont été récupérés ; les étapes checkout exact du commit et installation de Node.js 22 ont réussi. L'échec exploratoire V464 est donc corrigé au niveau du test et la nouvelle couverture est verte.
- Livraison détaillée : `SUIVI/LIVRAISON_BLOC1_V465_2026-12-30.md`.
- **Avancement officiel inchangé** : cette tâche de contrat de non-régression ne clôture pas à elle seule une tâche métier du classeur. Bloc 1 ouvert ; Bloc 2 non commencé.

---

## V470 — libérer toutes les réservations orphelines d'une expédition IA annulée · 30 décembre 2026

- **État initial vérifié :** dépôt public `arnorafter/jeu-schtroumpfs`, branche de travail publiée `develop/bloc1-v136`. Dernier commit antérieur observé : `85d336669f167e7e7d513fea7d80ae1e126827a1`. Le commit corrigeait déjà le nettoyage de toutes les réservations de résidents liées à une mission IA malformée. Le fichier `SUIVI/CONTINUITE.md` est absent ; le présent journal, la livraison V469 et le référentiel de périmètre ont été relus.
- **Tâche réalisée :** transformer la correction V470 en contrat de non-régression explicite. Un cas de mission IA dont un membre déclaré est réservé par une autre mission et dont un troisième résident conserve une réservation orpheline sur la mission annulée vérifie maintenant que seuls les marqueurs de la mission annulée sont supprimés.
- **Assertions :** annulation pour `invalid_mission_team`, aucune récompense/mission conservée, réservation d'une autre mission intacte, réservations orphelines des deux résidents libérées, fatigue du résident hors équipe inchangée.
- **Fichiers modifiés :**
  - `ai_expedition_team_integrity.test.js` — commit `57fb0fd6ade023504fb759a3adf2c4d8d41ddcb9`.
  - `.github/workflows/bloc1-regressions.yml` — ajout du test au déclencheur du workflow ; commit final `02d16fd2317709245ca5280ece9bac25c5d00106`.
  - `SUIVI/AVANCEMENT_HORAIRE.md` — présente entrée append-only.
- **Tests GitHub Actions :** lancés sur le SHA final exact `02d16fd2317709245ca5280ece9bac25c5d00106`. Suite complète #52770464216 (job `163333640104`) et régressions Bloc 1 #52770464168 (job `163333639693`). Le workflow régressions #52770464168 est terminé **SUCCESS** : **392/392**, 0 échec, job `163333639693`. Le journal confirme le checkout du SHA exact et l'exécution Node.js ; le nouveau contrat est inclus dans ces 392 tests. La suite complète #52770464216 est également terminée **SUCCESS** : **616/616**, 0 échec, job `163333640104`. Son journal complet confirme checkout du SHA exact, Node.js 22 et l'archivage du log TAP. Les deux validations (392/392 ciblés et 616/616 complets) sont donc vertes sur le même commit de code.
- **Avancement :** aucun pourcentage modifié. Ce contrat renforce une correction de robustesse déjà intégrée ; il ne clôt pas une tâche métier du classeur. Bloc 1 reste ouvert ; Bloc 2 non commencé.
- **Prochain travail :** lire les résultats et journaux des deux workflows V470 ; corriger toute régression éventuelle puis relancer. Ensuite poursuivre l'audit du cycle d'expédition, notamment cohérence entre réservations des résidents, animaux et sauvegarde/reprise.
- **Coût :** aucune dépense, activation de facturation ou modification des paramètres de paiement.


## V471 — réservations orphelines après annulation pour compagnon invalide · 30 décembre 2026

- État initial : dépôt public accessible, branche develop/bloc1-v136. Journal V470 et test ai_expedition_team_integrity.test.js relus. SUIVI/CONTINUITE.md absent (404 confirmé). V470 vert sur SHA 02d16fd2317709245ca5280ece9bac25c5d00106 : 392/392 ciblés et 616/616 complets.
- Défaut : lors d'une annulation pour compagnon animal invalide, advanceAIMissions ne libérait que les habitants indexés dans l'équipe. Une réservation résiduelle portée par un habitant hors équipe pouvait rester orpheline.
- Correction : la branche invalid_mission_animal parcourt maintenant tous les habitants et supprime uniquement les missionId correspondant exactement à la mission annulée. Les réservations d'autres missions sont conservées.
- Contrat ajouté : compagnon absent, membre valide, réservation d'une autre mission et habitant hors équipe réservé à la mission annulée ; vérifications du nettoyage sélectif, de la fatigue inchangée et de l'absence de récompense.
- Fichiers : engine.js (commit 8141a521ea9ea259315de53859f660d9b84e0b4b) ; ai_expedition_team_integrity.test.js (commit final bea60ba32810cd7bc07b2f734fb711ced1d29b62).
- Tests : pas d'exécution Node locale. La recherche GitHub Actions par SHA final et événement push n'a retourné aucun run à l'heure de cette entrée. Le workflow ciblé surveille engine.js et le test ; résultat CI en attente, aucune réussite revendiquée.
- Avancement officiel inchangé. Bloc 1 ouvert ; Bloc 2 non commencé.
- Prochain travail : récupérer le run déclenché par bea60ba32810cd7bc07b2f734fb711ced1d29b62, vérifier checkout et journaux, corriger toute régression, puis poursuivre le cycle expéditions/sauvegardes.
- Coût : aucune dépense, activation de facturation ou modification des paramètres de paiement.


### V471 — correction après CI initiale

- Sur le SHA bea60ba32810cd7bc07b2f734fb711ced1d29b62, le workflow ciblé #52780300113 a terminé SUCCESS avec 393/393. La suite complète #52780300104 a révélé 617/618 : le nouveau test plaçait le résident orphelin hors de la population déclarée (`pop: 2` pour trois entrées), ce qui déclenchait d'abord `invalid_mission_team` au lieu du scénario animal visé.
- Correction du seul fixture : `actor.pop = 3`, afin que le troisième résident appartienne bien à la population et reste hors de l'équipe d'expédition. Aucun changement de règle métier supplémentaire.
- Nouveau commit de test : 35194d2f04e6a2f47571aafe876164ed8877b3bb. La suite complète doit être relancée et son résultat confirmé avant validation de V471.


## V472 — fixture cohérent pour l'annulation d'une expédition à compagnon invalide · 30 décembre 2026 17:24

- **État initial vérifié :** branche publiée `develop/bloc1-v136`. Le commit de test V471 `35194d2f04e6a2f47571aafe876164ed8877b3bb` a été inspecté. `SUIVI/CONTINUITE.md` et `SUIVI/README.md` sont absents (404) ; le journal horaire et `SUIVI/REFERENTIEL_PERIMETRE_BLOC1.md` ont été relus.
- **Résultats V471 vérifiés :** workflow ciblé #52780441617 SUCCESS, 393/393 ; suite complète #52780441652 FAILURE, 617/618. Les deux jobs ont checkouté le SHA exact `35194d2f04e6a2f47571aafe876164ed8877b3bb`. Le journal complet a identifié un seul échec : le scénario annonçait `invalid_mission_animal` mais le second membre de l'équipe était réservé par `other-mission`, provoquant correctement `invalid_mission_team` avant l'inspection du compagnon.
- **Correction du fixture uniquement :** les deux membres déclarés de l'équipe portent désormais la réservation `AI0-1`; le troisième habitant conserve la réservation orpheline de la mission annulée ; un quatrième habitant porte `other-mission` afin de vérifier qu'une réservation étrangère reste intacte. Population déclarée réglée à 4. Le test vérifie les quatre états, la fatigue du résident hors équipe, l'absence de récompense et la suppression de la mission.
- **Fichier modifié :** `ai_expedition_team_integrity.test.js`, commit `bea7f5134676689fcb8de704f271293f3a76f3ca`. Aucun changement moteur ni règle économique.
- **Validation :** le commit de correction du test vient d'être publié. Les workflows de régression et suite complète doivent encore être vérifiés sur ce nouveau SHA ; aucun résultat vert n'est revendiqué à cette étape.
- **Avancement officiel inchangé :** aucun pourcentage augmenté. Bloc 1 ouvert ; Bloc 2 non commencé.
- **Prochain travail :** vérifier les workflows déclenchés par le commit `bea7f5134676689fcb8de704f271293f3a76f3ca`, lire les journaux, corriger toute anomalie puis relancer.
- **Coût :** aucune dépense, activation de facturation ou modification des paramètres de paiement.


## V473 — libération des réservations résidentes orphelines au retour d'expédition IA · 30 décembre 2026 18:04

- **État initial vérifié :** branche `develop/bloc1-v136` présente. V472 relu ; `SUIVI/CONTINUITE.md` absent (404) ; référentiel Bloc 1 et workflows existants relus.
- **Validation V472 récupérée sur le SHA exact `bea7f5134676689fcb8de704f271293f3a76f3ca` :** régressions ciblées #52791230378 SUCCESS, **393/393** ; suite complète #52791230453 SUCCESS, **618/618**. Les deux journaux confirment checkout du SHA exact et Node.js 22. Journaux de tests consultés ; aucune défaillance.
- **Anomalie V473 :** au retour normal d'une expédition IA, le moteur supprimait `missionId` uniquement aux membres indexés dans `mission.team`. Un résident hors équipe qui conservait une réservation résiduelle portant l'identifiant de cette mission pouvait rester bloqué après la suppression de la mission.
- **Correction :** les bonus normaux de retour (fatigue et compétence) restent strictement réservés aux membres déclarés de l'équipe. Après ces bonus, le moteur parcourt les résidents et supprime uniquement les réservations dont `missionId` correspond exactement à la mission qui vient de rentrer. Les réservations d'autres missions sont conservées ; aucun bonus n'est accordé au résident orphelin.
- **Test de non-régression :** scénario avec deux membres d'équipe, un résident hors équipe réservé à la même mission et un résident réservé à une autre mission. Vérifie le nettoyage ciblif, les bonus uniquement sur les deux membres, l'absence de bonus sur le résident orphelin, la conservation de la réservation étrangère et le retour effectif.
- **Fichiers modifiés :** `ai_expedition_team_integrity.test.js` commit `3166efbcf1632ddb609b817945dd71621bae1f69` ; `engine.js` commit final code `d6a69a7cf75530a046e9791a27405abcbc208a6f`.
- **Validation V473 :** workflows de régressions Bloc 1 et suite complète déclenchés par le commit moteur final ; résultats à récupérer sur le SHA final. Aucun résultat de test V473 revendiqué avant achèvement.
- **Progression :** pourcentage officiel inchangé. Bloc 1 uniquement ; Bloc 2 non commencé. Aucune modification de coût, provision, récompense ou coefficient.
- **Prochain travail :** vérifier les deux workflows et leurs journaux sur le SHA final ; poursuivre ensuite l'audit des annulations/retours et des réservations après sauvegarde/rechargement.
- **Coût :** aucune dépense, activation de facturation ou modification des paramètres de paiement.


### V473 — correction après première CI

- **Première campagne sur `d6a69a7cf75530a046e9791a27405abcbc208a6f` :** workflow identité animale #52798539062 SUCCESS ; provisions animales #52798538981 SUCCESS ; recherche active #52798538955 SUCCESS ; identité mensuelle #52798539010 SUCCESS. Régressions Bloc 1 #52798539121 FAILURE (**393/394**) et suite complète #52798539041 FAILURE (**619/620**).
- **Échec identifié dans les journaux :** le test préexistant `AI rescue cancellation also releases orphan reservations outside its declared team` retrouvait une réservation `rescue-3-1` après annulation. Le cycle pouvait tenter de planifier une nouvelle mission dans le même tick que l'annulation, ce qui rendait le contrôle de réservation ambigu.
- **Correction complémentaire moteur :** `advanceAIMissions` ne planifie plus de nouvelle expédition/sauvetage dans le même tick lorsqu'une mission vient d'être annulée (annulation expédition ou sauvetage). Le tick suivant pourra reprendre la planification normalement. Le nettoyage ciblé V473 et les bonus des seuls membres déclarés restent inchangés.
- **Commit moteur final de cette correction :** `30c0ec08323e0bc9aae0a6121c304efcf4d76a68`.
- **Validation :** les workflows précédents sont considérés comme échoués ; une nouvelle campagne complète est déclenchée sur le nouveau SHA. Aucun succès final V473 revendiqué avant lecture des nouveaux journaux.


### V473 — validation finale après correction de l'annulation dans le même tick

- La première campagne sur le commit intermédiaire `d6a69a7cf75530a046e9791a27405abcbc208a6f` avait échoué : 393/394 régressions et 619/620 tests complets. Le test a montré qu'après l'annulation, le planificateur pouvait tenter de lancer une nouvelle mission dans le même tick.
- Garde-fou ajouté dans `advanceAIMissions` : aucune nouvelle expédition/sauvetage n'est planifiée pendant le tick où une mission est annulée. La planification reprend au tick suivant.
- Commit de correction : `30c0ec08323e0bc9aae0a6121c304efcf4d76a68`.
- Validation finale sur ce SHA exact : suite complète #52798759553 SUCCESS **620/620** ; régressions Bloc 1 #52798759717 SUCCESS **394/394**. Les deux journaux confirment le checkout du SHA exact. Les quatre workflows complémentaires ont également terminé SUCCESS : identité animale 26/26 (#52798759609), identité mensuelle 85/85 (#52798759539), provisions animales 53/53 (#52798759614), recherche active 26/26 (#52798759611).

## V474 — nettoyage des réservations orphelines après annulation d'un sauvetage IA · 30 décembre 2026 18:04

- **État initial vérifié :** branche `develop/bloc1-v136`, HEAD documentaire `17326537cf554a15f529d04ff3e911f74c131c70` avant la présente livraison ; journal horaire et référentiel Bloc 1 relus. `SUIVI/CONTINUITE.md` reste absent (404).
- **V472 récupérée et validée :** commit de test `bea7f5134676689fcb8de704f271293f3a76f3ca`, régressions 393/393 (#52791230378) et suite complète 618/618 (#52791230453).
- **Défaut reproduit :** l'annulation d'un sauvetage IA pour équipe invalide ne libérait que les habitants déclarés dans `mission.team`. Un habitant hors équipe pouvait conserver une réservation `missionId` orpheline.
- **Test rouge :** commit `f980d95363e897d56ba4818e0b7a4be0b7273510`. Régressions #52798509392 : 393/394 ; suite complète #52798509409 : 618/619. Les journaux identifient la réservation résiduelle `rescue-3-1`.
- **Correction moteur :** `freeTeam` dans `advanceAIRescueMission` parcourt désormais tous les habitants et ne supprime que les réservations portant exactement l'identifiant de la mission. Les réservations étrangères sont conservées. Commit `69aba3ef2fa0642f209f12d29fd4e772dd5a35ae`.
- **Interaction de planification corrigée :** le garde-fou du commit `30c0ec08323e0bc9aae0a6121c304efcf4d76a68` empêche le lancement d'une nouvelle expédition/sauvetage dans le même tick qu'une annulation. Il est inclus dans la validation finale.
- **Validation finale sur SHA exact `30c0ec08323e0bc9aae0a6121c304efcf4d76a68` :** suite complète 620/620 (#52798759553), régressions Bloc 1 394/394 (#52798759717), identité animale 26/26 (#52798759609), identité mensuelle 85/85 (#52798759539), provisions animaux 53/53 (#52798759614), recherche active 26/26 (#52798759611). Six workflows SUCCESS ; les journaux principaux confirment le checkout du SHA exact.
- **Fichiers :** `ai_prisoner_rescue.test.js` et `engine.js`. Livraison détaillée : `SUIVI/LIVRAISON_BLOC1_V474_2026-12-30.md`.
- **Avancement officiel inchangé :** aucune tâche métier du classeur clôturée par cette correction. Bloc 1 ouvert ; Bloc 2 non commencé.
- **Coût :** aucune dépense, activation de facturation ou modification des paramètres de paiement.
- **Prochaine tâche :** audit des sauvegardes/rechargements de sauvetage : annulation, retraite, retour, attente de logement et réservations des trois factions.


## V476 — reprise d'un sauvetage IA après attente de logement et rechargement · 30 décembre 2026

- **État initial vérifié :** branche `develop/bloc1-v136` retrouvée. Fichiers V475, journal horaire, référentiel Bloc 1 et workflow complet relus. `SUIVI/CONTINUITE.md` absent (404).
- **Validation V475 récupérée :** sur le SHA exact `1b3151026149be232df98222852318a6125162bb`, suite complète #52802247271 SUCCESS (**621/621**) et régressions ciblées #52802247207 SUCCESS (**395/395**). Les deux journaux confirment le checkout exact et zéro échec.
- **Travail V476 :** ajout dans `ai_prisoner_rescue.test.js` d'un scénario qui mène un sauvetage jusqu'à `awaiting_housing`, vérifie la libération des réservations de l'équipe, sérialise/recharge la faction, restaure une capacité de logement, puis reprend le sauvetage. Le contrat contrôle la conservation de la mission en attente, le maintien du prisonnier chez la faction détentrice, le retour d'un seul résident, la suppression de la mission achevée et l'absence de réservation résiduelle.
- **Commit test :** `ae8fda20e97108fd93f4abd4889c7fd1233000a9`.
- **Renforcement CI :** `.github/workflows/full-suite.yml` ajoute une étape ciblée `node --test ai_prisoner_rescue.test.js` avant la suite complète, afin de rendre les erreurs de cycle de sauvetage immédiatement visibles. Commit workflow : `be621c932d4ec47be39a1bb86c1c53c81085e11f`.
- **Exécution des tests :** Node.js 22.16.0 est présent dans l'environnement local, mais le clone du dépôt n'a pas pu être établi car l'accès réseau à github.com échoue par résolution DNS. Recherche des exécutions Actions pour le SHA workflow `be621c932d4ec47be39a1bb86c1c53c81085e11f` : aucune exécution retournée par GitHub au moment de ce relevé. Aucun résultat de test V476 n'est revendiqué. La nouvelle étape ciblée et la suite complète sont configurées dans le workflow existant ; l'absence d'exécution doit être résolue avant validation.
- **Fichiers modifiés :** `ai_prisoner_rescue.test.js`, `.github/workflows/full-suite.yml`, présent journal.
- **Progression officielle :** inchangée ; test de robustesse et observabilité CI, aucune tâche métier clôturée. Bloc 1 uniquement ; Bloc 2 non commencé.
- **Prochain travail :** obtenir une exécution GitHub Actions sur le SHA final de V476 et lire les journaux. Si le test échoue, corriger la logique ou le scénario selon la cause prouvée, puis relancer.
- **Coût :** aucune dépense, activation de facturation ou modification des paramètres de paiement.


## V477 — sauvegarde multi-factions du sauvetage en attente de logement · 30 décembre 2026 20:10

- **État réel contrôlé :** branche `develop/bloc1-v136`, journal horaire, test `ai_prisoner_rescue.test.js`, moteur `engine.js` et workflow `.github/workflows/full-suite.yml` relus. `SUIVI/CONTINUITE.md` et `SUIVI/REFERENTIEL_BLOC1.md` ne sont pas présents à ces chemins (404) ; aucune continuité n'est inventée.
- **Défaut de couverture identifié dans V476 :** le test sérialisait uniquement la faction propriétaire (`serializeSaveState(owner)`) et gardait la faction détentrice du prisonnier dans une variable externe. Il ne prouvait donc pas la persistance du prisonnier détenu dans la sauvegarde multi-factions réellement représentative.
- **Correction du test :** sérialisation de l'état racine avec `ai:[holder]`, récupération de la faction noire depuis l'état rechargé, puis reprise du sauvetage avec les factions rechargées. Vérification du maintien du prisonnier avant reprise et de sa libération après retour. Suppression d'une assertion dupliquée sur le nombre de résidents.
- **Commit test :** `4a6f053d2ee9c179299841c871040a14d3d96a72`.
- **Validation :** aucun test local revendiqué à ce stade ; accès réseau GitHub indisponible depuis le conteneur. La suite V476 n'a pas encore d'exécution Actions associée connue ; le nouveau commit doit être vérifié avant de conclure sur les tests.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé. Avancement officiel inchangé, car il s'agit d'un renforcement de test et non d'une tâche métier clôturée.
- **Coût :** aucune dépense, activation de facturation ou modification des paramètres de paiement.


## V478 — annulation de sauvetage : sauvegarde multi-factions · 30 décembre 2026 20:24

- **État réel contrôlé :** dépôt public `arnorafter/jeu-schtroumpfs`, branche publiée `develop/bloc1-v136` (branche par défaut du dépôt : `main`). Le moteur, les tests, le workflow complet et le journal ont été relus. `SUIVI/CONTINUITE.md` et `SUIVI/REFERENTIEL_BLOC1.md` sont absents à ces chemins (404) ; aucune règle non présente n'est supposée.
- **Validation V477 récupérée sur le SHA exact :** commit de test `4a6f053d2ee9c179299841c871040a14d3d96a72`. GitHub Actions #534 / run `52820719524` : étape ciblée sauvetage **11/11**, suite complète **622/622**, zéro échec. Checkout du job confirmé par le journal : SHA exact `4a6f053d2ee9c179299841c871040a14d3d96a72`. Régressions affectations/repos #687 / run `52820717596` : **396/396**, zéro échec, même checkout exact.
- **Travail V478 :** le test d'annulation après sauvegarde/rechargement sérialisait encore uniquement la faction propriétaire et conservait le détenteur du prisonnier hors sauvegarde. Il sérialise maintenant `{...owner, ai:[holder]}`, récupère le détenteur depuis l'état rechargé et vérifie que le prisonnier y reste après l'annulation, sans transfert ni perte de ressources et sans libérer une réservation étrangère.
- **Commit test V478 :** `ee9b8adf8ab035c83ffbc7dbd353a84ad15f0cd9`.
- **Validation V478 :** en attente de l'exécution Actions déclenchée par ce commit ; aucun résultat n'est anticipé. Les résultats V477 ci-dessus ne sont pas présentés comme tests de V478.
- **Fichiers modifiés dans V478 :** `ai_prisoner_rescue.test.js`, présent journal.
- **Progression officielle :** inchangée ; couverture de test renforcée, aucune tâche métier clôturée. Bloc 1 uniquement ; Bloc 2 non commencé.
- **Prochain travail :** vérifier l'exécution ciblée et la suite complète sur le SHA V478 exact, lire les journaux, puis continuer l'audit des cycles de missions/sauvegardes des factions.
- **Coût :** aucune dépense, activation de facturation ou modification des paramètres de paiement.


### Complément de validation V478 — 30 décembre 2026 20:25

- **SHA effectivement testé et confirmé dans le log checkout :** `ee9b8adf8ab035c83ffbc7dbd353a84ad15f0cd9`.
- **GitHub Actions #535 / run `52822955579` :** étape ciblée `ai_prisoner_rescue.test.js` **11/11**, puis suite complète **622/622**, zéro échec, zéro test ignoré. Job `full-node-test-suite` terminé SUCCESS.
- **GitHub Actions #688 / run `52822955491` :** régressions affectations/repos **396/396**, zéro échec, zéro test ignoré. Job `legacy-rest-regressions` terminé SUCCESS.
- Les journaux ont été récupérés ; les deux scénarios de sauvegarde/rechargement (annulation et attente de logement) passent sur le SHA V478 exact. La suite couvre aussi les tests UI et les contrôles d'économie présents dans le dépôt.
- **Progression officielle :** inchangée. Cette livraison clôt une couverture de non-régression, pas un lot fonctionnel complet du Bloc 1.


## V479 — vérification croisée des coûts d'expédition et d'entretien sur les trois factions · 30 décembre 2026

- **État initial vérifié :** dépôt `arnorafter/jeu-schtroumpfs`, branche publiée `develop/bloc1-v136` (dépôt dont la branche par défaut reste `main`). Lecture du journal horaire, du référentiel `SUIVI/REFERENTIEL_PERIMETRE_BLOC1.md`, des audits V239/V244, du moteur `engine.js`, des tests de coûts animaux et d'entretien, ainsi que des workflows. `SUIVI/CONTINUITE.md` et `SUIVI/REFERENTIEL_BLOC1.md` sont absents à ces chemins ; le référentiel présent est `REFERENTIEL_PERIMETRE_BLOC1.md`.
- **Priorité suivie :** le référentiel V277 demande de vérifier que les provisions d'animaux engagés en expédition et les charges d'exploitation des bâtiments sont effectivement imputées, sans modifier les coefficients gelés.
- **Constat moteur :** `planAIMission` prépaie les provisions de l'animal assigné et les consigne sur la mission ; `careAnimals` ignore l'animal réservé. `monthly` calcule l'entretien des maisons et bâtiments puis déduit bois/fibres dans la même boucle commune appelée pour les trois factions. Aucun défaut moteur démontré par l'audit statique ; aucune règle économique ni coefficient n'a été changé.
- **Travail V479 :** extension du test `animal_mission_lifecycle.test.js` pour contrôler le prépaiement exact d'une expédition IA et l'absence de seconde ration d'entretien de l'animal réservé pour les factions bleue, noire et Amazones. Extension de `monthly_building_economy_contract.test.js` pour vérifier la déduction exacte et unique de l'entretien (0,8 bois ; 0,07 fibres dans le scénario de test) dans les trois économies mensuelles, sans prélèvement de nourriture.
- **Commit test animaux :** `c9e557f6014267cde64725ebe4c6b44e0766cf04`.
- **Commit test entretien :** `0054502d739b6063e53df15fbe103354b295dbbc`.
- **CI déclenchée par les pushs :** pour le commit animaux, run ciblé provisions #238 (`52829822266`), suite complète #536 (`52829822241`) et identité mensuelle #251 (`52829822062`). Pour le commit entretien, régressions affectations/repos #690 (`52829828273`) et suite complète #537 (`52829828167`). Au moment de cette entrée, les runs étaient en file/en cours ; aucun PASS n'est revendiqué avant lecture des conclusions et journaux.
- **Fichiers modifiés :** `animal_mission_lifecycle.test.js`, `monthly_building_economy_contract.test.js`, présent journal. Aucun fichier moteur ni coefficient économique modifié.
- **Progression officielle :** inchangée ; couverture de vérification transversale renforcée, aucune tâche métier du classeur clôturée. Bloc 1 uniquement ; Bloc 2 non commencé.
- **Coût :** aucune dépense, activation de facturation ou modification des paramètres de paiement.
- **Suite :** récupérer les statuts finaux et journaux des cinq exécutions, corriger tout échec éventuel, puis poursuivre le contrôle des charges et réserves des factions.


### Complément de validation et correction V479 — 30 décembre 2026 20:07

- **Échec intermédiaire identifié précisément :** sur le commit `0054502d739b6063e53df15fbe103354b295dbbc`, la régression #690 et la suite #537 échouaient uniquement sur l'égalité stricte du test d'entretien : le calcul IEEE 754 renvoyait `0.06999999999999999` pour les fibres au lieu de la représentation décimale `0.07`. Aucun défaut du calcul de l'entretien n'était mis en évidence ; le test comparait une somme flottante sans tolérance.
- **Correction du test :** comparaison du bois exact à 0,8 et des fibres avec une tolérance de `1e-12`. Commit de correction : `2a0b3d4eaf43de7b310ec68367c21c5128268f8a`.
- **Validation finale sur le SHA exact `2a0b3d4eaf43de7b310ec68367c21c5128268f8a` :**
  - GitHub Actions full suite #538 / run `52829952729` : checkout du SHA exact confirmé dans le log ; étape ciblée sauvetage **11/11**, suite complète **623/623**, zéro échec, zéro ignoré ; job `full-node-test-suite` SUCCESS.
  - GitHub Actions régressions affectations/repos #691 / run `52829953248` : checkout du SHA exact confirmé ; **397/397**, zéro échec, zéro ignoré ; job `legacy-rest-regressions` SUCCESS.
- **Validation complémentaire de la première modification :** workflow provisions animales #238 / run `52829822266` sur le commit `c9e557f6014267cde64725ebe4c6b44e0766cf04` : `animal_mission_lifecycle.test.js` **53/53 PASS**. Suite complète #536 et régressions #689 également SUCCESS sur ce commit ; la validation finale #538/#691 sur son descendant couvre le test corrigé.
- **Bilan V479 :** les coûts d'expédition des animaux et l'entretien mensuel des bâtiments sont maintenant couverts explicitement pour les factions bleue, noire et Amazones. Aucune valeur économique ni règle moteur n'a été modifiée ; seul le test de précision flottante a été corrigé. Les résultats intermédiaires en échec sont conservés dans l'historique, avec leur cause et leur correction.
- **Progression officielle :** inchangée. Couverture de validation renforcée, aucune tâche métier du classeur clôturée par ces seuls tests. Bloc 1 uniquement ; Bloc 2 non commencé.
- **Coût :** aucune dépense, activation de facturation ou modification des paramètres de paiement.
- **Prochaine tâche :** poursuivre l'audit fonctionnel du cycle mensuel et des effets des bâtiments, sans modifier les coefficients gelés ; distinguer toute règle non spécifiée avant implémentation.


## V480 — ignorer les décomptes de bâtiments invalides à l'initialisation mensuelle · 30 décembre 2026 21:30

- **État initial vérifié :** dépôt réel `arnorafter/jeu-schtroumpfs`, branche publiée `develop/bloc1-v136`, HEAD de départ `91262edb2dc68f062e5cf434db6f043f9ce3fa13`. Journal horaire et référentiel `SUIVI/REFERENTIEL_PERIMETRE_BLOC1.md` relus. `SUIVI/CONTINUITE.md` et `SUIVI/REFERENTIEL_BLOC1.md` absents à ces chemins (404).
- **Travail concret :** ajout d'un contrat dans `monthly_building_economy_contract.test.js` pour une sauvegarde contenant `garden: Infinity`, `kitchen: NaN`, `warehouse: -1` et `workshop: 1`, avec conservation d'une condition existante `warehouse: 43`.
- **Défaut reproduit avant correction :** le test rouge a montré la création erronée de `garden: 100` pour le décompte Infinity. Commit de test `7e758670e9d5bb12aa6cc31a5c3cf34d5896f2c4`. Actions #539 : 623/624, un échec attendu ; #692 : 397/398, un échec attendu.
- **Correction moteur :** `engine.js` convertit une seule fois le décompte et ne crée un enregistrement de condition que si la valeur est finie et strictement positive. Les conditions déjà enregistrées sont préservées. Aucun coefficient ni coût/rendement nominal modifié.
- **Commit final :** `e82ca56c0e638a1f5ca8252b1455c44d6b4d9ffc`.
- **Validation Actions sur le SHA final exact :** suite complète #540 **624/624**, étape ciblée sauvetage 11/11 ; régressions #693 **398/398** ; identité animale #122 **26/26** ; provisions animales #239 **53/53** ; identité mensuelle #252 **85/85** ; recherche active #240 SUCCESS. Six workflows SUCCESS, zéro échec. Journaux récupérés ; checkout exact du SHA final confirmé dans la suite complète et les régressions.
- **Fichiers modifiés :** `engine.js`, `monthly_building_economy_contract.test.js`, présent journal et `SUIVI/LIVRAISON_BLOC1_V480_2026-12-30.md`.
- **Progression officielle :** delta **+0**, aucun pourcentage modifié ; correctif de robustesse, aucune tâche métier complète du classeur clôturée. Bloc 1 uniquement ; Bloc 2 non commencé.
- **Prochain travail :** poursuivre l'audit du cycle mensuel des bâtiments, notamment limites de stockage et effets de service sur sauvegardes dégradées, sans toucher aux coefficients gelés.
- **Coût :** aucune dépense, facturation ou modification des paramètres de paiement.


## V481 — normalisation des décomptes de bâtiments dans les capacités mensuelles · 30 décembre 2026 21:36

- **État réel vérifié :** dépôt `arnorafter/jeu-schtroumpfs`, branche publiée `develop/bloc1-v136`. Référentiel `SUIVI/REFERENTIEL_PERIMETRE_BLOC1.md` et journal horaire relus. `SUIVI/CONTINUITE.md` et `SUIVI/REFERENTIEL_BLOC1.md` restent absents (404). Les six workflows rattachés au commit V480 `e82ca56c0e638a1f5ca8252b1455c44d6b4d9ffc` sont SUCCESS.
- **Constat de code :** après V480, `maintenance()` neutralisait les décomptes négatifs/non finis, mais `monthly()` réutilisait encore les valeurs brutes pour les capacités du stock (`food/wood/fibres/med`), le bonus du jardin et la couverture des services. Une valeur `warehouse: Infinity` pouvait donc supprimer de fait le plafond de stockage ; un décompte négatif diminuait indûment les capacités.
- **Test de non-régression ajouté :** `monthly_building_economy_contract.test.js` couvre `warehouse: Infinity`, `NaN` et `-1` avec des stocks au-dessus des plafonds de base, ainsi que `garden: Infinity` pour la production alimentaire.
- **Commit test :** `c91d25e39a4e07e3790715a72d1cafa30fa6abb7`.
- **Correction moteur :** commit `e5f68cd1fa49bb56ad85e77044f3db8bdf481dd9`. `monthly()` emploie maintenant un normaliseur local fini/non négatif pour la couverture des services, le bonus jardin et toutes les capacités liées à l'entrepôt. Les valeurs nominales et coefficients gelés ne changent pas.
- **Diff vérifié :** le commit `e5f68cd1fa49bb56ad85e77044f3db8bdf481dd9` ne modifie que `engine.js` ; le commit précédent porte les deux tests ajoutés. Le contenu publié de ces deux fichiers a été relu après écriture.
- **Validation :** le checkout local a échoué car la résolution DNS de `github.com` est indisponible. Node.js 22 est installé, mais les sources complètes du dépôt n'ont pas pu être clonées. Aucun run GitHub Actions n'est associé au commit de test ou au commit moteur dans la réponse de l'API Actions (`push` : liste vide). L'intégration GitHub disponible ne propose pas d'action de dispatch manuel. **Les nouveaux tests ne sont donc pas encore exécutés ; V481 n'est pas déclarée validée.** Les workflows SUCCESS de V480 portent sur l'ancien SHA et ne valident pas V481.
- **Progression officielle :** delta **+0**, aucun pourcentage modifié. Bloc 1 uniquement ; Bloc 2 non commencé.
- **Fichiers modifiés :** `engine.js`, `monthly_building_economy_contract.test.js`, présent journal et rapport V481.
- **Prochaine action impérative :** déclencher/récupérer la suite de tests existante sur le SHA `e5f68cd1fa49bb56ad85e77044f3db8bdf481dd9`, confirmer les nouveaux tests et les tests de régression, corriger tout échec puis relancer. Ne pas clôturer V481 ni augmenter les pourcentages avant ces résultats.
- **Coût :** aucune dépense, facturation ou modification des paramètres de paiement.


### Validation finale V481 — 30 décembre 2026 21:38

- **SHA exact testé :** `e5f68cd1fa49bb56ad85e77044f3db8bdf481dd9`. Le log du workflow confirme le fetch du SHA puis le checkout de ce commit exact sur `develop/bloc1-v136`.
- **Suite complète #541 / run `52835163563` : SUCCESS — 626/626 PASS, 0 échec, 0 ignoré.** Les deux nouveaux tests sont explicitement verts : `invalid warehouse counts cannot expand or shrink monthly storage capacities` (test 292) et `non-finite garden counts do not multiply monthly food production` (test 293).
- **Régressions affectations/repos #694 / run `52835163564` : SUCCESS — 400/400 PASS, 0 échec, 0 ignoré.**
- **Quatre autres workflows :** recherche active `52835163630`, identité mensuelle `52835163619`, provisions animaux en expédition `52835163697`, identité animale `52835163646` : tous terminés SUCCESS.
- **Total : 6 workflows SUCCESS.** Aucun correctif supplémentaire requis ; les tests nouveaux et les tests de régression sont verts.
- **Progression officielle :** delta **+0** maintenu ; V481 est une correction de robustesse et n'achève pas une tâche métier du classeur. Bloc 1 uniquement, Bloc 2 non commencé.


## V482 — validation des durées de provisions animales en expédition · 30 décembre 2026 22:23

- **État initial vérifié :** branche publiée `develop/bloc1-v136` (seule branche correspondant à la recherche `bloc1-v136`). Journal horaire, rapport V481 et référentiel `SUIVI/REFERENTIEL_PERIMETRE_BLOC1.md` relus. Les deux fichiers de continuité `SUIVI/CONTINUITE.md` et `SUIVI/REFERENTIEL_BLOC1.md` sont absents à leurs chemins historiques.
- **Contexte de priorité :** le référentiel demande explicitement de vérifier les coûts d'animaux engagés en expédition et les charges d'exploitation dans le cycle mensuel. Cette exécution traite le premier point, sans changer les tarifs ni les coefficients.
- **Défaut identifié :** `animalMissionProvisionCost` et `chargeExpeditionAnimalExtension` convertissaient la durée avec `Math.ceil(Number(months)||0)`. `Infinity` restait infini ; le helper de calcul pouvait donc produire un coût non fini et le chemin de facturation ne rejetait pas explicitement une durée corrompue.
- **Modification moteur :** commit `aa194d4bcae860cdc6dbb994a3a5dffcd5125dcd`. Les durées non finies produisent désormais un coût nul dans le helper pur et sont refusées par le chemin de débit avec `{ok:false,reason:'invalid_duration'}`, avant toute modification du stock ou des cumuls de provisions. Les durées finies conservent l'arrondi au mois supérieur.
- **Tests ajoutés :** commit `2907eadc64b59a2b6d4eed2261511a84711f5b12`, dans `monthly_building_economy_contract.test.js`. Deux contrats couvrent les durées `Infinity`, `-Infinity`, `NaN`, et une durée finie 1.2 mois pour confirmer l'arrondi et le débit normal.
- **Validation au moment de ce relevé :** aucun workflow Actions n'est encore retourné pour le SHA de test `2907eadc64b59a2b6d4eed2261511a84711f5b12` (requêtes push répétées, liste vide). Le clone local reste indisponible par DNS GitHub ; aucune exécution locale n'est revendiquée. **V482 n'est pas validée** tant que les nouveaux tests, la suite complète et les régressions n'ont pas tourné sur le SHA exact.
- **Fichiers modifiés :** `engine.js`, `monthly_building_economy_contract.test.js`, présent journal et rapport V482.
- **Progression officielle :** delta **+0** ; aucun pourcentage touché. Bloc 1 uniquement ; Bloc 2 non commencé.
- **Prochaine action impérative :** récupérer les workflows GitHub Actions pour le SHA `2907eadc64b59a2b6d4eed2261511a84711f5b12`, lire leurs journaux, corriger tout échec puis relancer la suite complète et les régressions sur le commit corrigé. Ne pas annoncer V482 validée avant cette vérification.
- **Coût :** aucune dépense, facturation ou modification des paramètres de paiement.


### Résultats intermédiaires et correction du test V482 — 30 décembre 2026 22:23

- Le push initial du test a déclenché deux workflows : suite complète #? run `52842841833` et régressions #? run `52842842081`, sur le SHA `2907eadc64b59a2b6d4eed2261511a84711f5b12`.
- **Échec initial identifié précisément :** le test avait supposé à tort que le tarif alimentaire du `squirrel` était 0,5 par mois. Le journal de test montre un tarif réel de 1 ; le moteur n'était pas en cause. Suite complète : 627 PASS / 1 FAIL ; régressions : 401 PASS / 1 FAIL, même assertion erronée.
- **Correction du test uniquement :** la fixture attend maintenant 1 unité par mois, donc 2 unités pour 1,2 mois arrondis à 2. Aucun changement moteur supplémentaire. Commit de test corrigé : `e4c12ca85c81c1e423e001cfc5365049e065e532`.
- **Relance sur le SHA corrigé :** suite complète run `52842949358` et régressions run `52842949335`, tous deux déclenchés sur `e4c12ca85c81c1e423e001cfc5365049e065e532`. Au moment de cette mise à jour, la suite complète est `in_progress` et les régressions `queued`. Résultats finaux et journaux à récupérer avant de déclarer V482 validée.
- **Progression officielle :** delta +0 ; aucun pourcentage modifié.


### Reprise V482 — analyse des échecs et correction de fixture · 30 décembre 2026 23:24

- **État du dépôt recontrôlé :** branche publiée `develop/bloc1-v136`. Référentiel Bloc 1, journal horaire et rapport V482 relus avant intervention. Le code moteur actuel contient bien le garde-fou de durée non finie.
- **Résultats récupérés sur SHA corrigé initial `e4c12ca85c81c1e423e001cfc5365049e065e532` :** suite complète run `52842949358` = 627 PASS / 1 FAIL ; régressions run `52842949335` = 401 PASS / 1 FAIL.
- **Cause exacte dans les deux journaux :** le test `finite expedition animal ration durations retain monthly rounding and charging` attendait 2 unités pour un écureuil sur 1,2 mois, alors que le code et `ANIMAL_SPECIES` fixent la ration à 0,5 unité/mois. L'arrondi à 2 mois donne donc 1 unité. Ce n'est pas une régression moteur ; l'assertion de coût était erronée.
- **Correction du test uniquement :** attente ramenée à 1 unité, stock final 9 au lieu de 8, provisions de mission et total à 1. Commentaire explicite du tarif de 0,5/mois ajouté. Nouveau commit : `b98c3ff0c6d0c95211c6af44ebf904d6d7ce3bea`. Aucun changement supplémentaire du moteur.
- **Validation de la nouvelle correction :** deux consultations Actions `push` pour ce SHA ne retournent encore aucun workflow. La correction est publiée mais les tests ne sont pas encore relancés/confirmés ; V482 reste NON VALIDÉE. Ne pas confondre les 627/1 et 401/1 de l'ancien SHA avec une validation.
- **Prochaine action :** récupérer les workflows sur `b98c3ff0c6d0c95211c6af44ebf904d6d7ce3bea`; vérifier le nouveau test, la suite complète et les régressions. Si aucun workflow n'est déclenché, documenter précisément le défaut de déclenchement et ne pas annoncer de succès.
- **Progression :** delta +0 ; Bloc 1 uniquement, Bloc 2 non commencé. Aucune dépense ni modification de facturation.


### Validation finale V482 — 31 décembre 2026 00:28

- **État de branche vérifié :** seule branche retournée pour la recherche `bloc1-v136` : `develop/bloc1-v136`. Le journal horaire, le référentiel de périmètre et le rapport V482 ont été relus avant la reprise. La correction de fixture `b98c3ff0c6d0c95211c6af44ebf904d6d7ce3bea` est le SHA de la tête de branche confirmé par les checkouts Actions.
- **Suite complète — run 52852502984, job 163613399768 : SUCCESS.** Checkout explicite du SHA `b98c3ff0c6d0c95211c6af44ebf904d6d7ce3bea`. Résultat : **628 tests PASS, 0 FAIL, 0 skipped**. Le nouveau test de rejet des durées non finies et le test de durée finie 1,2 mois sont tous deux présents et exécutés.
- **Régressions affectations/repos — run 52852503056, job 163613399975 : SUCCESS.** Même SHA exact. Résultat : **402 tests PASS, 0 FAIL, 0 skipped**.
- **Correction confirmée :** le tarif écureuil de 0,5 nourriture/mois appliqué à 1,2 mois arrondis à 2 mois donne bien 1 unité. Stock 10 -> 9 ; cumul de provisions = 1. L'échec précédent était une attente de test erronée, corrigée sans changement du moteur.
- **V482 est désormais VALIDÉE** pour ces deux workflows et leurs journaux. Les deux anciens échecs (627/1 et 401/1) sont conservés comme historique, et non présentés comme résultat final.
- **Fichiers de code V482 :** `engine.js` (garde-fou durée non finie, commit moteur `aa194d4bcae860cdc6dbb994a3a5dffcd5125dcd`) et `monthly_building_economy_contract.test.js` (contrats de durée, correction de fixture commit `b98c3ff0c6d0c95211c6af44ebf904d6d7ce3bea`).
- **Prochaine priorité inchangée du référentiel :** vérifier l'imputation effective des coûts d'animaux d'expédition et des charges d'exploitation des bâtiments dans le cycle mensuel ; poursuivre les contrats ciblés sans toucher aux coefficients gelés.
- **Progression officielle :** delta **+0** ; V482 est une validation technique et ne clôture pas à elle seule une tâche métier du classeur. Bloc 1 uniquement ; Bloc 2 non commencé.
- **Coût :** aucune dépense, activation de facturation ou modification des paramètres de paiement.


## V483 — normaliser les décomptes fractionnaires de bâtiments sauvegardés · 31 décembre 2026 01:26

- **État initial vérifié :** dépôt `arnorafter/jeu-schtroumpfs`, branche publiée `develop/bloc1-v136` (seule branche correspondante retournée par GitHub). Dernière validation V482 relue : suite complète 628/628 et régressions 402/402 SUCCESS sur le SHA `b98c3ff0c6d0c95211c6af44ebf904d6d7ce3bea`. Référentiel Bloc 1 et journal horaire relus ; `SUIVI/CONTINUITE.md` et `SUIVI/REFERENTIEL_BLOC1.md` ne figurent pas aux chemins historiques.
- **Anomalie ciblée :** le moteur acceptait les quantités fractionnaires de bâtiments dans les sauvegardes. Une valeur telle que `warehouse: 1.9` facturait 1,9 entrepôt et donnait 1,9 niveau de capacité ; `garden: 0.8` octroyait un bonus partiel. Or les constructions du village sont des unités entières. Cela rendait l'état économique dépendant de fractions non constructibles.
- **Test de contrat ajouté avant correction :** `monthly_building_economy_contract.test.js`, commit `903e433372a87813f00900eccfbdf576223202bf`. Il vérifie que maisons 1,8, jardin 0,8, entrepôt 1,9 et atelier 0,4 sont traités comme 1, 0, 1 et 0 : entretien bois 0,20, fibres 0,02 ; bonus jardin nul ; plafonds correspondant à un entrepôt ; aucune condition créée pour les bâtiments fractionnaires seuls.
- **Correction moteur :** commit `f64701e125471282283ecd5f19f4bf83edbe7824`. `maintenance()` et le normaliseur commun des effets mensuels utilisent désormais `floor` après validation finie et borne basse zéro. L'initialisation des conditions ne crée plus de condition pour une fraction inférieure à une unité. Les quantités entières valides et tous les coefficients d'entretien/production/capacité restent inchangés.
- **CI :** les workflows ont démarré automatiquement sur le commit de test `903e433372a87813f00900eccfbdf576223202bf` (suite complète #52870350162 et régressions #52870350163) et sur le commit corrigé exact `f64701e125471282283ecd5f19f4bf83edbe7824` (suite complète #52870365250, provisions animales #52870365334, régressions #52870365361, identité animale #52870365323, identité mensuelle #52870365366, recherche active #52870365302). Au dernier contrôle, les huit jobs étaient encore `in_progress`. Aucun résultat vert n'est revendiqué à cette étape.
- **Fichiers modifiés :** `monthly_building_economy_contract.test.js`, `engine.js`, présent journal et rapport V483.
- **Progression officielle :** delta **+0** ; correctif d'intégrité des sauvegardes, sans clôture d'une tâche métier complète. Bloc 1 seulement ; Bloc 2 non commencé.
- **Prochain travail :** récupérer les statuts et journaux des workflows du SHA exact `f64701e125471282283ecd5f19f4bf83edbe7824`, vérifier les nouveaux tests et les six suites de régression, corriger toute anomalie puis relancer.
- **Coût :** aucune dépense, activation de facturation ou modification des paramètres de paiement.


### Complément V483 — correction de l'assertion de condition et CI finale · 31 décembre 2026 01:29

- Le premier test rouge sur le commit `903e433372a87813f00900eccfbdf576223202bf` a confirmé le défaut de plancher sur les comptes (402 pass, 1 fail), mais l'assertion de condition était trop stricte : l'entrepôt 1,9 doit être ramené à 1 et reçoit donc bien une condition à 100. Le journal du job `163674010777` confirme que c'était l'unique échec.
- La correction moteur `f64701e125471282283ecd5f19f4bf83edbe7824` a été exécutée dans six workflows : provisions animales, recherche active, identité animale et identité mensuelle SUCCESS ; suite complète et régressions ont échoué uniquement sur l'assertion trop stricte de condition (628 pass/1 fail pour la suite, 402 pass/1 fail pour les régressions). Le journal de la suite confirme que le test concerné est le seul échec.
- Assertion corrigée : le seul bâtiment complet après plancher (entrepôt) doit recevoir `{warehouse:100}`. Commit test final `0ca23ec7aab2cccf241bff23be0c8775afa1db76`.
- **CI finale sur le SHA exact `0ca23ec7aab2cccf241bff23be0c8775afa1db76` :** suite complète #52870457430 et régressions #52870457418 déclenchées automatiquement ; au dernier contrôle, les deux jobs sont encore `in_progress`. Pas de conclusion SUCCESS avant lecture de leurs journaux.
- Delta officiel toujours **+0** ; Bloc 1 uniquement, Bloc 2 non commencé.


### Résultats finaux V483 et travail V484 — 31 décembre 2026 02:22

- **V483 validée :** le SHA exact `0ca23ec7aab2cccf241bff23be0c8775afa1db76` a été check-out dans les deux jobs. Suite complète #52870457430 : **629 PASS, 0 FAIL, 0 skipped**. Régressions affectations/repos #52870457418 : **403 PASS, 0 FAIL, 0 skipped**. Les deux tests de bâtiments fractionnaires et de plafonds invalides sont PASS. Les workflows complémentaires du commit moteur V483 sont également SUCCESS.
- **Nouvelle tâche V484 :** supprimer le risque de divergence entre les règles d'arrondi des quantités de bâtiments. Le normaliseur fini/non négatif/entier inférieur était dupliqué dans `maintenance()` et `monthly()`, tandis que l'initialisation des conditions avait une variante équivalente. Un helper partagé `buildingCount()` est désormais utilisé dans ces trois chemins.
- **Contrats ajoutés :** couverture des six catégories de bâtiments (jardin, cuisine, entrepôt, atelier, infirmerie, guet) et des trois factions ; valeurs fractionnaires ramenées au plancher ; valeurs non finies/négatives neutralisées ; chaînes numériques conservées comme valeurs de sauvegarde lisibles.
- **Calculs attendus vérifiés dans les tests :** maisons 1,9 + bâtiments 1,9 etc. donnent entretien bois 0,68 et fibres 0,05 pour les trois factions. Cas chaînes numériques (maisons 2,9, jardin 3,8, cuisine 1, entrepôt 0,9, atelier 2,2, infirmerie 1,7, guet 0) : bois 0,88 et fibres 0,09.
- **Commits V484 :** test initial `ccf6829f6395e68c0e2c7bee77cec116a9c45852`, refactor moteur `29396db50c02128e31a1d6dfa9fe4e4ac09a69d0`, contrat supplémentaire `27991eac0ee40b2734328fcd637d44b7b41759f8`, correction d'attente arithmétique `d510a92a39d2ad61229b62cb75a759ab4c97bbeb`.
- **CI V484 :** sur le SHA exact `d510a92a39d2ad61229b62cb75a759ab4c97bbeb`, suite complète #52878209688 et régressions #52878209683 ont été déclenchées. Au contrôle 02:22, régressions `in_progress`, suite `queued`. Les journaux n'étaient pas encore disponibles (GitHub renvoie BlobNotFound tant que le job n'a pas produit de logs). **V484 non validée à cette heure** ; récupérer les statuts finaux et journaux avant de conclure.
- **Progression officielle :** +0. V483 est validée techniquement ; V484 est un refactor de cohérence et n'achève pas une tâche métier du classeur. Bloc 1 uniquement, Bloc 2 non commencé.
- **Fichiers V484 :** `engine.js`, `monthly_building_economy_contract.test.js`, présent journal, nouveau rapport V484.
- **Prochain travail :** valider V484 sur le SHA exact, puis reprendre la priorité métier du référentiel : traçabilité des charges d'exploitation de bâtiments dans le cycle mensuel et absence de double débit, sans changer les coefficients.
- **Coût :** aucune dépense, facturation ou modification des paramètres de paiement.


### Analyse CI V484 et correction de précision — 31 décembre 2026 02:24

- La suite complète #553 / run `52878209688` est toujours `in_progress` au contrôle.
- Régressions affectations/repos #706 / run `52878209683` a terminé **FAIL** sur le SHA exact `d510a92a39d2ad61229b62cb75a759ab4c97bbeb`. Le journal montre un seul échec : l'assertion attendait exactement `0.88`, tandis que l'addition flottante JavaScript produit `0.8799999999999999`. Les fibres sont exactement `0.09`. Le test fonctionnel multi-faction est PASS ; aucune erreur moteur n'est signalée.
- Correction du test : comparaison avec tolérance `1e-12` pour bois et fibres. Commit `cd1afa62790322951cbba0fa5d1b9a48934262d3`.
- Au contrôle suivant, aucun workflow n'était encore retourné pour le nouveau SHA `cd1afa62790322951cbba0fa5d1b9a48934262d3` par l'API Actions (`push`). La suite du SHA précédent demeure en cours ; son résultat final et le nouveau test restent à récupérer. **V484 reste non validée.**
- Aucun résultat de test local n'est revendiqué. La correction est une tolérance d'assertion, pas une modification de calcul économique.
- Progression +0 ; Bloc 1 uniquement, Bloc 2 non commencé. Aucune dépense ni modification de facturation.
- Prochaine action : vérifier le run complet sur `d510a92a...`, retrouver/déclencher le workflow existant sur `cd1afa627...` si le déclenchement automatique n'apparaît pas, lire les journaux et relancer jusqu'à vert.


### Relance CI V484 après correction de précision — 31 décembre 2026 02:25

- Suite complète du SHA précédent `d510a92a39d2ad61229b62cb75a759ab4c97bbeb` : run #554 / `52878209688` terminé **FAIL**, 630 PASS / 1 FAIL / 0 skipped. L'unique échec est la même assertion de flottants bois `0.8799999999999999` vs `0.88`. Les autres tests passent.
- Sur le SHA corrigé `cd1afa62790322951cbba0fa5d1b9a48934262d3`, deux nouveaux workflows sont maintenant visibles : suite complète #554 / `52878278826` **queued**, régressions #707 / `52878278950` **in_progress**.
- Pas de conclusion finale V484 à ce stade. Récupérer les deux statuts et journaux sur ce SHA exact.


### V484 validée et V485 — traçabilité du solde mensuel — 31 décembre 2026 03:23

- **État réel :** branche `develop/bloc1-v136` confirmée. Référentiel `SUIVI/REFERENTIEL_PERIMETRE_BLOC1.md`, rapport V484 et journal horaire relus. `SUIVI/CONTINUITE.md` et `SUIVI/REFERENTIEL_BLOC1.md` absents (404).
- **V484 désormais validée :** sur SHA exact `cd1afa62790322951cbba0fa5d1b9a48934262d3`, suite complète #554 / run `52878278826` SUCCESS **631/631 PASS, 0 FAIL, 0 skipped** ; régressions #707 / run `52878278950` SUCCESS **405/405 PASS, 0 FAIL, 0 skipped**. Les logs des deux jobs confirment le fetch et checkout du SHA exact. Le test chaînes numériques est PASS.
- **Tâche V485 réalisée :** rendre explicites les mouvements nets mensuels du bois et des fibres dans le résultat de `monthly()`. Le moteur calcule `woodNet = woodProd - upkeep.wood` et `fibreNet = fibreProd - upkeep.fibres`, applique chacun une seule fois au stock, puis expose ces deux valeurs dans le résultat retourné. Cela permet d'auditer la production brute, la charge et le mouvement net sans recalculer ni débiter une seconde fois.
- **Test V485 ajouté :** pour chacune des trois factions, un village avec une maison, aucune production et des stocks suffisants doit exposer entretien bois 0,12/fibres 0,02, mouvement net -0,12/-0,02 et stocks finaux 9,88/9,98 depuis 10. Les comparaisons utilisent une tolérance de 1e-12 pour l'arithmétique flottante.
- **Commits V485 :** moteur `24d62fcdbc5f8b0df54cc09123b6fa6fd66c10a8`; test `c0085d04ec75e28ba731db585e5f6b147f4689ad`.
- **CI V485 :** au contrôle immédiat et à une seconde interrogation, aucun run Actions n'est encore retourné pour le SHA test `c0085d04ec75e28ba731db585e5f6b147f4689ad` (événement push). Aucun résultat vert n'est revendiqué pour V485. Le résultat V484 ne vaut que pour son propre SHA antérieur.
- **Progression :** +0, aucun pourcentage modifié. V484 est une correction/refactor technique validée ; V485 est une amélioration de traçabilité et reste en attente CI. Bloc 1 uniquement ; Bloc 2 non commencé.
- **Fichiers modifiés :** `engine.js`, `monthly_building_economy_contract.test.js`, présent journal et rapport V485.
- **Prochaine action :** récupérer/déclencher le workflow existant sur le SHA V485 exact, lire les logs de suite complète et de régressions, corriger tout échec puis relancer. Après validation, poursuivre l'audit des charges d'exploitation mensuelles et des provisions animales dans le cycle économique sans double débit.
- **Coût :** aucune dépense, facturation ou modification des paramètres de paiement.


### V485 validée et V486 — intégrité du registre de provisions animales — 31 décembre 2026 04:26

- **État réel :** branche publiée `develop/bloc1-v136` confirmée. Référentiel Bloc 1, rapport V485 et journal horaire relus. `SUIVI/CONTINUITE.md` et `SUIVI/REFERENTIEL_BLOC1.md` sont absents (404).
- **V485 validée sur SHA exact** `c0085d04ec75e28ba731db585e5f6b147f4689ad` : suite complète run `52885902473` SUCCESS **632/632 PASS**, 0 FAIL, 0 skipped ; régressions run `52885902446` SUCCESS **406/406 PASS**, 0 FAIL, 0 skipped. Les logs des deux jobs confirment fetch/checkout du SHA exact et PASS du nouveau test de registre mensuel sans double débit.
- **Nouvelle anomalie V486 :** `chargeExpeditionAnimalExtension()` traitait un registre existant de provisions avec `Number(value)||0`. Cela neutralise `NaN` en zéro, mais conserve `Infinity` (truthy) et les valeurs négatives ; l'extension pouvait donc débiter la nourriture du village tout en propageant un total de mission non fini ou incohérent.
- **Correction moteur publiée :** commit `1bdd5112b811a1758d1d5e88e9d8881e38f91808`. Les deux champs de registre existants sont validés comme finis et non négatifs avant tout débit. Un champ absent dans une ancienne sauvegarde reste interprété comme zéro. En cas de registre corrompu, retour `invalid_provision_ledger`, sans modifier le stock alimentaire ni les champs de mission.
- **Tests ajoutés :** commit `041975839e290ca5b29bda7fbbdca02305873be6`. Couverture de `Infinity`, `NaN`, valeurs négatives sur les deux compteurs, absence de débit et conservation des valeurs corrompues pour diagnostic ; un test confirme la compatibilité des anciennes missions sans compteurs, avec coût normal de 0,5.
- **CI V486 :** immédiatement après le commit de test, l'API Actions pour `push` n'a pas encore retourné de workflow (liste vide). Aucun résultat V486 n'est revendiqué à ce stade. Le clone local n'est pas utilisé comme preuve ; attendre les workflows GitHub Actions et lire les logs sur le SHA exact.
- **Progression officielle :** +0. V485 est une amélioration technique de traçabilité validée ; V486 est une correction d'intégrité en attente CI. Aucun pourcentage modifié. Bloc 1 uniquement, Bloc 2 non commencé.
- **Fichiers modifiés :** `engine.js`, `monthly_building_economy_contract.test.js`, présent journal et rapport V486.
- **Prochaine action :** récupérer les workflows complets et régressions du SHA V486 exact, vérifier les tests 11/11 ciblés et les suites complètes, corriger tout échec puis relancer. Ensuite poursuivre le rapprochement des coûts des animaux engagés et des animaux restant au village pour prévenir toute double imputation mensuelle.
- **Coût :** aucune dépense, facturation ou modification des paramètres de paiement.


### V486 validée et V487 — exclusion des animaux en expédition des soins du village — 31 décembre 2026 05:30

- **État réel :** branche publiée `develop/bloc1-v136` confirmée. Référentiel de périmètre, rapport V486 et présent journal relus. `SUIVI/CONTINUITE.md` et `SUIVI/REFERENTIEL_BLOC1.md` restent absents à leurs chemins historiques.
- **V486 validée sur SHA exact** `041975839e290ca5b29bda7fbbdca02305873be6` : suite complète run `52893721064` SUCCESS **634/634 PASS, 0 FAIL, 0 skipped** ; régressions run `52893721068` SUCCESS **408/408 PASS, 0 FAIL, 0 skipped**. Les deux journaux confirment fetch et checkout du SHA exact. Les tests de registre corrompu (test 300) et de compatibilité des missions anciennes (test 301) sont PASS.
- **Tâche V487 :** audit du cycle de soins des animaux au village. Le code existant de `careAnimals()` ignore déjà les animaux portant un `missionId`, ce qui évite de leur facturer une ration de village pendant leur expédition. Une fois la réservation retirée, ils réintègrent les soins ordinaires. Aucun changement moteur n'était nécessaire ; ajout de deux tests de contrat pour verrouiller cette règle économique.
- **Tests V487 ajoutés** dans `monthly_building_economy_contract.test.js` : (1) un animal en expédition est ignoré tandis qu'un animal au village reçoit sa ration et ses soins ; (2) un compagnon revenu sans `missionId` reprend les soins au cycle suivant. Le test vérifie nourriture, santé, confiance et fatigue.
- **Commit V487 tests :** `22cc97aad5255aad66f1de0362a43026e689d7f0`.
- **CI V487 :** à la première interrogation de l'API Actions immédiatement après le commit, aucun workflow push n'était encore retourné. Les nouveaux tests ne sont pas déclarés exécutés ; récupérer les workflows sur le SHA exact, lire les logs, corriger tout échec puis relancer.
- **Progression officielle :** delta +0. V486 est une correction de robustesse validée ; V487 verrouille une règle existante par tests et reste en attente CI. Aucun pourcentage modifié. Bloc 1 uniquement ; Bloc 2 non commencé.
- **Fichiers modifiés dans ce cycle :** `monthly_building_economy_contract.test.js`, présent journal et rapport V486. `engine.js` n'a pas été modifié dans V487 : le contrôle existant était déjà correct.
- **Prochaine action :** valider V487 sur GitHub Actions, puis examiner l'intégration des soins animaux dans le cycle mensuel global et la cohérence de la transition retour d'expédition vers village, sans doubler les rations.
- **Coût :** aucune dépense, facturation ou modification des paramètres de paiement.


### V487 validée et V488 — rationnement animal en cas de stock alimentaire insuffisant — 31 décembre 2026 06:30

- **État réel du dépôt :** branche publiée `develop/bloc1-v136` confirmée par recherche de branches. Référentiel `SUIVI/REFERENTIEL_PERIMETRE_BLOC1.md`, présent journal, rapport V486, `engine.js` et `monthly_building_economy_contract.test.js` relus. `SUIVI/CONTINUITE.md`, `SUIVI/REFERENTIEL_BLOC1.md` et le rapport V487 étaient absents à leurs chemins historiques.
- **V487 validée sur SHA exact** `22cc97aad5255aad66f1de0362a43026e689d7f0` : suite complète run `52901748466` SUCCESS **636/636 PASS, 0 FAIL, 0 skipped** ; régressions run `52901748508` SUCCESS **410/410 PASS, 0 FAIL, 0 skipped**. Les deux journaux confirment fetch/checkout du SHA exact et les tests 302 et 303 PASS : exclusion des animaux réservés à une expédition des soins du village, puis reprise des soins après libération.
- **Tâche V488 :** test contractuel supplémentaire du rationnement de `careAnimals()` lorsque la nourriture couvre un seul compagnon sur deux. Avec 0,75 unité et deux écureuils à 0,5 chacun, le premier reçoit sa ration, le second subit la conséquence de pénurie, le coût reste 0,5 et le stock final 0,25. Le test vérifie les changements de santé, confiance, fatigue et disponibilité.
- **Commit V488 tests :** `d252c93cd3ea8fb1f1de5d3873ba5cd070cbbce6`.
- **CI V488 :** deux interrogations de l'API Actions pour événement push ont retourné une liste vide. Le test est publié mais pas encore déclaré exécuté. Aucun run manuel/dispatch n'est disponible via les actions GitHub connectées. Attendre les workflows automatiques, puis vérifier SHA exact et logs avant validation.
- **Analyse de périmètre :** `monthly()` n'appelle pas directement `careAnimals()` dans `engine.js`; la fonction est une étape distincte. Ne pas l'intégrer au cycle mensuel sans vérifier l'orchestration applicative et les décisions de conception, afin d'éviter une double alimentation. V488 se limite au contrat de rationnement.
- **Progression officielle :** delta **+0**. V487 verrouille une règle existante par tests et est validée ; V488 est en attente CI. Aucun pourcentage modifié. Bloc 1 uniquement ; Bloc 2 non commencé.
- **Fichiers modifiés :** `monthly_building_economy_contract.test.js`, présent journal et nouveau rapport V488. Aucun changement de `engine.js`.
- **Prochaine action :** récupérer les workflows complets et régressions du SHA V488 exact ; corriger toute assertion erronée ou régression et relancer. Ensuite cartographier l'orchestration applicative des soins animaux distincts de `monthly()` avant toute proposition d'intégration.
- **Coût :** aucune dépense, facturation ou modification des paramètres de paiement.


### V489 — correction du contrat de rationnement animal — 31 décembre 2026 07:22

- **État réel :** branche `develop/bloc1-v136`. HEAD avant correction documentaire : `3652eb4d807049ca2f0c3066ec1638dd5a4dd4b8` (le correctif de test est son parent immédiat). Référentiel Bloc 1, journal, moteur et workflows relus.
- **Résultat V488 :** sur SHA `d252c93cd3ea8fb1f1de5d3873ba5cd070cbbce6`, suite complète run 560 FAILURE et régressions run 713 FAILURE. Les deux ont bien checkout le SHA exact ; Node.js 22 s'est installé. L'étape de tests a échoué.
- **Cause :** le test attendait `available: 1`, alors que l'écureuil sous-alimenté conserve une santé de 77, confiance 34 et fatigue 25. Ces valeurs dépassent les seuils de disponibilité 35/25/85 ; le résultat correct est donc `available: 2`. La disponibilité ne signifie pas « nourri pendant ce cycle ».
- **Correction :** assertion de `monthly_building_economy_contract.test.js` mise à jour vers `available: 2`, avec commentaire explicitant la règle. Aucun changement moteur ou économique.
- **Rapport :** `SUIVI/LIVRAISON_BLOC1_V489_2026-12-31.md`.
- **CI V489 :** workflows push relancés automatiquement par le commit de test. Statuts finaux à vérifier sur le SHA exact avant validation.
- **Progression :** delta +0 ; aucun pourcentage modifié. Bloc 1 uniquement, Bloc 2 non commencé.
- **Prochaine action :** contrôler suite complète et régressions V489, puis poursuivre l'analyse de l'orchestration de soins animaux sans double débit.
- **Coût :** aucune dépense, facturation ou modification des paramètres de paiement.


### V490 — protection du cycle de soins contre un registre animal malformé · 31 décembre 2026 08:04

- **État réel du dépôt :** branche publiée `develop/bloc1-v136` confirmée. Arbre Git courant avant modification : `0082b9c311202502aa8c512bc18691b942ed3540`. Référentiel de périmètre, journal horaire, rapport V489, `engine.js`, `index.html`, `monthly_animal_care_wiring.test.js`, `animal_mission_lifecycle.test.js` et tests de soins animaux relus.
- **V489 validée :** sur le SHA exact `ca2f6240fc840237ca79153feddc37b928103644`, suite complète run `52915392789` SUCCESS **637/637 PASS, 0 FAIL** ; régressions run `52915392875` SUCCESS **411/411 PASS, 0 FAIL**. Les logs des deux jobs confirment fetch/checkout du SHA exact.
- **Audit d'orchestration :** `index.html::nextMonth()` appelle les soins du joueur une fois après `monthlyEconomy()` et avant `advanceMissions()`. La boucle `state.ai.forEach` applique le même ordre à chaque faction IA. Les compagnons en mission sont ignorés par `careAnimals()`; une mission qui revient après le passage des soins libère son compagnon, qui reprend les soins au cycle suivant. Le test existant `monthly_animal_care_wiring.test.js` vérifie les appels uniques et leur ordre. Aucun changement de cette orchestration n'a été nécessaire.
- **Anomalie V490 :** `careAnimals()` utilisait `actor.animals||[]`. Une valeur persistée non nulle mais non-array (objet, chaîne, nombre) passait le fallback puis provoquait une exception sur `.forEach()`, pouvant interrompre le cycle de soins. Un registre absent était déjà toléré.
- **Correction moteur :** commit `4b1dcb1909d879f404377f68dc17d0b56c8d0a61`. La fonction traite maintenant un registre qui n'est pas un tableau comme une liste vide, sans réécrire la valeur persistée. Le solde de nourriture est conservé et aucun débit n'est effectué.
- **Tests ajoutés :** commit `c8a740c3e4c9b4c64d1e586ca1661395631b58ae`, dans `animal_care_invalid_food_balance.test.js`. Trois formes malformées (objet, chaîne, nombre) sont testées, ainsi que l'absence de registre. Les assertions vérifient absence d'exception, zéro coût, conservation du stock et conservation du champ malformé d'origine.
- **CI :** l'API Actions push ne retourne encore aucun run pour le SHA de tests `c8a740c3e4c9b4c64d1e586ca1661395631b58ae` après deux interrogations. Les tests V490 ne sont donc pas déclarés exécutés ni validés. Attendre les workflows automatiques, puis vérifier SHA exact, statuts et logs. Aucun dispatch manuel n'est disponible via les actions GitHub connectées.
- **Fichiers modifiés :** `engine.js`, `animal_care_invalid_food_balance.test.js`, présent journal et rapport V490. Aucun changement des tarifs, seuils, soins normaux ou règles d'expédition.
- **Progression officielle :** delta **+0** ; V490 est une correction de robustesse en attente de CI, aucune tâche métier du classeur n'est clôturée. Bloc 1 uniquement ; Bloc 2 non commencé.
- **Prochaine action :** récupérer et valider les workflows V490. Puis poursuivre les tests d'intégration de cycle mensuel (soins village, provisions d'expédition, libération au retour) sans ajouter une deuxième passe de soins.
- **Coût :** aucune dépense, facturation ou modification des paramètres de paiement.


- **Mise à jour CI V490 :** le workflow automatique `Bloc 1 — full repository test suite` est maintenant apparu : run `52920335224`, job `163838626607`, statut `in_progress`. Le job a terminé checkout du commit et installation de Node.js 22 ; l'étape `Run every repository test file` est en cours. Aucun résultat de test final n'est encore disponible. La recherche par SHA `c8a740c3e4c9b4c64d1e586ca1661395631b58ae` ne retourne toujours qu'un seul workflow ; aucune régression ne doit être annoncée comme passée tant que son workflow n'est pas apparu et terminé.


## V490 — validation finale du registre animal malformé · 31 décembre 2026, 08:21

- **État vérifié :** branche publiée `develop/bloc1-v136`. Le dernier commit documentaire connu au début du contrôle était `751da85895774f220a04fb6c8fe3391467d85e6a`; le commit de code moteur V490 est `4b1dcb1909d879f404377f68dc17d0b56c8d0a61`, suivi du test `c8a740c3e4c9b4c64d1e586ca1661395631b58ae`.
- **Validation complète :** workflow #52920335224, job #163838626607, SUCCESS sur le SHA exact du test `c8a740c3e4c9b4c64d1e586ca1661395631b58ae`. Journaux consultés : **639 tests, 639 passés, 0 échec, 0 annulé, 0 ignoré**. Le checkout exact, Node.js 22, les tests ciblés de sauvetage IA et l'exécution de tous les tests sont terminés avec succès.
- **Régressions ciblées du moteur :** sur le SHA moteur `4b1dcb1909d879f404377f68dc17d0b56c8d0a61`, workflows #52920330720 (affectations/repos), #52920330728 (identité mensuelle), #52920330784 (provisions animaux), #52920330863 (identité animale) et #52920330715 (recherche active) : tous SUCCESS ; jobs terminés avec succès.
- **Conclusion V490 :** correction et tests validés. Un registre animal absent ou malformé ne déclenche plus d'exception ni de débit de nourriture ; les données persistées invalides ne sont pas réécrites silencieusement. Aucune règle économique ni valeur de coût modifiée.
- **Avancement officiel :** delta +0 ; aucun pourcentage modifié, car cette robustesse technique ne clôt pas une tâche métier du référentiel. Bloc 1 uniquement ; Bloc 2 non commencé.
- **Prochain travail :** poursuivre l'intégration vérifiée des soins animaux avec le cycle mensuel et les transitions de retour d'expédition, en isolant toute anomalie métier reproductible avant modification.
- **Coût :** aucune dépense, facturation ou modification des paramètres de paiement.


## V491 — garde des registres animaux malformés dans les transitions d'expédition · 31 décembre 2026

- **État du dépôt :** branche publiée `develop/bloc1-v136`, HEAD code/tests `507dc7623bf29970dd33991da72944de0fe95c0d`. Journal et référentiel Bloc 1 relus ; rapport V490 relu. Le fichier `SUIVI/CONTINUITE.md` n'existe toujours pas à ce chemin.
- **Point de départ validé :** V490 confirmée par le workflow complet #52920335224, SUCCESS, 639/639 tests passés sur le SHA exact `c8a740c3e4c9b4c64d1e586ca1661395631b58ae`.
- **Anomalie V491 :** la correction V490 protégeait `careAnimals()`, mais les chemins de retour d'expédition continuaient d'appeler `.filter()` directement sur `actor.animals||[]` / `state.animals||[]`. Un registre malformé mais truthy (objet, chaîne, nombre) pouvait donc encore faire planter le cycle mensuel lorsqu'une mission portait un compagnon. Les opérations de sélection, réservation et libération IA présentaient aussi des accès analogues.
- **Corrections moteur :** commit `d233b2a7811c39831dfcbb85fa996bfcde5df8e5`. Les fonctions de réservation, libération, sélection IA, réserve alimentaire et validation de retour traitent désormais un registre non-array comme vide, sans réécrire la donnée persistée.
- **Correction interface joueur :** commit `678f9f5e3c9506e3599d3f75f5de373e540c14b5`. La validation du compagnon dans `advanceMissions()` vérifie le type du registre avant `.filter()`. En cas de registre corrompu, la mission est annulée sans transfert de récompense ; le nettoyage de réservation ne modifie pas le registre source.
- **Tests ajoutés :** commit `507dc7623bf29970dd33991da72944de0fe95c0d`, nouveau fichier `animal_malformed_registry_mission_guard.test.js`. Trois tests couvrent les trois formes malformées, les helpers, l'annulation sûre d'une mission IA sans récompense, et la garde statique du chemin joueur.
- **CI :** suite complète V491 run #52924879440 en file d'attente sur le SHA exact `507dc7623bf29970dd33991da72944de0fe95c0d`. Régressions déclenchées sur les commits moteur et interface : workflows #52924860037 (provisions animaux), #52924860109 (identité mensuelle), #52924859994 (recherche active), #52924860004 (affectations/repos), #52924860055 (identité animale), puis #52924868266, #52924868295, #52924868250 et #52924868232. À cette mise à jour, les runs concernés sont encore queued/in_progress sauf #52924859994 SUCCESS. Ne pas déclarer V491 validée avant les statuts finaux et lecture des journaux.
- **Fichiers modifiés :** `engine.js`, `index.html`, nouveau `animal_malformed_registry_mission_guard.test.js`, présent journal et rapport V491.
- **Progression officielle :** delta **+0** ; aucun pourcentage modifié. Bloc 1 uniquement ; Bloc 2 non commencé.
- **Prochaine action :** contrôler les jobs et logs de la suite complète et des régressions sur les SHA exacts, corriger tout échec puis relancer.
- **Coût :** aucune dépense, facturation ou modification des paramètres de paiement.


### V491 — correction du test de contrat et relance CI · 31 décembre 2026

- **Premier résultat suite complète :** run #52924879440 sur SHA `507dc7623bf29970dd33991da72944de0fe95c0d`, FAILURE : 641/642 tests passés. Les deux tests moteur de registre malformé (helpers et annulation de mission IA) ont réussi. L'unique échec venait du test statique du handler joueur : la chaîne de recherche du séparateur de fonction contenait un échappement de saut de ligne incorrect, et non d'un défaut applicatif.
- **Correction du test :** commit `fa33a106317e19aeca31986a7985b701b1b880d6`, le test recherche désormais le vrai saut de ligne avant la fonction suivante.
- **Nouvelle validation :** suite complète run #52924953908 sur le SHA exact `fa33a106317e19aeca31986a7985b701b1b880d6`, statut `in_progress` au moment de cette entrée. Ne pas déclarer la suite validée avant lecture du log final.
- **Régressions moteur/interface :** workflows #52924860037 (provisions animaux), #52924860109 (identité mensuelle), #52924859994 (recherche active), #52924860004 (affectations/repos), #52924860055 (identité animale), #52924868266 (affectations/repos), #52924868295 (suite complète), #52924868250 (provisions animaux), #52924868232 (recherche active) ont tous des jobs SUCCESS. Le log du run complet #52924868295 sur le SHA interface `678f9f5e3c9506e3599d3f75f5de373e540c14b5` confirme 639/639 tests passés ; le test V491 ajouté ensuite n'était pas encore présent sur ce SHA.
- **Progression officielle :** delta +0 ; aucun pourcentage modifié. Bloc 1 uniquement ; Bloc 2 non commencé.
- **Prochaine action :** contrôler le run complet #52924953908 sur le SHA corrigé, consulter son log et vérifier les régressions correspondantes avant validation.


### V491 — validation finale après correction du test · 31 décembre 2026

- **Validation suite complète :** run #52924953908, SUCCESS, job #163853724409, commit exact `fa33a106317e19aeca31986a7985b701b1b880d6`, branche `develop/bloc1-v136`. Le log confirme **642 tests, 642 passés, 0 échec, 0 annulé, 0 ignoré**. Checkout exact, Node.js 22, test ciblé IA et suite complète terminés avec succès.
- **Régressions moteur :** sur SHA `d233b2a7811c39831dfcbb85fa996bfcde5df8e5`, runs #52924860037 provisions animaux **53/53 PASS**, #52924860109 identité mensuelle **85/85 PASS**, #52924859994 recherche active **26/26 PASS**, #52924860004 affectations/repos **411/411 PASS**, #52924860055 identité animale **26/26 PASS**. Tous SUCCESS, SHA exact confirmé par les métadonnées des runs.
- **Régressions interface :** sur SHA `678f9f5e3c9506e3599d3f75f5de373e540c14b5), runs #52924868266 affectations/repos **411/411 PASS**, #52924868295 suite complète **639/639 PASS**, #52924868250 provisions animaux **53/53 PASS**, #52924868232 recherche active **26/26 PASS**. Tous SUCCESS, SHA exact confirmé.
- **Correction du test :** le premier run #52924879440 a signalé un unique échec de contrat statique dû à une chaîne de recherche du séparateur de fonction mal échappée. Le test a été corrigé dans `fa33a106317e19aeca31986a7985b701b1b880d6`, puis le run complet a réussi. Aucun échec applicatif n'a été constaté dans les deux tests moteur V491.
- **Conclusion V491 :** les registres animaux absents/malformés ne font plus planter les helpers ni la validation de retour des expéditions joueur/IA ; une mission incohérente est annulée sans récompense, et la donnée source invalide n'est pas silencieusement réécrite.
- **Progression officielle :** delta **+0** ; aucun pourcentage modifié. Bloc 1 uniquement ; Bloc 2 non commencé.
- **Prochaine action :** poursuivre l'audit économique des provisions d'expédition et de leur interaction avec le coût mensuel des animaux au village, sans changer les coefficients gelés.
- **Coût :** aucune dépense, facturation ou modification des paramètres de paiement.


## V492 — développement autonome des potagers par l'IA · 31 décembre 2026

- **Changement métier livré dans le code :** les factions IA pouvaient entretenir/produire avec un potager existant, mais ne pouvaient jamais en construire ni l'améliorer. `engine.js` ajoute maintenant le potager à `AI_BUILDING_PLANS`, avec les valeurs déjà appliquées au joueur (5 bois, 2 fibres, 2 mois, 1 bâtisseur). Lorsque la réserve alimentaire passe sous le seuil déjà utilisé par `allocateAI` (`population × 1,5 + demande animale du village × 6`), `startAIConstruction` peut lancer un potager. Le calcul ignore les animaux en mission, en conflit d'identité ou ayant une identité ambiguë dupliquée, comme l'allocation IA. À l'achèvement, le niveau de potager est incrémenté au lieu d'être remplacé par 1 ; une condition de bâtiment déjà enregistrée est préservée.
- **Tests ajoutés :** `ai_garden_construction.test.js` couvre le déclenchement sur manque de réserve, le coût/délai identiques au joueur, l'avancement sur deux mois-bâtisseur, l'incrément du niveau, l'effet réel sur la récolte cultivée, l'absence de dépense lorsque la réserve est couverte, la demande animale et l'exclusion des identités animales dupliquées.
- **Commits :** moteur initial `ef491cb333ffe77587fdb680fef9d43ce3dd2bf0`; alignement exact de la demande animale `973b0fafb431f00bf1deec7fc06e4ceb34aa48fa`; tests et correction de fixture `c5719602c400ee7bd9c675413c25cbe435a00863`.
- **CI intermédiaire :** sur SHA moteur `973b0fafb431f00bf1deec7fc06e4ceb34aa48fa`, suite complète #52925836958 SUCCESS, **647/647 PASS** ; régressions #52925836966 411/411, #52925836955 26/26, #52925836968 53/53, #52925836988 26/26, #52925836961 85/85 — toutes SUCCESS. Sur SHA test `787cad5d6a0740d78fad3955a1787be0911bdbb8`, suite #52925845381 SUCCESS, **648/648 PASS**.
- **Correction du test d'intégration :** le run #52925900949 sur SHA `336b63584c26dbad5efcbd0a6568ecdb5eeaf1cf` a détecté que le test utilisait un tableau de résidents vide, qui fait emprunter à `monthly()` le chemin de calcul basé sur les résidents plutôt que le chemin de jobs synthétiques. Le test a été corrigé pour utiliser explicitement le cas historique `people:null`, sans changer le moteur, dans `c5719602c400ee7bd9c675413c25cbe435a00863`.
- **CI finale :** suite complète #52925994028 sur SHA exact `c5719602c400ee7bd9c675413c25cbe435a00863`, en cours au moment de cette entrée. Le checkout exact, Node.js 22 et les tests ciblés IA sont terminés ; l'exécution de tous les tests est encore en cours. Aucun résultat final n'est revendiqué avant lecture du journal.
- **Progression officielle :** delta +0 à ce stade ; aucun pourcentage du classeur n'est modifié. Bloc 1 uniquement ; Bloc 2 non commencé.
- **Travail non effectué :** aucun changement au système de recherche, aux coefficients économiques, aux coûts validés du joueur, ni au système d'usure/réparation.
- **Prochaine action :** obtenir le résultat final du run #52925994028 ; si PASS, ajouter le comportement aux simulations comparatives des trois factions et reprendre la prochaine fonctionnalité métier manquante du Bloc 1, plutôt que multiplier les audits périphériques.
- **Coût :** aucune dépense, facturation ou modification des paramètres de paiement.


### V492 — validation finale · 31 décembre 2026

- Suite complète #52925994028 : **SUCCESS**, job #163857122509, SHA exact `c5719602c400ee7bd9c675413c25cbe435a00863`, branche `develop/bloc1-v136`. Log récupéré : **649 tests, 649 passés, 0 échec, 0 annulé, 0 ignoré**. Checkout exact et Node.js 22 confirmés.
- Les sept tests de `ai_garden_construction.test.js` sont tous passés, y compris l'effet de production alimentaire réel après achèvement, la demande animale et le filtrage des identités dupliquées.
- V492 est donc validée par la suite complète sur le commit final.
- Le rapport de livraison V492 est publié dans `SUIVI/LIVRAISON_BLOC1_V492_2026-12-31.md`.
- **Progression officielle :** delta +0 ; aucun pourcentage du classeur n'a été modifié. La fonctionnalité IA potager est développée et vérifiée, mais le statut du classeur doit être réconcilié avec la ligne source avant tout delta officiel.
- **Suite de développement :** intégrer les potagers IA dans une campagne comparative des trois factions, puis poursuivre directement les fonctionnalités métier manquantes du Bloc 1. Ne pas revenir à une succession d'audits périphériques.


## V493 — intégration des potagers IA dans la simulation des trois factions · 31 décembre 2026

- **Travail métier/intégration :** le test de simulation `three_faction_autonomous_building_simulation.test.js` suit désormais la production cultivée issue des potagers sur les 36 mois simulés pour les factions bleue, noire et filles. Un scénario complémentaire de pénurie alimentaire réelle démarre une construction de potager dans chacune des trois factions, fait tourner l'allocation IA et la boucle mensuelle pendant huit mois, puis vérifie l'achèvement, le passage du niveau 1 au niveau 2, la production cultivée et l'intégrité de la main-d'œuvre.
- **Portée :** intégration de la fonctionnalité V492 au cycle autonome multi-factions ; aucune nouvelle règle, aucun coefficient, coût ou délai modifié. Bloc 1 uniquement ; Bloc 2 non commencé.
- **Commit de test :** `108c6314ab909f338ba1d4645ac294b173f7a5be`.
- **Validation CI sur le SHA exact `108c6314ab909f338ba1d4645ac294b173f7a5be` :** suite complète #52927220502 **SUCCESS, 650/650 PASS**, 0 échec ; 140 fichiers de test découverts, job #163861119870, checkout exact et Node.js 22. Régressions Bloc 1 #52927220539 **SUCCESS, 412/412 PASS**, 0 échec, job #163861120261, checkout exact. Les deux workflows sont terminés avec succès.
- **Progression officielle :** delta +0 ; aucun pourcentage du classeur n'est modifié sans réconciliation de la ligne métier source.
- **Travail non effectué :** aucun changement au système de recherche, aux coefficients économiques, aux coûts/délais validés du joueur, ni au système d'usure/réparation.
- **Prochaine action :** obtenir et lire le résultat CI de V493, corriger tout échec éventuel, puis sélectionner et implémenter la prochaine fonctionnalité métier restante du Bloc 1 — pas un audit périphérique.
- **Coût :** aucune dépense, facturation ou modification des paramètres de paiement.


## V494 — arbitrage mensuel entre expéditions, métiers, services et entretien · 31 décembre 2026

- **Travail concret :** ajout de `three_faction_monthly_workforce_competition.test.js`. Le scénario exécute, pour les factions bleue, noire et filles, une réservation réelle de deux éclaireurs en expédition, l'allocation IA, la boucle économique mensuelle, l'entretien, la production, la couverture des services et la progression d'un chantier de maison.
- **Résultat mesuré :** pour chacune des trois factions, les deux membres de mission sont comptés dans le plafond de 60 % ; l'IA planifie et le moteur active au maximum 10 travailleurs restants sur 20 habitants. Les stocks de bois et de fibres correspondent à la production moins l'entretien, sans double débit. Le chantier avance uniquement si deux bâtisseurs sont effectivement actifs. Métriques CI : bleus 2 mission / 10 actifs, noirs 2 / 10, filles 2 / 10.
- **Périmètre :** intégration et preuve du partage du budget de main-d'œuvre existant ; aucun coefficient, coût, seuil ou règle nominale modifié. Bloc 1 uniquement ; Bloc 2 non commencé.
- **Fichier :** `three_faction_monthly_workforce_competition.test.js`. Commit validé `bb0c69ae702fc64d72544540fe9b52e20414f3a5`.
- **Validation CI :** suite complète #52930038870 **SUCCESS, 651/651 PASS**, 0 échec ; nouveau scénario inclus et métriques de trois factions présentes dans le journal. Job #163870327897, checkout du commit exact.
- **Progression officielle :** delta +0 ; ce scénario prouve l'intégration mais ne suffit pas à lui seul à clôturer la tâche complète du classeur (simulation longue et critères métier à rapprocher). Aucun pourcentage artificiellement augmenté.
- **Travail non effectué :** aucun nouveau système de réparation/usure, ni modification des coûts d'entretien. Ces règles restent à développer selon les paramètres validés, sans inventer de valeurs.
- **Prochaine action :** poursuivre l'intégration de l'économie sur longue durée et traiter une fonctionnalité métier restante du Bloc 1, plutôt que d'ajouter des contrôles isolés.
- **Coût :** aucune dépense, facturation ou modification des paramètres de paiement.


## V495 — arrivées démographiques périodiques et attente d'un logement · 31 décembre 2026

- **Fonctionnalité livrée :** raccordement de la croissance démographique au cycle mensuel du village joueur et des villages IA. Une arrivée est désormais déclenchée à chaque jalon de 24 mois, jusqu'à 25 habitants.
- **Règle de logement :** si aucune place habitable n'est disponible au jalon, l'arrivée reste en attente. Elle est accueillie au premier mois où une place se libère. Aucun habitant n'est créé sans logement.
- **Intégration :** le moteur expose `processPopulationGrowth`, qui réutilise `addResident` et garantit une identité unique. Le traitement est commun aux trois factions. La génération aléatoire du nom n'est sollicitée qu'au jalon d'arrivée ou lorsqu'une arrivée est en attente ; les autres mois ne consomment pas le flux aléatoire pour cette fonctionnalité.
- **Tests :** nouveau fichier `monthly_population_growth.test.js`, couvrant l'absence d'arrivée avant 24 mois, l'arrivée au jalon, l'attente quand le logement est plein, l'arrivée différée, la limite de 25 habitants et les trois factions avec identifiants uniques.
- **Commits :** moteur `f21440c444f94959e4f4c1c432aa28cda6bc4847`; raccordement interface `306703cc34ac8928d3761899711fdab155e4caff`; correction du flux aléatoire hors jalon `7ec347bf9b267bd91e0d88fae5e55f8ff6b205e0`; tests `9857c826ecf42d918d518ac53bbecbfb1120ce45`; assertion corrigée `3e7dcf49d7e7e2993ec217a72b0c55aae70bb9c3`.
- **CI finale :** run #52930852200, job #163873020924, SUCCESS sur le SHA exact `3e7dcf49d7e7e2993ec217a72b0c55aae70bb9c3`. Suite complète : **657 tests, 657 PASS, 0 échec**. Les tests ciblés de sauvetage IA exécutés par le workflow sont également PASS (11/11).
- **Échec intermédiaire corrigé :** le premier run #52930762784 avait 656/657 tests PASS ; l'unique échec concernait une assertion de test qui attendait un champ absent alors que le nouvel état l'initialisait explicitement à `false`. L'assertion a été corrigée ; aucun défaut moteur n'a été signalé par ce test. Le run complet suivant est entièrement vert.
- **Règles et coûts :** aucune modification des coûts, rendements, coefficients, seuils de travail, entretien ou règles de santé. Aucun coût de ressource n'est imputé à l'arrivée, conformément à la feuille de règle qui ne définit pas de coût d'accueil.
- **Progression officielle :** delta **+0** ; le classeur de suivi n'est pas modifié et aucun pourcentage n'est revendiqué. La fonctionnalité est développée et testée, mais la tâche de croissance/recrutement ne sera déclarée terminée qu'après réconciliation de son statut source et validation de la campagne longue.
- **Périmètre :** Bloc 1 uniquement. Bloc 2 non commencé. Aucune dépense, facturation ou modification des paramètres de paiement.
- **Prochaine action :** intégrer les arrivées périodiques à une campagne longue comparative des trois factions, en vérifiant capacité, logements, stocks, fatigue et absence de population sans place.


### V495 — campagne autonome de 600 mois sur les trois factions · validation complémentaire

- Ajout d'un scénario dans `monthly_population_growth.test.js` : 600 mois exécutés pour chacune des factions bleue, noire et filles, avec allocation IA réelle et moteur économique mensuel avant le traitement de l'arrivée.
- Avec 15 habitants au départ et une capacité d'habitat de 26 places, les trois factions atteignent exactement 25 habitants après dix arrivées périodiques ; aucune ne dépasse la capacité de logement ou la limite de 25. Aucun habitant n'est laissé sans place.
- Commit du scénario : `4018b7aff788bccc979322839067060a8da4e851`.
- CI finale : run #52931005163, job #163873543246, SUCCESS sur le SHA exact ; **658/658 tests PASS**, 0 échec. Les tests ciblés du workflow sont également PASS (11/11).
- Cette simulation valide la cadence et l'intégration mensuelle sur 1 800 mois-faction cumulés. Elle utilise des logements disponibles dès le départ ; elle ne remplace donc pas encore une campagne de croissance qui doit construire les maisons au fur et à mesure et vérifier la soutenabilité complète des stocks.
- Progression officielle inchangée : delta +0 ; aucune tâche du classeur n'est déclarée terminée sur la seule base de ce test.


## Relevé horaire — 31 décembre 2026, 09h30 (Europe/Paris)

- **Branche de travail publiée :** `develop/bloc1-v136`. HEAD de code testé : `ad6ca653715376a3059fcdf373323c5d5ed58e20`; le dépôt est public et le workflow GitHub Actions existant a bien été déclenché sur ce SHA.
- **Travail concret :** ajout de `population_arrival_after_ai_house.test.js`. Le scénario vérifie une arrivée au mois 24 bloquée par le manque de logement, la construction IA d'une maison avec les coûts/durée existants, les deux mois d'affectation de bâtisseurs, puis l'accueil de l'habitant au mois suivant.
- **Validation :** run [#52931593238](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52931593238), job `full-node-test-suite`. Au dernier contrôle, le job était `in_progress` après son démarrage ; aucun résultat global PASS n'est revendiqué. La suite s'exécute sur GitHub avec Node.js 22.
- **Fichier de code ajouté :** `population_arrival_after_ai_house.test.js` (commit `ad6ca653715376a3059fcdf373323c5d5ed58e20`).
- **Documentation ajoutée :** `SUIVI/LIVRAISON_BLOC1_V496_2026-12-31.md` (commit `18b9d1914c3be64ce47a6ae0e6153784e2ac35f7`).
- **Progression officielle :** delta **+0** ; le registre de tâches n'est pas modifié et aucune tâche n'est déclarée terminée sur la seule base de ce test. Les références antérieures du classeur ne sont pas recalculées.
- **Prochaine action :** consulter les journaux finaux de #52931593238 ; corriger toute anomalie démontrée et relancer la suite. Ensuite, étendre la campagne aux logements construits au fil de la croissance et à la soutenabilité des ressources sur plusieurs décennies.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé. Aucun coût/coefficient validé modifié. Aucune dépense, facturation ou modification des paramètres de paiement.
- **Preuve :** [Livraison V496](LIVRAISON_BLOC1_V496_2026-12-31.md).

## V497 — conserver le mois réel du jalon d'arrivée démographique · 31 décembre 2026

- **État initial vérifié :** branche `develop/bloc1-v136`. La livraison V496 a été recontrôlée : run #52931593238 terminé SUCCESS sur SHA `ad6ca653715376a3059fcdf373323c5d5ed58e20`; journal complet : **659/659 PASS**, 0 échec, 0 annulé, 0 ignoré.
- **Anomalie reproduite par test :** `processPopulationGrowth(actor, 24)` transmet le mois 24 au traitement, mais `addResident` enregistrait `arrivalMonth` depuis `actor.monthIndex`. Si l'horloge du village est encore à 23 au moment de l'appel, l'habitant est créé avec le mauvais mois d'arrivée.
- **Correction :** `addResident` accepte désormais le mois d'arrivée explicite fourni par `processPopulationGrowth`; les appels historiques sans ce champ conservent le repli sur `actor.monthIndex`. Aucun rythme, coût, plafond, capacité ou coefficient n'est modifié.
- **Fichiers :** nouveau test `population_arrival_month_identity.test.js`, commit `e5fff08a9b4b736e03d14672bf077f288f6a0018`; moteur `engine.js`, commit `01e95fd796027a10bfc57566c65136a231c38b10`.
- **CI V497 :** recherche de workflow associée au SHA final effectuée ; aucun run push n'est encore retourné au moment de la publication de cette entrée. Validation finale non revendiquée ; contrôler le déclenchement et les journaux au prochain relevé.
- **Progression officielle :** delta +0 ; aucun pourcentage modifié. Bloc 1 uniquement ; Bloc 2 non commencé.
- **Prochain travail :** valider V497 par la suite complète, puis couvrir les campagnes de croissance où les logements sont construits progressivement et où la population reste en attente faute de capacité.
- **Coût :** aucune dépense, facturation ou modification des paramètres de paiement.

---


## Relevé horaire — 31 décembre 2026, 11h25 (Europe/Paris)

- **État du dépôt vérifié :** dépôt public, droits push disponibles ; branche `develop/bloc1-v136`. HEAD avant ce relevé : `cb5b74c14157d272ccc1c33257434f2373786596`, commit documentaire V497. HEAD après ajout du test : `b7e4ec8af54f968f64d396a917079564423cd567`.
- **Continuité :** aucun fichier `SUIVI/CONTINUITE.md` n'existe dans l'arbre de cette branche. Le suivi horaire est la source de continuité disponible ; historique conservé.
- **Contrôle V497 :** le premier commit de test `e5fff08a9b4b736e03d14672bf077f288f6a0018` a échoué sur la suite complète : 659/660 PASS. Le journal a révélé que ce test précédait le commit moteur. Après publication de `engine.js` dans `01e95fd796027a10bfc57566c65136a231c38b10`, le workflow #52939729515 a réussi sur ce SHA exact : **660/660 PASS**, 0 échec ; les six workflows de régression associés à ce commit sont tous SUCCESS. Le test d'identité du mois d'arrivée est inclus et PASS (test #422).
- **Travail supplémentaire de cette exécution :** extension de `population_arrival_month_identity.test.js` pour vérifier aussi `addResident` directement : un mois explicite (24) doit être conservé malgré `actor.monthIndex=31`, tandis qu'un appel historique sans mois explicite doit conserver le repli sur 31.
- **Commit du nouveau test :** `b7e4ec8af54f968f64d396a917079564423cd567`. Le commit est bien le HEAD publié. Le workflow `full-suite.yml` se déclenche sur push, mais aucun run n'est associé à ce commit lors du contrôle ; les commits créés par l'intégration GitHub ne déclenchent pas ici le workflow. L'outil GitHub disponible ne propose pas de dispatch manuel. Le clone local est impossible car la résolution réseau GitHub est indisponible dans le conteneur. **Le nouveau test ajouté dans ce commit reste donc non exécuté** ; ne pas le présenter comme validé.
- **Fichiers modifiés :** `population_arrival_month_identity.test.js` uniquement pour le code/test de cette exécution ; ce relevé documente la validation antérieure et le test ajouté.
- **Progression officielle :** delta +0 ; aucun pourcentage modifié. Bloc 1 uniquement ; Bloc 2 non commencé.
- **Prochaine action :** lancer `full-suite.yml` manuellement depuis GitHub Actions sur le HEAD `b7e4ec8af54f968f64d396a917079564423cd567`, puis lire le log complet et vérifier les 661 tests avant de clôturer V497. Ne pas augmenter le suivi avant cette preuve.
- **Coût :** aucune dépense, facturation ou modification des paramètres de paiement.


### Complément de validation — V497, test complémentaire · 31 décembre 2026, 11h27

- Le workflow complet #52947790766 a finalement été associé au commit exact `b7e4ec8af54f968f64d396a917079564423cd567`, branche `develop/bloc1-v136`.
- Job #163929601936 : **SUCCESS**. Checkout exact, Node.js 22, test ciblé 11/11 PASS, suite complète **661/661 PASS**, 0 échec, 0 annulé, 0 ignoré.
- Le nouveau test `addResident honors an explicit arrival month and preserves the legacy clock fallback` est le test #423 et PASS. Le test V497 initial est le #422 et PASS.
- Le commit `b7e4ec8af54f968f64d396a917079564423cd567` est donc validé par la suite complète. Le HEAD de branche comprend ensuite ce relevé documentaire ; aucun changement de code supplémentaire n'a été apporté après le SHA testé.
- Progression officielle inchangée : delta +0 ; aucun pourcentage modifié. Bloc 1 uniquement ; Bloc 2 non commencé.
- Prochaine priorité : reprendre la campagne économique de longue durée avec construction progressive des logements, croissance démographique en attente et soutenabilité des ressources ; vérifier les règles source avant de modifier des coefficients.


## V498 — campagne longue de logements et croissance démographique · 31 décembre 2026

- **État initial :** dépôt réel public, accès push confirmé ; branche `develop/bloc1-v136`. Référentiel Bloc 1 et suivi horaire relus. `SUIVI/CONTINUITE.md` absent (404) ; aucune continuité fictive créée.
- **Travail concret :** ajout de `three_faction_long_term_housing_growth.test.js`. Le scénario exécute 600 mois pour chacune des factions bleue, noire et filles. Il couple le moteur économique mensuel, l'allocation réelle des deux bâtisseurs, la progression des maisons IA et les arrivées démographiques périodiques. Il vérifie chaque mois la capacité d'habitat, la cohérence population/résidents, les stocks non négatifs et l'intégrité de la main-d'œuvre. Critères finaux : 25 habitants, au moins cinq maisons construites, aucune arrivée en attente.
- **Commit de test :** `00a1dfb88b6739969c25907797081fe6bc8bca09` ; blob du test `1428bc19acb668867e9a8b8a3ecea1eea65df236`.
- **Tests :** Node.js local v22.16.0 est présent, mais le clone GitHub local a échoué à cause de la résolution DNS indisponible. Le workflow GitHub Actions existant a été utilisé. Run #52950955010 / job #163940210141 : checkout du commit exact, Node.js 22 et test ciblé IA réussis ; la suite complète est encore en cours au moment de ce relevé. Aucun résultat global PASS n'est revendiqué.
- **Règles :** aucun coût, rendement, coefficient, délai ou seuil validé modifié. Aucun pourcentage officiel modifié. Bloc 1 uniquement ; Bloc 2 non commencé.
- **Fichier de code ajouté :** `three_faction_long_term_housing_growth.test.js`.
- **Documentation :** `SUIVI/LIVRAISON_BLOC1_V498_2026-12-31.md`.
- **Prochaine action :** consulter le résultat final et les métriques du run #52950955010 ; corriger toute anomalie démontrée et relancer les tests sur le nouveau SHA si nécessaire.
- **Coût :** aucune dépense, facturation ou modification des paramètres de paiement.
- **Workflow :** https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52950955010


### V498 — analyse du premier échec et correction du scénario · 31 décembre 2026

- Le workflow #52950955010 a terminé FAILURE sur le SHA initial `00a1dfb88b6739969c25907797081fe6bc8bca09` : **661/662 PASS**, un seul échec.
- Le journal montre que le moteur a choisi `garden` avant `house` lorsque le stock alimentaire passe sous le seuil de sécurité. C'est cohérent avec la priorité alimentaire déjà codée ; l'assertion du nouveau test imposait à tort une maison immédiate.
- Correction limitée au test `three_faction_long_term_housing_growth.test.js` : il accepte maintenant la priorité existante `garden` ou `house`, tout en maintenant les exigences finales (25 habitants, au moins cinq maisons, aucune arrivée en attente et capacité jamais dépassée).
- Commit du test corrigé : `768c495ee917f8ed76cdcc223a3c09d09603923b`. Aucun changement moteur, coût ou coefficient.
- La suite complète doit être relancée sur ce SHA exact ; aucun résultat final n'est revendiqué à ce stade.
- Bloc 1 uniquement ; Bloc 2 non commencé ; progression officielle inchangée.
- Rapport : `SUIVI/LIVRAISON_BLOC1_V498_2026-12-31.md`.

- **Revalidation V498 :** après correction de l'assertion, le workflow complet #52951048903 (run 591) est associé au SHA exact `768c495ee917f8ed76cdcc223a3c09d09603923b`. Au dernier contrôle, le job #163940520550 est **QUEUED** ; aucun résultat de test n'est disponible. V498 reste non validée jusqu'à la fin du run et à la lecture des journaux.

- **Diagnostic V498 :** le run #52951048903 a échoué à 661/662, la faction bleue terminant à 22/25 habitants. L'analyse a montré que le scénario omettait `allocateAI()` avant `monthly()` et simulait donc des affectations de travail statiques au lieu de l'allocation autonome mensuelle. Le test a été corrigé pour appeler `E.allocateAI(actor)` à chaque mois avant `monthly()`. Commit : `a826f21e00fb9f427e9b47ce8692d5cb45e53812`. Aucun changement du moteur ni des règles. Suite complète à valider sur ce nouveau SHA.


### 31 décembre 2026 — validation V498 et lancement V499

- Dépôt contrôlé : `arnorafter/jeu-schtroumpfs`, branche publiée `develop/bloc1-v136`, HEAD code/test `139ee94546291a46982d46a8c7f552c7050fd34c`.
- V498 : workflow #592 / run `52956614554` / job `163959098619`, commit testé exactement `a826f21e00fb9f427e9b47ce8692d5cb45e53812` : **662/662 PASS, 0 échec**. Campagne 600 mois : chacune des trois factions atteint 25 habitants, construit 5 maisons et termine sans arrivée en attente.
- V499 — correction de validation des mois de croissance démographique : `processPopulationGrowth` exige maintenant un entier sûr strictement positif. Avant correction, `Infinity` pouvait traverser la validation et être inscrit comme `arrivalMonth` si une arrivée était déjà en attente. Les valeurs non finies, fractionnaires, nulles, négatives ou hors plage sont maintenant rejetées sans consommer l'arrivée en attente.
- Fichiers modifiés : `engine.js` (commit `355d4b656a7ee93d3af963f8d0706803c18fd7d4`) et nouveau `population_growth_month_validation.test.js` (commit `139ee94546291a46982d46a8c7f552c7050fd34c`).
- Validation V499 : workflow complet #594 / run `52956896134`, sur le commit exact `139ee94546291a46982d46a8c7f552c7050fd34c`, **QUEUED au moment de ce relevé**. Aucun résultat de test V499 revendiqué.
- Progression officielle inchangée. Aucun coût, rendement, coefficient, délai ou seuil de jeu modifié. Bloc 1 uniquement ; Bloc 2 non commencé.
- Prochaine action : vérifier les logs et le statut final du run #594, corriger tout échec puis relancer la suite complète.
- Aucune dépense, activation de facturation ou modification des paramètres de paiement.
- Workflow V499 : https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52956896134


### Résultat final V499 — 31 décembre 2026

- Workflow #594 / run `52956896134`, job `163959992593`, commit testé exactement `139ee94546291a46982d46a8c7f552c7050fd34c` : **SUCCESS**.
- Tests ciblés IA : **11 PASS / 0 FAIL**. Suite complète : **665 PASS / 0 FAIL** (durée rapportée ~15,96 s pour la suite complète).
- Artifact du journal TAP : https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52956896134/artifacts/18326771093
- V499 est techniquement validée. La branche a ensuite reçu des commits de documentation uniquement ; le commit de code/test validé reste le SHA ci-dessus.


### 31 décembre 2026 — V500 : validation stricte du type de mois

- V499 est confirmée : workflow #594 / run `52956896134`, commit testé `139ee94546291a46982d46a8c7f552c7050fd34c`, **665/665 PASS**, tests ciblés IA **11/11 PASS**.
- V500 : l'analyse a révélé que `Number(monthNumber)` acceptait aussi des valeurs non prévues par le contrat métier (booléens, tableaux, objets) lorsqu'elles se convertissaient implicitement en entier. La fonction accepte désormais un nombre entier sûr ou une chaîne composée de chiffres (espaces extérieurs tolérés), et rejette les coercitions implicites.
- Tests étendus dans `population_growth_month_validation.test.js` : ajout de `true`, `false`, `[]`, `[24]`, `{}`, `null`, `'24.0'` et `'+24'` aux entrées rejetées ; la chaîne numérique `' 24 '` reste acceptée.
- Commits V500 : moteur `8d68233827bbb1486070b7f89dc1df35f7fe7b60`, tests `60ec8ab1226244cfee6fd75533b2233114e1260b`.
- Workflow complet #596 / run `52957935552` lancé sur le commit exact des tests `60ec8ab1226244cfee6fd75533b2233114e1260b`. Une mise à jour CI a également été publiée pour afficher dans les logs l'inventaire exact des fichiers de test exécutés. Statut du run #596 : **IN_PROGRESS** au relevé.
- Commit CI : `4bec142b1ff01a4d7b24539aef28fcf7f5172ff7`.
- Aucun coût, rendement, coefficient, délai ou seuil de jeu modifié. Progression officielle inchangée. Bloc 1 uniquement ; Bloc 2 non commencé. Aucune dépense ni activation de facturation.
- Workflow V500 : https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52957935552


### V500 — diagnostic CI et correction du défaut de regex

- Les workflows #596 (run `52957935552`) et #597 (run `52957966095`) ont échoué sur le test `population growth accepts a valid integer month supplied as a numeric string`. Bilan du run #596 : 666 tests, 665 PASS, 1 FAIL ; les tests ciblés IA restent 11/11 PASS.
- Cause exacte dans le code publié : le motif regex contenait deux antislashs littéraux (`/^\\\\d+$/` dans le fichier), ce qui recherchait un antislash suivi de d au lieu de chiffres. Le test strict a correctement détecté le défaut.
- Correction publiée : commit moteur `95ec82ba04d499513244a565207853e97ab1636b`, motif corrigé en `/^\\d+$/`.
- Nouveau run de suite #598 / run ID `52958050854`, lancé sur le commit code corrigé `95ec82ba04d499513244a565207853e97ab1636b` ; statut IN_PROGRESS au relevé.
- Le workflow CI a aussi été amélioré pour afficher le SHA réellement testé et l'inventaire des fichiers de test ; commit `00c2ad050a3c3318966c5a2b9cf970df9c1e3895`.
- Aucun paramètre de gameplay, coût ou coefficient n'a été modifié. Progression officielle inchangée ; Bloc 2 non commencé.


### Validation finale du code V500 — 31 décembre 2026

- Workflow #598 / run `52958050854`, job `163963816725`, commit code/test exact `95ec82ba04d499513244a565207853e97ab1636b` : **SUCCESS**.
- Tests ciblés IA : **11/11 PASS**. Suite complète : **666/666 PASS, 0 FAIL**, 146 fichiers de test découverts. Durée suite complète ~16,70 s.
- Les tests ajoutés passent : chaîne numérique entourée d'espaces acceptée ; booléens, tableaux, objets, null, décimaux textuels et valeurs avec signe rejetés.
- Workflow #599 / run `52958079969`, commit CI `00c2ad050a3c3318966c5a2b9cf970df9c1e3895`, est en cours ; il revalide le même code et la nouvelle sortie de diagnostic de l'inventaire des tests.
- La correction V500 est techniquement validée par le run #598. Aucun paramètre de gameplay, coût ou coefficient modifié.


### Revalidation finale CI V500 — 31 décembre 2026

- Workflow #599 / run `52958079969`, job `163963908243`, commit CI exact `00c2ad050a3c3318966c5a2b9cf970df9c1e3895` : **SUCCESS**.
- Tests ciblés IA : **11/11 PASS** ; suite complète : **666/666 PASS, 0 FAIL**, 146 fichiers découverts. Le log confirme explicitement le SHA testé et le nombre de fichiers.
- V500 est confirmée sur le commit code corrigé `95ec82ba04d499513244a565207853e97ab1636b`, puis revalidée avec le commit CI suivant.


### V501 — validation stricte de la durée des provisions animales en expédition · 31 décembre 2026

- État réel avant intervention : branche publiée `develop/bloc1-v136`; la V500 était documentée et validée. Le dépôt ne contient pas de `SUIVI/CONTINUITE.md`; le référentiel de périmètre et le suivi horaire constituent les références de continuité.
- Tâche Bloc 1 choisie : empêcher les coercitions implicites de durée dans le calcul et le débit des provisions animales d'expédition. Avant correction, `Number(months)` acceptait aussi `true`, des tableaux ou des objets convertibles, ce qui ne respecte pas un contrat d'entrée numérique explicite.
- Code modifié : `engine.js` — durée acceptée uniquement si elle est un nombre fini ou une chaîne numérique décimale explicite (espaces extérieurs tolérés). Les valeurs booléennes, tableaux, objets et null sont rejetés ; les durées négatives et fractionnaires conservent leur traitement antérieur (plafond à zéro / arrondi supérieur).
- Tests modifiés : `animal_mission_provision_identity_guard.test.js` — ajout de cas de non-mutation pour les coercitions invalides et test de compatibilité pour une chaîne décimale valide.
- Commits : moteur `875420393892dcb42ace66dcd93c85df88abce16`; tests `f0751198c6b6ff21ef00a11d71d2e32ec4b29cc6`.
- Validation : GitHub Actions a lancé le workflow complet #601 / run `52964432215` sur le SHA exact `f0751198c6b6ff21ef00a11d71d2e32ec4b29cc6`. Dernier état consulté : **IN_PROGRESS** ; aucun résultat de test n'est revendiqué à ce stade. Le workflow ciblé provisions animaux #258 / run `52964422552` a été déclenché sur le commit moteur précédent `875420393892dcb42ace66dcd93c85df88abce16` et est encore à vérifier. Les workflows de régression supplémentaires sont également déclenchés.
- Progression officielle inchangée : aucune tâche de référence du classeur n'est clôturée par cette correction technique. Bloc 2 non commencé.
- Prochaine action : relever la conclusion et les journaux du run #601 (et du ciblé #258), corriger tout échec puis relancer sur le SHA corrigé.
- Aucun coût, facturation ou paramètre de paiement modifié.


### V501 — diagnostic CI, correction regex et revalidation — 31 décembre 2026

- Contrôle de la branche publiée : `develop/bloc1-v136`. HEAD initial constaté : `30195e3801819f4ba97768ded96123e747a1e1ad`.
- Résultat définitif du workflow complet #601 / run `52964432215`, SHA testé `f0751198c6b6ff21ef00a11d71d2e32ec4b29cc6` : **FAIL**, 667 PASS / 1 FAIL sur 668 tests. Échec exact : `expedition animal duration keeps numeric and decimal-string compatibility` (test 171, ligne 122 du fichier de test).
- Cause : le motif regex publié dans les deux fonctions contenait des antislashs doublés. Il ne reconnaissait donc pas correctement les chiffres décimaux ; le test de compatibilité de la chaîne `' 1.2 '` a révélé le défaut.
- Correction moteur publiée dans `engine.js` : motif regex ramené à des échappements JavaScript corrects dans `animalMissionProvisionCost` et `chargeExpeditionAnimalExtension`.
- Commit correctif : `cef2fada91cc71f8be43e153f8e33d11bbe93dfc`. Aucun changement de règle, coût, rendement ou seuil de gameplay.
- La suite complète et les tests ciblés ont été relancés automatiquement sur le SHA exact `cef2fada91cc71f8be43e153f8e33d11bbe93dfc`. Runs en attente au relevé : full suite #603 / `52972403000`; provisions #259 / `52972403061`; identité animale #139 / `52972402975`; autres régressions également en file.
- V501 n'est pas encore validée globalement. Progression officielle inchangée ; Bloc 1 uniquement ; Bloc 2 non commencé.
- Prochaine action : relever les conclusions et journaux des runs du SHA correctif, corriger tout nouvel échec puis relancer.
- Aucune dépense, facturation ou modification des paramètres de paiement.


### V501B — validation finale après correction regex · 31 décembre 2026

- Reprise du suivi et du référentiel Bloc 1 sur la branche publiée `develop/bloc1-v136`. Le fichier `SUIVI/CONTINUITE.md` est absent ; aucune continuité fictive n'a été créée.
- Le correctif moteur `cef2fada91cc71f8be43e153f8e33d11bbe93dfc` a été validé par le workflow complet #602 / run `52972403000`. Job `164011326474`, checkout exact du commit, Node.js 22, étape de suite complète SUCCESS.
- Journal complet consulté : **668 tests, 668 PASS, 0 FAIL, 0 annulé, 0 ignoré**. Durée rapportée : 16,08 s. Artifact TAP : https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52972403000/artifacts/18332648509.
- Workflows complémentaires sur le même SHA moteur : provisions animales #259 / run `52972403061` SUCCESS ; identité animale #139 / run `52972402975` SUCCESS ; régressions affectations/repos #733 / run `52972402988` SUCCESS ; recherche active #260 / run `52972403013` SUCCESS ; identité mensuelle #269 / run `52972402980` SUCCESS.
- La régression V501 est donc corrigée et la suite complète passe. Aucun coût, rendement, coefficient, seuil ou règle de gameplay n'a été modifié. Pourcentage officiel inchangé : ce correctif technique ne clôt pas une tâche métier du classeur.
- Bloc 1 uniquement ; Bloc 2 non commencé. Aucune dépense, facturation ou modification des paramètres de paiement.
- Prochain travail issu du référentiel : auditer et tester l'imputation mensuelle des coûts d'animaux engagés en expédition et des charges d'exploitation des bâtiments, sans modifier les règles gelées.


### V502 — validation stricte des nombres de bâtiments · 31 décembre 2026

- Branche vérifiée : `develop/bloc1-v136`. HEAD avant modification : `6e8d580dba86fa8e3ddd5a587e38ee727c88d177`.
- Audit : `buildingCount` utilisait `Number(value)`, ce qui convertissait notamment `true` en 1 et `[2]` en 2. Ces types ne sont pas des nombres de bâtiments valides et pouvaient gonfler artificiellement entretien, capacité de stockage ou bonus de production.
- Correction : `engine.js` accepte désormais uniquement les nombres et chaînes numériques, puis conserve la règle existante de plancher à l'entier inférieur et de rejet des valeurs non finies/négatives.
- Test ajouté : `monthly_building_economy_contract.test.js`, couvrant booléens, tableaux, objets et null pour entretien, production, capacités et initialisation de l'état des bâtiments. Les tests existants conservent la compatibilité des chaînes numériques et des fractions déjà définies.
- Commits publiés : moteur `697e63441ddb2532dc239566063fa69b6d9b80c4`; tests `656ce551d4225e962449ff375235f08ce1e0f446`.
- GitHub Actions déclenché par push sur le SHA de tests exact `656ce551d4225e962449ff375235f08ce1e0f446` : suite complète #? à identifier dans Actions, statut QUEUED au relevé ; régressions Bloc 1 run `53016370139`, statut QUEUED. Aucun résultat de test n'est revendiqué à ce stade.
- Progression officielle inchangée : correction de robustesse technique, aucune tâche métier du classeur clôturée. Bloc 1 uniquement ; Bloc 2 non commencé.
- Prochaine action : relever les statuts et journaux des workflows sur le SHA exact, corriger tout échec puis relancer.
- Aucune dépense, facturation ou modification des paramètres de paiement.


## V502 — validation finale des nombres de bâtiments · 31 décembre 2026

- **État vérifié :** branche `develop/bloc1-v136`. Le workflow GitHub Actions déclenché par le push a explicitement fetché et checkouté le SHA `656ce551d4225e962449ff375235f08ce1e0f446` comme `origin/develop/bloc1-v136` ; `git log -1` confirme exactement ce SHA. Le référentiel Bloc 1 V277 et le rapport V502 ont été relus. `SUIVI/CONTINUITE.md` reste absent.
- **Travail V502 :** validation stricte des nombres de bâtiments dans `engine.js` ; seuls nombres finis et chaînes numériques restent acceptés, sans changer l'arrondi, les coefficients, les coûts ou rendements. Le test `monthly_building_economy_contract.test.js` couvre les booléens, tableaux, objets et null pour entretien, production, capacités et initialisation des états.
- **Fichiers code/tests :** `engine.js`, commit moteur `697e63441ddb2532dc239566063fa69b6d9b80c4` ; `monthly_building_economy_contract.test.js`, commit de test final `656ce551d4225e962449ff375235f08ce1e0f446`.
- **Validation complète relue après exécution :** suite complète run #604 / ID `53016370123`, job `full-node-test-suite` ID `164158444077`, **SUCCESS**, Node.js 22. Le journal confirme le checkout du SHA exact et **669 tests, 669 passés, 0 échec, 0 annulé, 0 ignoré**. Régressions Bloc 1 run #735 / ID `53016370139`, job `legacy-rest-regressions` ID `164158443873`, **SUCCESS** ; journal : **415/415**, zéro échec. Les étapes checkout et tests des deux jobs sont terminées avec succès.
- **Résultat :** V502 est validée techniquement sur le SHA exact `656ce551d4225e962449ff375235f08ce1e0f446`. Les charges d'entretien, capacités et productions conservent leurs règles nominales ; les valeurs coercibles non numériques ne créent plus de bâtiments fictifs.
- **Avancement officiel :** delta **+0** ; le durcissement d'entrée et son contrat de non-régression ne clôturent pas une tâche métier du classeur. Bloc 1 uniquement ; Bloc 2 non commencé.
- **Prochain travail :** poursuivre l'audit d'imputation des provisions animales d'expédition dans le cycle mensuel et du rapprochement des provisions consommées, sans modifier les coefficients gelés. Vérifier également l'absence de double débit entre soins du village et provisions d'expédition.
- **Coût :** aucune dépense, activation de facturation ou modification des paramètres de paiement.


### V503 — cohérence du registre de provisions d'expédition · 31 décembre 2026

- **État de départ :** branche `develop/bloc1-v136`, HEAD vérifié avant intervention `9adf4d2f115a53a25e345638d181cd4aee77a0e2`. Référentiel Bloc 1 V277 et suivi horaire relus. `SUIVI/CONTINUITE.md` absent.
- **Anomalie :** `chargeExpeditionAnimalExtension` validait séparément les montants `animalProvisions` et `totalProvisions`, sans contrôler leur cohérence avec la composante d'équipe `provisions`. Une sauvegarde contradictoire pouvait être débitée puis aggravée lors d'une prolongation.
- **Correction moteur :** validation des composantes numériques non négatives ; rejet atomique d'un total explicite inférieur aux provisions animales ou différent de la somme équipe + animal (tolérance d'arrondi de 0,01) ; reconstruction du total agrégé lorsqu'il manque dans une sauvegarde legacy à partir des composantes disponibles. Aucun tarif, coefficient, rendement ou seuil de gameplay modifié.
- **Tests ajoutés dans `animal_mission_lifecycle.test.js` :** (1) registre explicite contradictoire rejeté sans mutation du stock ni de la mission ; (2) total absent reconstruit correctement pour une ancienne mission et prolongation débitée une seule fois.
- **Commits :** moteur `ed1095df13328b4c693422a1f7deef55ae790b89` ; tests `8bdda33d0d0f14c47e50d5ab5c8e4ebb8cb04690`.
- **Validation sur le SHA final des tests `8bdda33d0d0f14c47e50d5ab5c8e4ebb8cb04690` :**
  - Suite complète #606 / run `53044014883`, job `164250105386` : SUCCESS ; checkout SHA exact ; 146 fichiers découverts ; **671 tests, 671 PASS, 0 FAIL**. Les 11 tests ciblés de préparation IA ont également réussi.
  - Provisions animales #262 / run `53044014775`, job `164250104921` : SUCCESS ; **55/55**, zéro échec.
  - Identité mensuelle #272 / run `53044014835`, job `164250105162` : SUCCESS ; **87/87**, zéro échec.
  - Régressions Bloc 1 #737 / run `53044014866`, job `164250105161` : SUCCESS ; **417/417**, zéro échec.
  - Journaux complets des jobs relus ; les workflows ciblés et la suite générale ont terminé avec succès sur le SHA exact des tests.
- **Progression officielle :** delta **+0** ; correctif de robustesse et de compatibilité des sauvegardes, sans clôture d'une tâche métier du classeur. Bloc 1 uniquement ; Bloc 2 non commencé.
- **Prochain travail :** poursuivre le rapprochement des écritures de mission et des stocks de nourriture au lancement, lors des prolongations météo/décisions, au retour et après sauvegarde/rechargement. L'audit V460 sur la priorité de ration en pénurie reste une décision de conception non tranchée : ne pas inventer de priorité.
- **Coût :** aucune dépense, facturation ou modification des paramètres de paiement.


## V506 — validation du solde alimentaire avant lancement d'expédition IA · 1er janvier 2027

- **État initial :** branche `develop/bloc1-v136`, branche retrouvée et V505 relue. Référentiel Bloc 1 relu ; la ligne 96 (personnages, animaux et expéditions) reste une tâche transverse en cours. `SUIVI/CONTINUITE.md` absent.
- **Défaut corrigé :** `planAIMission()` utilisait les tests de vérité `(actor.food||0)`. Une sauvegarde avec `Infinity` pouvait franchir les réserves alimentaires, et une valeur `NaN`/négative n'était pas signalée comme solde invalide.
- **Correction moteur :** avant toute normalisation ou mutation de la faction, le lancement refuse un solde alimentaire explicite non fini ou négatif avec `{launched:false,reason:'invalid_food_balance'}`. Les valeurs absentes/nulles gardent le comportement antérieur ; les nombres et chaînes numériques valides restent acceptés.
- **Test ajouté :** `animal_mission_lifecycle.test.js` couvre `Infinity`, `NaN` et `-1`, vérifie le motif de refus et l'absence de mutation du stock et de l'équipe.
- **Commits :** test `e269067957f3631a30539d3d16c48ab035fd87bd` ; moteur `2b0183ba771052a3610e7937befff303f0a2fa26`.
- **CI sur le SHA moteur exact `2b0183ba771052a3610e7937befff303f0a2fa26` :** provisions animaux #53107738282 SUCCESS ; identité animale #53107738322 SUCCESS ; validation recherche active #53107738301 SUCCESS. Suite complète #53107738330 et régressions Bloc 1 #53107738310 encore en cours au moment de cette entrée. Le run mensuel #53107738367 est également en cours. Aucun succès final n'est revendiqué pour les campagnes encore actives.
- **Progression :** delta officiel du noyau métier +0. Cette correction améliore la sûreté du moteur mais ne clôt pas une des 89 tâches métier ni la tâche transverse entière de la ligne 96 ; le score source reste 80,90 %. Pas d'augmentation artificielle.
- **Fichiers modifiés :** `engine.js`, `animal_mission_lifecycle.test.js`, présent journal et rapport V506.
- **Prochain travail :** achever le rapprochement complet des provisions et des écritures de missions (lancement, prolongation, retour et cycle mensuel) ; ne pas changer les coefficients/règles de rationnement sans arbitrage.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé. Aucune dépense, activation de facturation ou modification des paramètres de paiement.


- **Complément de validation V506 :** six campagnes terminées SUCCESS sur le SHA moteur exact `2b0183ba771052a3610e7937befff303f0a2fa26` : suite complète #53107738330 **675/675**, régressions Bloc 1 #53107738310 **418/418**, provisions animaux #53107738282 **56/56**, identité animale #53107738322 **26/26**, recherche active #53107738301 **26/26**, identité mensuelle #53107738367 **88/88** ; zéro échec dans chaque campagne. Journaux TAP consultés.


## V511 — validation CI finale de V510 · 1er janvier 2027

- **État vérifié :** branche de travail publiée `develop/bloc1-v136`. Référentiel Bloc 1 et rapports V509/V510 relus. `SUIVI/CONTINUITE.md` n'existe toujours pas dans le dépôt.
- **Commit moteur validé :** `dada5ce1a38b35fab1b1267187b4de67b14b713d`, correctif de compatibilité des registres partiels de provisions d'expédition dans `engine.js`.
- **Suite complète :** run #53131800683, commit exact confirmé par l'API GitHub, statut final SUCCESS ; checkout exact et job Node.js 22 SUCCESS ; journal TAP relu : **676 tests, 676 PASS, 0 FAIL, 0 annulé, 0 ignoré**.
- **Workflows ciblés sur le même SHA exact :** #53131800735 provisions animaux SUCCESS ; #53131800762 identité mensuelle SUCCESS ; #53131800801 identité animale SUCCESS ; #53131801080 recherche active SUCCESS ; #53131801104 affectations/repos SUCCESS. Tous les jobs et toutes les étapes sont SUCCESS. Journaux du run complet consultés, y compris le récapitulatif TAP.
- **Travail de ce cycle :** validation finale des régressions V508/V509 après le correctif V510 ; rapport de livraison V511 ajouté. Aucun nouveau changement moteur/test n'a été nécessaire dans ce cycle.
- **Fichiers modifiés dans ce cycle :** `SUIVI/LIVRAISON_BLOC1_V511_2027-01-01.md` et présent journal. Le moteur `engine.js` demeure celui du commit V510 ci-dessus.
- **Avancement métier :** delta +0 ; score maintenu à **82,02 %** (72 terminées, 2 en cours, 15 à faire sur 89). La validation d'une correction de compatibilité ne clôture pas une tâche métier supplémentaire. Bloc 1 uniquement ; Bloc 2 non commencé.
- **Prochain travail :** rapprochement comptable des provisions d'expédition sur les cycles complets — lancement, prolongation, consommation mensuelle et retour — pour joueur et IA, en recherchant les doubles débits et en préservant les coefficients gelés.
- **Coût :** aucune dépense, activation de facturation ou modification des paramètres de paiement.


## Relevé horaire — 1er janvier 2027, 15h23 (Europe/Paris)

- **Cumul : 82,02 %** — référence inchangée : 72 terminées, 2 en cours, 15 à faire sur 89. Delta métier **+0** ; ajout d'un test de contrat, sans clôture de tâche métier.
- **État du dépôt :** branche publiée `develop/bloc1-v136`. Rapport V513 et journal relus. `SUIVI/CONTINUITE.md` absent (404).
- **Travail concret V514 :** ajout dans `animal_mission_lifecycle.test.js` d'un test de rejet des durées malformées/non finies (NaN, ±Infinity, vide, espaces, notation exponentielle, texte non numérique, null). Chaque cas vérifie `invalid_duration` et l'absence de mutation du solde alimentaire et des registres animal/équipe/total.
- **Commit code/test :** `0e0a731808150467787e960c999ae95e897014cd`. Rapport : [V514](LIVRAISON_BLOC1_V514_2027-01-01.md), commit documentaire `c97e6bed2c825138beb85b3d05f84981c062fcc6`.
- **Tests :** pas de test local revendiqué. La recherche GitHub Actions associée au SHA V514 n'a retourné aucun run à 15h23 ; aucun succès CI revendiqué. La validation exacte reste à obtenir.
- **Prochaine action :** obtenir CI sur le SHA V514, puis poursuivre la réconciliation des provisions au lancement, prolongation, cycle mensuel et retour. Bloc 2 reste fermé.
- **Coût :** aucune dépense, activation de facturation ou modification des paramètres de paiement.


## V515 — test d'intégration des provisions animales au cycle mensuel IA · 1er janvier 2027, 16h24 (Europe/Paris)

- **État initial vérifié :** branche publiée `develop/bloc1-v136`, HEAD avant livraison V515 `a1cdee349c212711c06165d3cbe459e1699f4730`. Référentiel Bloc 1, journal horaire et rapport V513 relus ; rapport V514 relu. `SUIVI/CONTINUITE.md` absent (404).
- **Travail concret :** ajout dans `animal_mission_lifecycle.test.js` d'un test d'intégration du cycle mensuel IA avec un compagnon en expédition. Le test exécute économie mensuelle, soins animaux puis avancement de mission. Il vérifie que le compagnon déjà couvert par les provisions prépayées ne reçoit pas de ration mensuelle supplémentaire, que son état ne change pas pendant l'absence, que la nourriture du village n'est pas débitée une seconde fois et que le délai de mission diminue normalement d'un mois.
- **Commit code/test :** `2acd830b299ab76932a27c40c19a2d646ebe67bd`. Fichier modifié : `animal_mission_lifecycle.test.js`.
- **CI sur SHA exact :** provisions animales #53158478176 **SUCCESS** (61 tests, 0 échec ; journaux lus, dont le nouveau test) ; identité mensuelle #53158478279 **SUCCESS** (93 tests, 0 échec) ; suite complète #53158478255 **SUCCESS** (680 tests, 0 échec) ; régressions Bloc 1 #53158478198 **SUCCESS** (423 tests, 0 échec). Les quatre workflows ont checkouté le SHA exact `2acd830b299ab76932a27c40c19a2d646ebe67bd` ; Node.js 22 et toutes les étapes de test ont réussi. Journaux de la suite complète et des régressions lus ; journal TAP complet archivé.
- **Avancement métier :** delta +0 ; score inchangé à 82,02 % (72 terminées, 2 en cours, 15 à faire sur 89). Test d'intégration supplémentaire, sans clôture d'une tâche métier. Bloc 1 uniquement ; Bloc 2 non commencé.
- **Prochaine action :** attendre et vérifier les conclusions/journaux de la suite complète et des régressions Bloc 1 sur le SHA exact V515, corriger toute régression, puis poursuivre le rapprochement des provisions au lancement, prolongation, mois et retour.
- **Coût :** aucune dépense, activation de facturation ou modification des paramètres de paiement.


## V516 — garde-fou des provisions animales sur durée extrême · 1er janvier 2027, 18h27 (Europe/Paris)

- **État initial vérifié :** branche publiée `develop/bloc1-v136`, HEAD initial `449934a4e473c68a9b9acc842a96541bef0f2e90`. Référentiel Bloc 1 et livraisons V514/V515 relus. `SUIVI/CONTINUITE.md` absent (404).
- **Travail code :** `engine.js` rejette maintenant un coût de prolongation animale non fini ou négatif avec `invalid_duration` avant tout débit ou mutation. Fichier modifié : `engine.js`; commit `c805388c9565ad61ca2bfc1159ff1afef1b06685`.
- **Test :** `animal_mission_lifecycle.test.js` couvre une durée finie extrême et vérifie le refus pour provisions insuffisantes ainsi que l'absence de mutation de la nourriture, de l'animal et des registres. Commit test final : `f78f64467510aab4a4701998f1926f940a97d488`.
- **Correction du test :** le premier test ajouté dans `a83c48d` attendait à tort `invalid_duration` pour `Number.MAX_VALUE` ; le coût calculé avec les espèces actuelles restait fini. Le workflow provisions #53173233949 a donc échoué. Le test a été corrigé pour attendre `insufficient_provisions` et vérifier l'absence de mutation. Ne pas masquer cet échec intermédiaire.
- **CI moteur SHA `c805388c9565ad61ca2bfc1159ff1afef1b06685` :** provisions animales #53173225632 SUCCESS ; identité animale #53173225555 SUCCESS ; validation recherche active #53173225476 SUCCESS. Suite complète #53173225536 et régressions affectations/repos #53173225465 encore en cours au dernier relevé.
- **CI test SHA final `f78f64467510aab4a4701998f1926f940a97d488` :** provisions #53173279614, suite complète #53173279555, régressions affectations/repos #53173279702 et identité mensuelle #53173279589 déclenchées et encore en cours au dernier relevé. Aucun succès final revendiqué sur ce SHA.
- **Livraison :** `SUIVI/LIVRAISON_BLOC1_V516_2027-01-01.md` (commit documentaire `176106d8c0a83ad714405796715ad9ccef185bca`).
- **Avancement métier :** delta +0 ; score inchangé à 82,02 % (72 terminées, 2 en cours, 15 à faire sur 89). Aucun statut métier clôturé par ce garde-fou. Bloc 1 uniquement ; Bloc 2 non commencé.
- **Prochain travail :** vérifier les conclusions et journaux des quatre workflows sur le SHA final `f78f64467510aab4a4701998f1926f940a97d488`, corriger toute régression, puis reprendre la réconciliation des provisions au lancement, prolongation, mois et retour.
- **Coût :** aucune dépense, activation de facturation ou modification des paramètres de paiement.


- **Complément V516 — relevé ultérieur :** sur le SHA final `f78f64467510aab4a4701998f1926f940a97d488`, provisions animales #53173279614 SUCCESS, régressions affectations/repos #53173279702 SUCCESS et identité mensuelle #53173279589 SUCCESS. La suite complète #53173279555 reste `in_progress` ; l'étape « Run every repository test file » est toujours en cours. Aucun PASS de suite complète n'est donc revendiqué à cette heure.


## Complément V516 — validation finale confirmée, 1er janvier 2027, 20h22 (Europe/Paris)

- Vérification fraîche de GitHub Actions : les quatre workflows du SHA exact `f78f64467510aab4a4701998f1926f940a97d488` sont maintenant terminés avec conclusion SUCCESS : suite complète #53173279555, provisions animaux #53173279614, régressions affectations/repos #53173279702 et identité mensuelle #53173279589.
- Les métadonnées des runs confirment tous la branche `develop/bloc1-v136` et le même `head_sha`. La suite complète a terminé SUCCESS ; les journaux détaillés doivent être consultés avant de publier un nombre de tests ou un résultat TAP détaillé.
- Le rapport V516 a été complété avec ces conclusions finales. Aucun nouveau code n'a été ajouté dans ce cycle de vérification.
- Avancement métier inchangé : 82,02 %, 72 terminées, 2 en cours, 15 à faire sur 89. Aucun statut métier clôturé par la validation CI seule. Bloc 1 uniquement ; Bloc 2 non commencé.
- Prochain travail : reprendre la réconciliation des provisions d'expédition au départ, à la prolongation, au cycle mensuel et au retour ; identifier les deux tâches métier en cours à partir du classeur source avant tout changement de statut.
- Aucune dépense, activation de facturation ou modification des paramètres de paiement.


## V517 — contrat de disponibilité au retour d'une mission animale legacy · 2 janvier 2027, 00h28 (Europe/Paris)

- **État initial :** branche publiée `develop/bloc1-v136`, HEAD avant livraison `82bd28243520f16ace82c751fad2fc211758f861`. Référentiel Bloc 1, rapport V516, journal horaire, moteur et tests de cycle animal relus. `SUIVI/CONTINUITE.md` absent.
- **Travail concret :** ajout dans `animal_mission_lifecycle.test.js` d'un test de non-régression sur le chemin de récupération legacy `releaseMissionAnimal()`, lorsque la mission ne contient plus de pointeur `animalId` mais que le compagnon conserve `missionId`. Le test vérifie la libération, l'application de la fatigue de retour (+12), le recalcul de disponibilité (santé 80, confiance 60, fatigue finale 32 => disponible) et l'intégrité des réservations.
- **Constat moteur :** le code actuel recalcule déjà correctement `animal.available` dans ce chemin ; la livraison V517 verrouille ce comportement contre une régression. Aucun changement de `engine.js`.
- **Commit code/test :** `0bd14c7f8d1982135232c2912cd0fbdd1b8ded68`. Fichier modifié : `animal_mission_lifecycle.test.js`.
- **CI :** quatre workflows déclenchés automatiquement sur le SHA exact V517 : provisions animales #53216410339, suite complète #53216410309, régressions affectations/repos #53216410354, identité mensuelle #53216410367. Au moment de ce relevé, les quatre sont `in_progress`. Aucun résultat PASS n'est revendiqué avant leur fin et la lecture des journaux.
- **Avancement métier :** delta +0 ; score inchangé à 82,02 % (72 terminées, 2 en cours, 15 à faire sur 89). Ce test de contrat ne clôture pas une tâche métier. Bloc 1 uniquement ; Bloc 2 non commencé.
- **Prochaine priorité :** poursuivre la réconciliation économique réelle des provisions d'expédition au départ, à la prolongation, au cycle mensuel et au retour ; identifier les deux tâches métier ouvertes dans le classeur source avant tout changement de statut.
- **Coût :** aucune dépense, activation de facturation ou modification des paramètres de paiement.


- **Complément V517 — 2 janvier 2027, 00h30 :** sur le SHA exact `0bd14c7f8d1982135232c2912cd0fbdd1b8ded68`, provisions animales #53216410339 **SUCCESS** (63 tests, 63 réussis, 0 échec ; journal lu, test V517 inclus) et identité mensuelle #53216410367 **SUCCESS**. Suite complète #53216410309 et régressions affectations/repos #53216410354 encore `in_progress`. Aucun PASS final revendiqué pour ces deux workflows. Le score métier reste à 82,02 % ; delta +0.


## Vérification V517 — 2 janvier 2027, 01h21 (Europe/Paris)

- HEAD de branche constaté au début de l'exécution : `82897e2222193bcc8447d5bf0b96a58c878d2f0c`, commit documentaire V517, parent direct du SHA applicatif `0bd14c7f8d1982135232c2912cd0fbdd1b8ded68`. Branche : `develop/bloc1-v136`.
- CI finale sur le SHA applicatif V517 : suite complète #53216410309 SUCCESS ; régressions affectations/repos #53216410354 SUCCESS (**425/425**) ; provisions animales #53216410339 SUCCESS (**63/63**) ; identité mensuelle #53216410367 SUCCESS. Les quatre runs indiquent le SHA exact V517. Journaux de la suite complète et des régressions lus ; artefact de journal complet #18431734107.
- Le rapport `SUIVI/LIVRAISON_BLOC1_V517_2027-01-02.md` a été complété avec ces résultats (commit documentaire `5a0b0ee37619bbe974961d64ff969fb19f37e045`).
- Avancement métier inchangé : 82,02 % (72 terminées, 2 en cours, 15 à faire sur 89), delta +0. Aucun nouveau code applicatif dans cette exécution.
- Priorité suivante : exploiter le classeur source avec le workflow d'audit existant pour identifier exactement les deux tâches métier ouvertes, puis livrer une correction fonctionnelle ciblée sur le cycle des provisions. Bloc 1 uniquement ; Bloc 2 non commencé.
- Aucune dépense, activation de facturation ou modification des paramètres de paiement.


## V518 — rejet d'une route IA malformée avant prépaiement des provisions animales · 2 janvier 2027

- **État initial :** branche `develop/bloc1-v136`, HEAD initial `1514a81b435358243c07a6704fe23e691ac37889`. Rapports V515/V517, référentiel Bloc 1 et code du cycle animal relus. `SUIVI/CONTINUITE.md` absent.
- **Code :** `engine.js` vérifie maintenant que `pick.route.months` est fini et non négatif avant calcul du prépaiement animal dans `planAIMission()`. Une route malformée est refusée avec `invalid_animal_provisions` avant tout débit ou réservation. Le helper `animalMissionProvisionCost()` conserve son contrat historique de retour 0 pour les entrées invalides afin de ne pas casser les consommateurs existants.
- **Test :** `animal_mission_lifecycle.test.js` couvre une route dont la distance produit une durée NaN et vérifie le refus de lancement, l'absence de débit alimentaire et l'absence de réservation des habitants/animal.
- **Fichiers applicatifs :** `engine.js`, `animal_mission_lifecycle.test.js`.
- **Corrections intermédiaires :** une première version du helper a fait échouer deux tests de compatibilité ; retour au contrat historique. Le premier test IA comparait aussi des champs de profil et un registre initialisé légitimement par le moteur ; les assertions ont été resserrées sur l'état économique et les réservations. Les échecs intermédiaires sont consignés dans le rapport V518.
- **Commit final testé :** `5b648f29e0412dbc326fa4bb954b8dbac951c26d`.
- **CI sur SHA exact final :** provisions animales #53274284782 SUCCESS (67/67) ; identité mensuelle #53274284777 SUCCESS (99/99) ; régressions affectations/repos #53274284801 SUCCESS (429/429) ; suite complète #53274284769 SUCCESS (686/686). Journaux ciblés et suite complète lus ; aucun test local revendiqué.
- **Rapport :** `SUIVI/LIVRAISON_BLOC1_V518_2027-01-02.md`, publié.
- **Avancement métier :** delta +0 ; score inchangé à 82,02 % (72 terminées, 2 en cours, 15 à faire sur 89). Aucun statut métier clôturé par ce garde-fou technique. Bloc 1 uniquement ; Bloc 2 non commencé.
- **Prochain travail :** identifier et rapprocher les deux tâches métier ouvertes du classeur, puis poursuivre la réconciliation des provisions départ/prolongation/mois/retour.
- **Coût :** aucune dépense, activation de facturation ou modification des paramètres de paiement.
