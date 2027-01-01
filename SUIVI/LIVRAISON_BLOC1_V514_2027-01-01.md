# V514 — durées malformées de prolongation animale

Date : 1er janvier 2027 — 15h23 (Europe/Paris)  
Branche : `develop/bloc1-v136`  
Périmètre : Bloc 1 — Personnages et économie uniquement.

## État initial

- Dépôt public confirmé, branche de travail publiée `develop/bloc1-v136`.
- Rapport V513 et journal horaire relus. `SUIVI/CONTINUITE.md` est absent (404).
- Le contrat moteur de `chargeExpeditionAnimalExtension()` rejette déjà les durées non finies ou les formats non décimaux. Le test V514 verrouille cette protection contre les régressions.

## Travail réalisé

Ajout dans `animal_mission_lifecycle.test.js` d'un test couvrant NaN, Infinity, -Infinity, chaîne vide, espaces, "Infinity", notation exponentielle, texte non numérique et null. Chaque cas doit retourner `invalid_duration` et préserver exactement le solde alimentaire, l'animal et les trois registres de provisions.

Commit : `0e0a731808150467787e960c999ae95e897014cd`.

## Validation

Aucun test local n'est revendiqué. Le workflow ciblé existant inclut `animal_mission_lifecycle.test.js`. La recherche des exécutions associées au SHA exact n'a retourné aucun run à 15h23 ; aucun PASS CI n'est revendiqué. La suite complète reste à vérifier sur ce SHA.

## Avancement et suite

Delta métier : +0. Score inchangé à 82,02 % (72 terminées, 2 en cours, 15 à faire sur 89). Bloc 1 uniquement ; Bloc 2 non commencé.

Prochaine priorité : obtenir l'exécution CI sur ce SHA, puis reprendre la réconciliation des provisions au lancement, à la prolongation, au cycle mensuel et au retour.

Aucune dépense, activation de facturation ou modification des paramètres de paiement.
