# V318 — récupération après collision d’identité animale

Date : 27 décembre 2026  
Périmètre : Bloc 1 — Personnages et économie uniquement.

## État réel au démarrage

- Dépôt public : `arnorafter/jeu-schtroumpfs`.
- Branche de travail : `develop/bloc1-v136`.
- Tête avant cette livraison : `5bd5107858c6d6ccac8f512c79aef8e8dbb053ea`.
- La branche par défaut du dépôt est `main` ; elle n'est pas la branche de travail. Aucun changement n'y est effectué.
- Le dernier suivi métier disponible reste V317. Il indique 438 tâches, 340 terminées, 18 en cours, 80 à faire, soit 79,68036529680366 %. Aucun statut métier n'est clôturé ici : delta officiel +0,00 point.

## Travail effectué

Ajout d'un scénario dans `animal_identity_cross_alias_care.test.js` :
- deux animaux partageant un alias historique sont mis en quarantaine ;
- après suppression du doublon, le cycle de soins suivant doit effacer le marqueur de conflit ;
- l'animal restant doit redevenir disponible, recevoir sa ration normale et retrouver l'évolution attendue de confiance.

Aucun changement moteur ni modification des règles ou coefficients validés.

## Validation

- Commit du test : `063a572a1de876066734f1b32ae7314499f76a9d`.
- Workflow GitHub Actions « Bloc 1 — full repository test suite » : run [52130627895](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52130627895).
- Le workflow a bien récupéré le commit exact `063a572a1de876066734f1b32ae7314499f76a9d`, installé Node.js 22 et commencé l'exécution de tous les fichiers `*.test.js`.
- À l'heure de rédaction, le job `full-node-test-suite` est encore **in_progress**. Aucun résultat PASS/FAIL final n'est revendiqué. La clôture de cette vérification reste en attente des journaux et du statut final.

## Fichiers modifiés

- `animal_identity_cross_alias_care.test.js` — nouveau test de récupération après résolution d'une collision d'identité.

## Suivi et prochaine action

- Pourcentage officiel inchangé ; aucune tâche du classeur n'est déclarée terminée sur la seule base de ce test.
- Attendre et vérifier le statut final du run 52130627895 et son journal complet.
- Si le test passe, poursuivre l'audit ciblé de l'imputation mensuelle des coûts d'animaux et des charges d'exploitation des bâtiments, comme demandé par le référentiel Bloc 1.
- Bloc 2 reste fermé. Aucune dépense, facturation ou modification de paiement.
