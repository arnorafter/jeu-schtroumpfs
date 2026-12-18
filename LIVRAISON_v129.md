# Livraison V129 — Prototype V3.50

Date : 18 décembre 2026
Périmètre : Bloc 1 — Personnages et économie exclusivement.
Base de travail : prototype V3.49 / V128.

## Correction : météo et repos forcé sous le plafond de 60 %

Après le calcul mensuel, les habitants non retenus par le plafond collectif de travail de 60 % sont marqués `forcedRest`. L'effet météo ajoutait néanmoins de la fatigue à tous les habitants ayant un poste non égal à `rest`, y compris ceux qui n'avaient pas travaillé.

V129 exclut désormais aussi les habitants dont `forcedRest` est vrai. Les travailleurs actifs continuent à subir la fatigue météo ; les habitants au repos volontaire et les membres en mission restent protégés. Les pertes de stocks, la protection de la garde/entrepôt, la baisse de moral et la récupération mensuelle sont inchangées.

## Tests

Nouveau test déterministe `weather_forced_rest_fatigue.test.js` : cinq habitants, plafond collectif, deux repos forcés, puis tempête déterministe. Vérifie que les repos forcés ne reçoivent pas de fatigue météo supplémentaire et que les actifs en reçoivent.

27 fichiers de tests ciblés exécutés séparément : tous PASS, aucun échec. La suite intégrale et les campagnes longues générales n'ont pas été relancées sur cette livraison. Pas de test interactif réel sur iPhone ou ordinateur.

Contrôles syntaxiques du moteur, du contrôleur, du service worker et du script intégré : PASS. Cache PWA v72.

## Règles et suivi

Plafond de travail 60 %, bonus noirs +8 % bois et +6 % fibres, sans bonus fixe +0,40 : inchangés. Coefficients fins de compétences, fatigue, maladies et rendements : toujours provisoires.

Les 428 tâches du classeur conservent leurs statuts et pondérations ; aucune tâche fonctionnelle n'est déclarée terminée sur cette livraison. Progression acquise par clôture : 0,00 point. Bloc 1 ouvert et prioritaire ; Bloc 2 non commencé.
