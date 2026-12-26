# Livraison V325 — réserve alimentaire des expéditions IA et audit du classeur maître

Date : 26 décembre 2026 — 18 h 37 (Europe/Paris)  
Périmètre : Bloc 1 — Personnages et économie.

## 1. Correction moteur

Le planificateur de mission IA prépayait déjà les provisions du compagnon animal envoyé en expédition et l'excluait de la réserve de nourriture des animaux restant au village. Cependant, le calcul de cette réserve ne lisait que le champ courant `species`. Les sauvegardes historiques contenant uniquement `type` étaient donc ramenées au coût générique de 0,5 ration au lieu du coût d'espèce déjà défini.

Le calcul utilise maintenant `species || type`, sans changer de tarif, de seuil ou de coefficient. La correction complémentaire de `allocateAI` avait été livrée à l'exécution horaire précédente (commit [355eace](https://github.com/arnorafter/jeu-schtroumpfs/commit/355eace958d0028c1c9e266f571e556cabc35b23)) ; V325 corrige le second chemin, `planAIMission`.

## 2. Test de non-régression

Nouveau fichier : `ai_mission_legacy_animal_reserve.test.js`.

Le test compare une cigogne au format historique et une cigogne au format actuel, toutes deux restant au village pendant qu'un écureuil accompagne une expédition. Avec une réserve insuffisante, les deux missions doivent être bloquées pour la même raison, sans débit de nourriture ni réservation erronée.

- Suite complète après la correction moteur [#51983488767](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51983488767) : 323/323 PASS.
- Contrôles ciblés provisions animales, identité mensuelle et affectations/repos : réussis.
- Suite complète finale sur le commit exact `55790832285d8106054461de479369acfab90918`, workflow [#51983510658](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51983510658) : **324/324 PASS, 0 FAIL, 0 skipped**, Node.js 22.

## 3. Audit du classeur

Deux outils en lecture seule ont été ajoutés :
- `scripts/audit_tracking_workbook.py` : lit les onglets et les lignes du fichier XLSX sans le modifier ;
- `.github/workflows/audit-tracking-workbook.yml` : exécute l'audit sur GitHub Actions et conserve le rapport en artefact.

Le workflow [#51983338616](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51983338616) a réussi. Le classeur contient 340 onglets, tous visibles.

### Incohérences constatées

| Onglet | Tâches | Terminées | En cours | À faire |
|---|---:|---:|---:|---:|
| Avancement détaillé | 440 | 342 | 18 | 80 |
| Tableau de bord | 438 | 340 | 18 | 80 |
| Suivi avancement v48 | 391 | 291 | 9 | 91 |

L'onglet détaillé donne un taux calculé de **79,772727 %** selon les pondérations de `Règles du suivi`. Le tableau de bord affiche encore **79,680365 %** et le suivi V48 est un instantané plus ancien. Le classeur réunit plusieurs états historiques.

Le fichier XLSX n'a pas été modifié. Le taux officiel conservé dans le suivi Markdown reste **79,68036529680366 %** jusqu'à rapprochement des lignes, des clôtures et des livrables. Le calcul du détail est signalé, mais n'est pas utilisé comme hausse officielle.

## 4. Tâches encore ouvertes

- Tâche 376 — intégrer les coûts alimentaires et d'entretien des animaux dans le coût net des missions : encore « À faire ». V325 corrige la compatibilité des identifiants historiques, mais ne termine pas tous les raccordements attendus.
- Tâche 383 — calibrer fatigue et rotation des équipes sur 50 ans : encore « En cours ».
- Tâche 358 — relier les compétences aux rendements de récolte et d'extraction : le code et les tests dédiés existent ; la preuve doit être rapprochée du statut avant clôture.

## 5. Fichiers et commits

- `engine.js` — calcul de réserve dans le planificateur de mission.
- `ai_mission_legacy_animal_reserve.test.js` — nouveau test.
- `scripts/audit_tracking_workbook.py` — audit XLSX en lecture seule.
- `.github/workflows/audit-tracking-workbook.yml` — workflow d'audit.
- `SUIVI/AVANCEMENT_HORAIRE.md` — ajout append-only V325.

Commit moteur : [bb5125b](https://github.com/arnorafter/jeu-schtroumpfs/commit/bb5125b8621dbc935566d8bb56c5234f60e11582).  
Commit du test : [5579083](https://github.com/arnorafter/jeu-schtroumpfs/commit/55790832285d8106054461de479369acfab90918).

## 6. Gouvernance

Bloc 1 uniquement ; Bloc 2 fermé. Aucun tarif ni coefficient validé modifié. Aucune dépense, facturation ou paramètre de paiement touché. Aucun déploiement Render LIVE ni test physique iPhone/Safari revendiqué.

Prochaine priorité : rapprocher les tâches détaillées 439–440 des livrables/tests réels du dépôt, puis poursuivre une tâche économique incomplète sans modifier les règles validées.
