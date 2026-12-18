# Livraison V130 — Prototype V3.51

Date : 18 décembre 2026  
Périmètre : Bloc 1 — Personnages et économie exclusivement. Bloc 2 non commencé.  
Base : V129 / Prototype V3.50 et classeur maj129.

## Corrections de raccordement

### Repos des anciennes sauvegardes et météo
Le cycle mensuel traite un poste absent comme `rest` via `p.job || 'rest'`, mais le traitement météo ne protégeait auparavant que `job === 'rest'`. Une ancienne sauvegarde contenant un habitant sans propriété `job` pouvait donc lui ajouter de la fatigue météo alors que le cycle mensuel le considérait au repos.

`applyWeatherImpact()` harmonise désormais cette condition : `(person.job || 'rest') === 'rest'`. Les habitants legacy sans propriété `job` et ceux explicitement au repos sont protégés ; les travailleurs actifs continuent à subir l'effet météo ; les membres en mission et les habitants `forcedRest` restent exclus.

### Identités individuelles dupliquées pendant le cycle mensuel
Le moteur ne signalait auparavant que la deuxième occurrence (et les suivantes) d'un identifiant dupliqué. La première fiche restait considérée comme valide et pouvait participer à la production, aux soins ou à une affectation mensuelle. Le choix du titulaire dépendait de l'ordre des fiches.

Le cycle mensuel compte désormais toutes les occurrences avant de déterminer les conflits. Chaque fiche portant un identifiant présent plusieurs fois est marquée `identityConflict` et exclue du pool de travail. Aucun doublon ne produit ni n'occupe de poste actif. Les identifiants uniques continuent à fonctionner normalement. L'API d'affectation et les contrôles de réservation conservent leurs refus existants.

Aucune règle économique validée, aucun coefficient, aucune priorité d'affectation ni aucun profil individuel n'est modifié.

## Tests reproductibles
Nouveaux tests : `weather_legacy_rest_fatigue.test.js` et `duplicate_identity_monthly_quarantine.test.js`.

Campagne ciblée : 26 fichiers de test exécutés individuellement, tous PASS. Le journal détaillé est `TEST_LOG_V130_TARGETED.txt`. Contrôles syntaxiques moteur, contrôleur, service worker et script intégré : PASS.

La suite générale a été lancée, mais le processus a expiré avant son rapport final. Le journal partiel contient 132 résultats `ok` et aucun `not ok` capturé ; cela ne constitue pas une certification complète. Aucun test interactif réel sur navigateur iPhone/PC n'est revendiqué.

## Règles et hypothèses
Règles validées inchangées : plafond de travail 60 %, bonus des Schtroumpfs noirs +8 % bois et +6 % fibres, sans ancien bonus fixe +0,40. La priorité de consommation alimentaire habitants puis compagnons est conservée.

Hypothèses toujours provisoires : coefficients fins de compétences, fatigue, maladies et rendements. V130 ne les modifie pas.

## Suivi officiel
Registre détaillé de 428 tâches strictement inchangé : 333 terminées, 18 en cours et 77 à faire. Aucune tâche fonctionnelle complète n'est clôturée par ces corrections ; progression nouvellement acquise par clôture : 0,00 point. Avancement officiel : 79,9065 %.

Bloc 1 reste ouvert et prioritaire. Bloc 2 non commencé.
