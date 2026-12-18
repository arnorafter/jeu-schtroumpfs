# Livraison V131 — Prototype V3.52

Date : 18 décembre 2026  
Périmètre : Bloc 1 — Personnages et économie exclusivement. Bloc 2 non commencé.  
Base : V130 / Prototype V3.51.

## Défaut reproduit — affectation legacy inconnue

Une valeur de poste obsolète ou inconnue (par exemple `woodcutter_old`) pouvait passer le filtre des travailleurs : elle consommait une place du plafond collectif de 60 %, ne contribuait à aucun poste de production reconnu, mais recevait une charge de fatigue. Le traitement du repos et la protection météo n'étaient pas cohérents non plus.

## Correction

Le moteur résout désormais le poste effectif : seuls les dix postes reconnus sont considérés comme des affectations actives ; toute valeur absente ou inconnue est traitée comme `rest` pour les calculs.

La valeur brute de `person.job` n'est pas réécrite : aucune migration silencieuse ni modification de sauvegarde. Les postes valides, leur productivité, leurs charges, le plafond de 60 %, les bonus noirs (+8 % bois / +6 % fibres) et les règles validées restent inchangés.

## Tests et contrôles

Nouveau test déterministe `invalid_legacy_job_rest_behavior.test.js` : une ancienne valeur `woodcutter_old` est conservée, ne prend pas le créneau de travail, récupère comme un habitant au repos et reste protégée de la fatigue météo ; le jardinier actif continue à travailler et à subir la fatigue normale.

Suite complète : 97 fichiers `*.test.js` exécutés individuellement ; 97 PASS, 0 FAIL, 0 TIMEOUT ; durée 31,9 secondes. Voir `V131_FULL_SUITE_RESULTS.txt`.

Contrôles syntaxiques : `engine.js`, `controller.check.js`, `sw.js` et script intégré de `index.html` : PASS. Cache PWA v74. Pas de test interactif réel dans Safari iOS ou navigateur PC.

## Suivi officiel

Le registre détaillé reste inchangé : 428 tâches, 333 terminées, 18 en cours et 77 à faire. Aucune tâche fonctionnelle complète n'est clôturée par cette correction ; progression pondérée nouvellement acquise : 0,00 point. L'avancement officiel reste 79,9065 %.

Bloc 1 reste le seul bloc travaillé et prioritaire. Bloc 2 non commencé.
