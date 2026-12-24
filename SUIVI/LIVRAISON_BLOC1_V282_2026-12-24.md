# V282 — réservation des animaux et identités dupliquées

Date : 24 décembre 2026

## Correctif moteur
`assignAnimalToMission()` refusait implicitement le premier résultat d'une recherche par identifiant, même lorsque plusieurs animaux partageaient le même identifiant. Une réservation aurait ainsi pu viser un animal arbitraire dans une sauvegarde incohérente.

Désormais, toute identité animale présente plusieurs fois est refusée explicitement avec `duplicate_identity`, avant toute mutation. Les stocks, réservations, missions et disponibilités restent inchangés en cas de refus.

## Tests ajoutés
`animal_mission_duplicate_identity_contract.test.js` vérifie :
- le refus sans mutation d'un identifiant dupliqué ;
- le maintien du fonctionnement normal pour un identifiant unique.

Le test est intégré au workflow `.github/workflows/bloc1-regressions.yml`.

## Traçabilité
- Commit moteur : `e9a298a5adf4b918ecbd945f35e0b3b7d294becc`.
- Commit tests : `7486530479ee56d711632bcdad33c1173c659694`.
- Commit workflow : `f33f70ad82533e46c4b679ee6fad82ce4b5de981`.
- Tests non exécutés avec succès au moment de la livraison ; aucun PASS revendiqué.
- Paramètres gelés et règles économiques inchangés.
- Progression certifiée : **+0 point**, aucune tâche du classeur clôturée sur cette seule livraison.
- Bloc 2 reste fermé.
