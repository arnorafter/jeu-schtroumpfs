# V317 — besoin médical urgent et deux projets communs concurrents

Date : 26 décembre 2026  
Périmètre : Bloc 1 — Personnages et économie uniquement.

## Travail effectué

Ajout de `three_faction_urgent_construction_shared_project_reserve.test.js`.

Le scénario met en présence les trois factions. Le village bleu lance une infirmerie (coût déclaré : 7 bois et 3 fibres), puis deux projets communs sollicitent les mêmes réserves.

## Validation réelle

- Commit initial du test : [a740618](https://github.com/arnorafter/jeu-schtroumpfs/commit/a740618eaefd85b0f5c929c7c4c7071a4d6f8a9a).
- CI complète [#51941553811](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51941553811) : **313 PASS / 1 FAIL sur 314 tests**.
- Échec isolé au test 309, ligne 70 : le scénario attendait à tort que la liste `paused` soit vide lors d'une nouvelle tentative du projet toujours non finançable. Le moteur le signale correctement comme suspendu à nouveau ; aucun second débit ni avancement ne doit avoir lieu.
- Correction du contrat de test, sans changement moteur : la nouvelle assertion attend le projet toujours suspendu et vérifie aussi les stocks des trois factions.
- Commit correctif : [af10c01](https://github.com/arnorafter/jeu-schtroumpfs/commit/af10c0115a1a79c3ff15b85bab6d4d402fd27eb8).
- **Validation après correction : en attente.** Aucun PASS final n'est revendiqué ; aucune exécution locale n'a été effectuée dans cet environnement.

## Suivi métier

Dernière base connue du classeur `maj69_2` : 438 tâches, 340 terminées, 18 en cours, 80 à faire ; 79,68036529680366 %. Aucun statut métier clôturé : delta officiel +0,00 point.

Bloc 1 uniquement ; Bloc 2 fermé ; aucune dépense ni activation de facturation.

## Prochaine action

Relancer la suite complète sur le commit correctif et confirmer les résultats avant toute clôture technique du scénario.
