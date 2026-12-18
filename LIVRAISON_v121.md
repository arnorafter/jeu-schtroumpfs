# Livraison V121 — Prototype V3.42

Date : 18/12/2026
Périmètre : Bloc 1 — Personnages et économie exclusivement.
Base : Prototype V3.41 / V120.

## Travail réalisé

### Raccordement réel de l'envoi en mission dans l'interface de production

L'audit a révélé un écart entre `controller.check.js` et l'application réellement servie dans `index.html` : le contrôleur de vérification appelait déjà `reserveMissionTeam()`, mais le bouton d'expédition dans `index.html` ajoutait lui-même la mission et les réservations des habitants et du compagnon.

Correction appliquée dans `index.html` :
- validation de la destination et de la route avant toute mutation ;
- appel de `SmurfEngine.reserveMissionTeam(state, mission)` pour valider et réserver ensemble l'équipe, le compagnon éventuel et l'entrée de mission ;
- débit des provisions uniquement après réussite de la réservation ;
- en cas d'échec, message explicite et aucun débit de provisions ;
- suppression des écritures manuelles de `state.missions` et `person.missionId` dans le contrôleur d'interface.

Le cache du service worker passe de `foret-schtroumpfante-v62` à `foret-schtroumpfante-v63`.

## Tests et contrôles

Nouveau fichier : `player_expedition_production_wiring.test.js`. Quatre tests vérifient directement le code de production `index.html` et le service worker.

Résultats : **112 tests PASS, 0 FAIL, 0 skipped**.
- `node --check engine.js` : PASS.
- `node --check controller.check.js` : PASS.
- `node --check sw.js` : PASS.
- Scripts JavaScript intégrés à `index.html` : PASS.

## Règles et hypothèses

Aucune règle de gameplay validée ni aucun coefficient n'a été modifié. Les coefficients expérimentaux de compétences, fatigue, maladies et rendements restent provisoires.

## Suivi officiel

Le classeur V121 conserve les 428 tâches et tous les statuts du registre V120. Aucune tâche n'est clôturée par cette correction isolée.
- Terminées : 333 ; en cours : 18 ; à faire : 77.
- Avancement pondéré : `(333 + 18 × 0,5) / 428 = 79,9065 %`.
- Écart depuis V81 (79,46 %) : +0,4465 point.
- Progression nette nouvellement acquise par clôture de tâches : **0,00 point**.

Bloc 1 reste ouvert. Bloc 2 non commencé. Validation interactive sur navigateur, iPhone et ordinateur toujours nécessaire.

## GitHub

La branche `develop/bloc1-v121` a été créée depuis `main`. Les documents techniques texte sont publiés sur cette branche. Les archives ZIP et classeurs XLSX ne sont pas inclus dans cette synchronisation par connecteur et doivent être téléversés via l'interface GitHub.
