# Livraison V287 — libération sûre des animaux en conflit d'identité

Date : 24 décembre 2026, 22 h 45 (Europe/Paris)  
Périmètre : Bloc 1 uniquement.

## Correctif couvert
La fonction de libération refuse déjà les fiches animales en conflit d'identité et les identifiants ambigus. Deux tests de non-régression couvrent désormais explicitement ces garanties :
- une fiche unique portant encore `identityConflict` ne peut pas être libérée par recherche directe ;
- deux fiches portant le même identifiant ne peuvent pas entraîner la libération arbitraire d'une mission.

Les tests comparent l'état complet avant/après pour vérifier qu'aucune fiche ni réservation n'est modifiée.

## Preuves
- Tests : [c0c830947ba869adae77da4c46b03837c6f11105](https://github.com/arnorafter/jeu-schtroumpfs/commit/c0c830947ba869adae77da4c46b03837c6f11105).
- CI : aucun workflow associé retourné au contrôle ; tests non déclarés exécutés ni PASS.
- Render : déploiement non vérifié pour ce commit de tests.

## Avancement officiel
Classeur V86, onglet « Avancement détaillé » : 428 tâches, 331 terminées, 19 en cours, 78 à faire ; avancement pondéré 79,56 %. Delta certifié : +0 point. Aucune tâche n'est clôturée par la seule addition de tests. La divergence de l'onglet de synthèse (426 tâches / 79,46 %) reste conservée sans écrasement.

Aucun coefficient ni règle de gameplay validée n'a été modifié. Bloc 2 fermé.

## Suite
Poursuivre la validation de la restauration et de la reprise des missions animales, puis obtenir une exécution réelle des tests ciblés.
