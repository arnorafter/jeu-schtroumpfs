# Livraison Bloc 1 — cohérence repos / météo des affectations historiques (V138)

Date : 20 décembre 2026
Branche : `develop/bloc1-v136`
Périmètre : Bloc 1 — Personnages et économie exclusivement.

## Constat comparé à la source publiée

La normalisation `effectiveJob` traitait déjà une affectation inconnue comme `rest` pour la production et le calcul des postes. Deux effets secondaires continuaient toutefois à consulter la valeur brute sauvegardée :
- `forcedRest` pouvait classer un habitant en repos effectif comme travailleur forcé ;
- une tempête pouvait ajouter de la fatigue à un habitant dont le poste effectif est `rest`.

Le test `invalid_legacy_job_rest_behavior.test.js` attendait explicitement l'absence de ces effets. Le test `effective_job_legacy_contract.test.js` contenait une attente contradictoire (`forcedRest === true`) pour le même cas. Cette contradiction a été comparée aux deux contrats et corrigée.

## Correction

- Les indicateurs de repos forcé s'appuient maintenant sur `effectiveJob`.
- Les effets de fatigue des tempêtes ignorent les habitants dont le poste effectif est `rest`, même si la sauvegarde conserve une ancienne chaîne inconnue.
- La valeur brute `person.job` reste intacte ; aucune migration destructive.
- Le test contradictoire est aligné sur le contrat « poste inconnu = repos ».

Aucun coefficient, rendement, seuil, règle de production ou format de sauvegarde n'a été modifié.

## Validation

- Vérification statique des deux points d'appel et des assertions ciblées effectuée.
- Les tests Node n'ont pas été exécutés dans cet environnement ; aucun PASS n'est revendiqué.
- Le classeur V86 n'est pas modifié : aucune tâche fonctionnelle n'est clôturée par ce correctif seul.
- Avancement officiel conservé : 79,46 % (329 terminées / 426 tâches selon le tableau de bord V86).
- Bloc 1 toujours en cours ; Bloc 2 non commencé.
- Aucun test navigateur ou iPhone revendiqué.

## Suite

Exécuter les deux tests ciblés sur un checkout exact de la branche, puis poursuivre la revue des contrats d'affectation, missions, sauvegardes et santé avant toute autre intégration.
