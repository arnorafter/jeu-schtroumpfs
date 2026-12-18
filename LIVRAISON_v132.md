# Livraison V132 — Prototype V3.53

Date : 18 décembre 2026  
Périmètre : Bloc 1 — Personnages et économie exclusivement. Bloc 2 non commencé.  
Base : V131 / Prototype V3.52.

## Défaut reproduit — affichage des postes legacy dans l'interface

Après V131, le moteur traitait correctement les postes absents ou inconnus comme du repos sans réécrire la sauvegarde. L'interface de production continuait toutefois à lire directement `person.job` à plusieurs endroits : elle pouvait afficher « Actif », estimer un rendement fictif, présenter la valeur technique inconnue et compter le poste sous une catégorie fantôme. Le sélecteur d'affectation pouvait également afficher visuellement le premier poste valide alors que la sauvegarde conservait une valeur ancienne.

## Correction

`index.html` et `controller.check.js` utilisent désormais une résolution d'affectation effective cohérente avec le moteur : les dix postes connus restent inchangés ; toute valeur absente ou inconnue est affichée et comptée comme repos.

- Le résumé des habitants affiche « Repos » et non « Actif » pour un poste legacy inconnu.
- L'estimation de rendement est supprimée pour ces habitants : aucun rendement fantôme.
- Le compteur des postes les classe en repos.
- Le sélecteur affiche explicitement « Ancien poste inconnu — repos effectif » jusqu'à une réaffectation volontaire. La valeur persistée n'est pas réécrite automatiquement.
- Les affectations valides, les expéditions, la production, les règles et les coefficients restent inchangés.

Le cache PWA passe à `foret-schtroumpfante-v75` ; titre du prototype V3.53.

## Tests et contrôles

Nouveau test `legacy_job_ui_consistency.test.js` : vérifie la résolution des postes absents/inconnus, le comptage repos, la conservation des postes valides, l'estimation UI, l'étiquette du résumé et le sélecteur de réaffectation.

Suite complète : 98 fichiers `*.test.js` exécutés individuellement en parallèle contrôlé ; 98 PASS, 0 FAIL, 0 TIMEOUT. Contrôles syntaxiques du moteur, du contrôleur, du service worker et du script intégré : PASS.

Limite : pas de test interactif réel sur Safari iOS ou navigateur PC.

## Suivi officiel

Registre détaillé inchangé : 428 tâches, 333 terminées, 18 en cours et 77 à faire. Aucune tâche fonctionnelle complète n'est clôturée par cette correction ; progression pondérée nouvellement acquise : 0,00 point. Avancement officiel : 79,9065 %.

Bloc 1 reste le seul bloc travaillé et prioritaire. Bloc 2 non commencé.
