# Livraison Bloc 1 — V501 — validation stricte des durées de provisions animales

Date : 31 décembre 2026.

## État de départ
- Dépôt : `arnorafter/jeu-schtroumpfs`.
- Branche publiée : `develop/bloc1-v136`.
- V500 était validée ; la suite complète documentée était à 666/666 PASS.
- Aucun fichier `SUIVI/CONTINUITE.md` n'est présent. Continuité prise dans `SUIVI/AVANCEMENT_HORAIRE.md` et `SUIVI/REFERENTIEL_PERIMETRE_BLOC1.md`.
- Priorité du référentiel : vérifier les coûts de provisions animales engagés en expédition et les charges d'exploitation dans le cycle mensuel.

## Travail V501
- Défaut : `animalMissionProvisionCost` et `chargeExpeditionAnimalExtension` convertissaient directement `months` avec `Number()`. Cela autorisait des valeurs non numériques par coercition implicite (booléens, tableaux, objets).
- Correction : acceptation explicite des nombres finis et chaînes numériques décimales ; espaces extérieurs tolérés. Les autres types renvoient le comportement de rejet prévu (coût nul pour le calcul pur, `invalid_duration` pour le débit transactionnel).
- Compatibilité préservée : arrondi supérieur des durées fractionnaires et plancher à zéro pour les durées négatives.
- Aucun coût, rendement, coefficient, délai ou seuil de gameplay n'a été changé.

## Fichiers et commits
- `engine.js` — commit `875420393892dcb42ace66dcd93c85df88abce16`.
- `animal_mission_provision_identity_guard.test.js` — commit `f0751198c6b6ff21ef00a11d71d2e32ec4b29cc6`.
- `SUIVI/AVANCEMENT_HORAIRE.md` — historique append-only, commit `fcc95333ca6ba63acd95075a17640a1226864851`.

## Tests
- Workflow complet #601 / run `52964432215`, SHA exact `f0751198c6b6ff21ef00a11d2e32ec4b29cc6` : **IN_PROGRESS** au dernier relevé. Aucun résultat PASS/FAIL n'est revendiqué.
- Workflow provisions animaux #258 / run `52964422552`, SHA moteur `875420393892dcb42ace66dcd93c85df88abce16` : lancé, conclusion finale à relever.
- Les workflows de régression additionnels ont également été déclenchés.
- Suite complète à considérer validée uniquement après statut SUCCESS et lecture du journal du commit exact.

## Périmètre et suite
- Bloc 1 uniquement ; Bloc 2 non commencé.
- Progression officielle inchangée : aucune tâche de référence du classeur n'est clôturée par cette correction technique.
- Prochaine action : vérifier les conclusions et journaux des runs #601 et #258, corriger tout échec et relancer.
- Aucune dépense, activation de facturation ou modification des paramètres de paiement.

Workflow complet : https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52964432215
Workflow ciblé : https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52964422552
