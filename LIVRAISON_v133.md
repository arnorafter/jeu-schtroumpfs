# Livraison V133 — Prototype V3.54

Date : 18 décembre 2026  
Périmètre : Bloc 1 — Personnages et économie exclusivement. Bloc 2 non commencé.  
Base : V132 / Prototype V3.53.

## Défaut reproduit — libellé de poste dans les conseils alimentaires

V131/V132 normalisent bien les postes absents ou inconnus en repos pour les calculs et l'interface. Toutefois, `suggestFoodReassignments` renvoyait encore la valeur brute de `person.job` dans le champ `currentJob`. Un habitant avec `woodcutter_old` pouvait donc être correctement traité comme au repos, mais le conseil alimentaire affichait son ancien code interne comme poste actuel.

## Correction

Le moteur renvoie désormais `assignedJob(p)` dans `currentJob`. Une affectation inconnue reste conservée dans la sauvegarde, mais le conseil expose le poste effectif `rest`. Les recommandations Jardin/Cueillette, leur classement, les contrôles d'aptitude et l'absence de mutation sont inchangés.

Le cache PWA passe à `foret-schtroumpfante-v76` ; titre du prototype V3.54.

## Tests et contrôles

Nouveau test déterministe `legacy_job_food_advice.test.js` : poste `woodcutter_old` préservé, conseil de réaffectation disponible, `currentJob` égal à `rest`, aucune mutation de la sauvegarde.

Suite complète : 99 fichiers `*.test.js` exécutés individuellement en parallèle contrôlé ; 99 PASS, 0 FAIL, 0 TIMEOUT. Contrôles syntaxiques du moteur, du contrôleur, du service worker et du script intégré : PASS.

Limite : pas de validation interactive réelle sur Safari iOS ou navigateur PC. Le smoke test navigateur local a été bloqué par l'environnement (`ERR_BLOCKED_BY_ADMINISTRATOR`) ; il n'est donc pas déclaré réussi.

## Suivi officiel

Registre détaillé inchangé : 428 tâches, 333 terminées, 18 en cours et 77 à faire. Aucune tâche fonctionnelle complète n'est clôturée par cette correction ; progression pondérée nouvellement acquise : 0,00 point. Avancement officiel : 79,9065 %.

Bloc 1 reste le seul bloc travaillé et prioritaire. Bloc 2 non commencé.
