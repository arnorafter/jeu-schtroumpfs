# V317 — besoin médical urgent et deux projets communs concurrents

Date : 26 décembre 2026  
Périmètre : Bloc 1 — Personnages et économie uniquement.

## Travail effectué

Ajout de `three_faction_urgent_construction_shared_project_reserve.test.js`.

Le scénario met en présence les trois factions. Le village bleu a un besoin médical urgent : son IA lance une infirmerie et dépense exactement 7 bois et 3 fibres. Les stocks passent de 20/12 à 13/9. Deux projets communs (bleu–noir et bleu–filles) sollicitent ensuite le même village au cours du même mois.

Le test vérifie que :
- le premier projet dans l'ordre du registre progresse d'une étape ;
- le second reste suspendu pour préserver les réserves ;
- aucun village ne descend sous 12 bois et 8 fibres ;
- le chantier d'infirmerie reste actif ;
- une seconde tentative au même mois ne provoque aucun débit ni progression supplémentaire.

Aucune règle, priorité, valeur économique ou fonction moteur n'a été modifiée.

## Validation

- Commit du test : [a740618](https://github.com/arnorafter/jeu-schtroumpfs/commit/a740618eaefd85b0f5c929c7c4c7071a4d6f8a9a).
- Fichier ajouté : `three_faction_urgent_construction_shared_project_reserve.test.js`.
- Suite complète déclenchée automatiquement sur Node.js 22 : [workflow #51941553811](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51941553811).
- **État au relevé : en attente (queued). Aucun résultat PASS/FAIL n'est revendiqué.**
- Tests locaux non exécutés dans cet environnement.
- Aucun test manuel iPhone/Safari revendiqué.

## Suivi métier

Dernière base connue du classeur `maj69_2` : 438 tâches, 340 terminées, 18 en cours, 80 à faire ; 79,68036529680366 %. Ce test de robustesse ne clôt aucune tâche métier : delta officiel +0,00 point.

Bloc 1 uniquement ; Bloc 2 reste fermé ; aucune dépense ni activation de facturation.

## Prochaine action

Récupérer le résultat du workflow complet. En cas d'échec, corriger le test ou le moteur selon la cause démontrée, puis relancer la suite. Si tout passe, poursuivre les tests de robustesse de l'économie et des constructions sous stocks faibles.
