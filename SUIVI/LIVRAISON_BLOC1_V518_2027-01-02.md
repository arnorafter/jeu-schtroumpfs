# V518 — rejet d'une route IA malformée avant prépaiement des provisions animales

Date : 2 janvier 2027  
Branche : `develop/bloc1-v136`  
Périmètre : Bloc 1 — Personnages et économie uniquement.

## État initial vérifié

- HEAD initial : `1514a81b435358243c07a6704fe23e691ac37889`.
- Le commit précédent documente V515 ; le rapport V517 et le référentiel Bloc 1 sont présents dans le dépôt. Le fichier `SUIVI/CONTINUITE.md` est absent.
- Le référentiel conserve 89 tâches métier : 72 terminées, 2 en cours, 15 à faire, soit 82,02 %.

## Problème corrigé

La fonction publique `animalMissionProvisionCost()` conserve un comportement historique : une durée non numérique retourne 0. La modifier pour retourner NaN a fait échouer deux contrats existants dans `animal_mission_provision_identity_guard.test.js` et `monthly_building_economy_contract.test.js`. Cette première tentative a été corrigée ; le comportement public historique est conservé.

Le vrai point de contrôle est le lancement des missions IA : avant V518, il utilisait directement le coût calculé à partir de `pick.route.months`. Une durée de route corrompue pouvait ainsi être interprétée comme une ration animale gratuite. Le lancement IA vérifie maintenant explicitement que la durée de route est finie et non négative avant de calculer le prépaiement. Il renvoie `invalid_animal_provisions` sans débiter la nourriture ni réserver l'équipe ou l'animal.

## Travail effectué

- `engine.js` : validation explicite de `pick.route.months` dans `planAIMission()` avant calcul et débit des provisions animales. Le contrat historique de `animalMissionProvisionCost()` est préservé.
- `animal_mission_lifecycle.test.js` : ajout d'un scénario de route malformée (distance NaN) ; vérification du refus de lancement, de l'absence de débit et de l'absence de réservation des habitants et du compagnon.
- Le test tient compte de la normalisation initiale des profils IA et de l'initialisation du registre de missions : il vérifie les mutations économiques et de réservation, pas les champs de profil que le moteur initialise légitimement.

## Historique des corrections intermédiaires

- `47768aeacdfb411e0b9fbc8d0d252fc218386dd1` : première version trop stricte du helper. Les tests de compatibilité existants ont échoué ; ce commit n'est pas considéré comme validé.
- `61621637009e07e53a73f42f0f4b080b77075fe2` : restauration du contrat historique du helper et ajout du garde-fou de durée dans le lancement IA.
- `792b79d017a9f2084317c1edbfaa66ea463e6fee` puis `86bda89c38fd23825654bfc2fe2cdcc5306cfeee` : ajout et ajustement du test. Les premiers essais ont révélé deux défauts dans l'assertion de test (normalisation des profils IA et initialisation du registre de missions) ; les assertions ont été corrigées.
- Commit final testé : `5b648f29e0412dbc326fa4bb954b8dbac951c26d`.

## Validation GitHub Actions — SHA exact final

Les quatre workflows ont terminé en **SUCCESS** sur `5b648f29e0412dbc326fa4bb954b8dbac951c26d` :

- Provisions animales #53274284782 : **67 tests réussis, 0 échec, 0 ignoré**.
- Identité mensuelle #53274284777 : **99 tests réussis, 0 échec, 0 ignoré**.
- Régressions affectations/repos #53274284801 : **429 tests réussis, 0 échec, 0 ignoré**.
- Suite complète #53274284769 : **686 tests réussis, 0 échec, 0 ignoré** ; les tests de l'ensemble du dépôt ont terminé et le journal complet a été archivé.

Les quatre métadonnées de runs confirment le même SHA exact et la branche de travail. Les journaux des tests ciblés et de la suite complète ont été lus. Aucun test local n'est revendiqué.

## Fichiers applicatifs modifiés

- `engine.js`
- `animal_mission_lifecycle.test.js`

## Avancement et suite

Delta métier : **+0**. Cette livraison corrige un garde-fou technique et ajoute un test de non-régression ; elle ne clôture pas à elle seule une tâche métier. Score inchangé à **82,02 %** (72 terminées, 2 en cours, 15 à faire sur 89).

Prochaine priorité : rapprocher précisément les deux tâches métier ouvertes du classeur de suivi, puis poursuivre la réconciliation des provisions au départ, à la prolongation, au cycle mensuel et au retour. Bloc 1 uniquement ; Bloc 2 non commencé.

Aucune dépense, activation de facturation ou modification des paramètres de paiement.
