# Livraison Bloc 1 — fatigue météo et repos forcé (V141)

Date : 20 décembre 2026
Branche : `develop/bloc1-v136`
Périmètre : Bloc 1 — Personnages et économie exclusivement.

## Résultat de la première exécution automatisée

Le workflow V140 a réellement exécuté six tests Node sur un checkout exact du commit de branche. Cinq tests ont réussi et le test `weather_forced_rest_fatigue.test.js` a échoué : un habitant affecté à un poste valide mais mis au repos forcé par le plafond mensuel recevait encore la fatigue de tempête.

Ce cas est distinct d'une ancienne affectation inconnue normalisée en repos. Le contrôle V138 couvrait le second cas mais pas le repos forcé.

## Correction

- `applyWeatherImpact` ignore maintenant les habitants en mission, au repos forcé ou dont le poste effectif est `rest`.
- Aucun coefficient, seuil, rendement ou format de sauvegarde n'est modifié.
- Le test V140 existant couvre les habitants mis au repos forcé et les travailleurs actifs.

## Validation

- Le premier passage automatisé est conservé dans l'historique : 5 tests réussis, 1 échoué.
- La correction est intégrée ; le workflow doit être relancé sur ce nouveau commit avant toute validation.
- Aucun statut du classeur n'est modifié ; aucune tâche n'est clôturée par anticipation.
- Aucun test navigateur/iPhone n'est revendiqué.

## Suite

Relancer la suite ciblée V140 sur le moteur corrigé, examiner chaque résultat et poursuivre les contrôles de santé, missions, sauvegardes et interface. Bloc 2 non commencé.
