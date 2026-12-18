# Livraison V123 — Prototype V3.44

Date : 18 décembre 2026  
Périmètre : Bloc 1 — Personnages et économie exclusivement.  
Base : V122 / Prototype V3.43.

## Travail réalisé : intégrité des réservations au chargement et à la sauvegarde

L'audit a révélé que le moteur disposait déjà de `auditWorkforceIntegrity()` pour détecter les doubles réservations d'habitants, les compagnons affectés plusieurs fois, les réservations orphelines et les incohérences entre les équipes et leurs missions. En revanche, les fonctions de sauvegarde et de chargement ne lançaient pas cet audit.

La validation est désormais appliquée aux frontières de persistance :
- `serializeSaveState()` refuse de produire une sauvegarde si les réservations du village joueur ou d'une faction IA sont incohérentes ;
- `parseSaveState()` refuse de charger un état comportant ces incohérences ;
- les réservations orphelines, doubles affectations, membres absents des équipes et doubles réservations de compagnons sont rejetés ;
- le refus de sauvegarde intervient avant l'écriture : une sauvegarde valide déjà présente n'est pas remplacée ;
- les anciennes sauvegardes sans mission ni réservation active restent compatibles ;
- l'interface explique la raison du refus au joueur.

Le contrôle s'applique aussi aux factions IA. Aucun mécanisme de réparation silencieuse n'est introduit.

## Tests

Nouveaux tests : `save_workforce_reservation_integrity.test.js` (6 tests) et `save_workforce_reservation_ui.test.js` (3 tests). Le scénario de sauvegarde existant a été corrigé pour représenter des équipes et réservations cohérentes.

Résultats : **125 tests PASS, 0 FAIL, 0 skipped**.
- `node --check engine.js`, `controller.check.js`, `sw.js` : PASS.
- Scripts intégrés à `index.html` : PASS.
- Archive ZIP contrôlée : PASS.

Cache service worker : `foret-schtroumpfante-v64`.

## Règles et hypothèses

Aucune règle de gameplay validée ni aucun coefficient n'a été modifié. Les coefficients expérimentaux de compétences, fatigue, maladies et rendements restent provisoires. Le plafond de travail de 60 % et les bonus des Schtroumpfs noirs (+8 % bois, +6 % fibres) sont conservés.

## Suivi officiel

Le classeur V123 conserve les 428 tâches et tous les statuts du registre V122. Aucun statut n'est modifié.
- Terminées : 333 ; en cours : 18 ; à faire : 77.
- Avancement pondéré : `(333 + 18 × 0,5) / 428 = 79,9065 %`.
- Écart depuis V81 (79,46 %) : +0,4465 point.
- Progression nouvellement acquise par clôture de tâches : **0,00 point**.

Bloc 1 reste ouvert. Bloc 2 non commencé. Validation interactive iPhone et ordinateur non effectuée dans cet environnement.

## Limites restantes

Le prototype conserve `localStorage`. V123 renforce la cohérence interne des réservations, mais ne remplace pas la validation d'export/import et la stratégie de persistance longue durée. Une sauvegarde ancienne contenant des réservations incohérentes sera refusée plutôt que réparée automatiquement.
