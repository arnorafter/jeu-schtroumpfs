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
- Le registre détaillé du classeur V86 contient 428 lignes de tâches uniques : 331 terminées, 19 en cours et 78 à faire. Le tableau de bord V86 était resté à 426 / 329 / 19 / 78 : deux tâches déjà marquées « Terminé » dans les deux dernières lignes du registre n'étaient pas reprises dans le récapitulatif.
- Avancement recalculé depuis le registre détaillé : (331 + 19 × 0,5) / 428 = 79,5561 %, soit 79,56 %. Il s'agit d'une correction du récapitulatif, pas de tâches nouvellement terminées pendant cette livraison.
- Une copie de suivi V87 a été préparée avec les seuls compteurs et le pourcentage du tableau de bord corrigés ; l'original V86 est conservé. Son dépôt dans la Bibliothèque a échoué car l'espace de stockage de la Bibliothèque est saturé. Le fichier corrigé reste disponible dans l'espace de travail pour téléchargement.
- Bloc 1 toujours en cours ; Bloc 2 non commencé.
- Aucun test navigateur ou iPhone revendiqué.

## Suite

Exécuter les deux tests ciblés sur un checkout exact de la branche, puis poursuivre la revue des contrats d'affectation, missions, sauvegardes et santé avant toute autre intégration.
