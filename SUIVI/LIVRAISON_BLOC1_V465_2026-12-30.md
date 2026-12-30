# Livraison Bloc 1 — V465 : contrat de financement de l'infirmerie

Date : 30 décembre 2026  
Branche : `develop/bloc1-v136`

## Travail réalisé
- Renforcement du contrat `infirmary_medicine_funding_contract.test.js`.
- Comparaison de deux villages avec la même capacité de soins et des stocks de médecine initiaux différents (0,05 et 1).
- Vérification que les deux financent le même traitement complet (dose 0,045) et conservent le même effet sur la progression de la maladie.
- Aucun changement moteur, coefficient, coût ou règle de jeu.

## Corrections pendant la validation
- Le premier scénario exploratoire comparait des compétences de soigneur différentes. La CI a montré que la compétence modifie également la couverture de service (0,043 au lieu de 0,045) : l'hypothèse était invalide.
- Le scénario a été remplacé par une comparaison des réserves de médecine, sans modifier la compétence ni la capacité de service.

## Commits
- Premier essai rouge : `1f9d3181d48d6a3305817c59200e920501d36f4e`.
- Correction du scénario : `dba1e35ec22ce091ea9588ae9f0c47a4f55298ca`.

## Validation sur le SHA exact corrigé
- Régressions Bloc 1 : run [#52740155548](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52740155548), job `163231057946`, **SUCCESS — 378/378, 0 échec**.
- Suite complète : run [#52740155555](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52740155555), job `163231058181`, **SUCCESS — 601/601, 0 échec**.
- Les journaux des deux jobs ont été récupérés ; checkout et Node.js 22 confirmés.

## Périmètre et suivi
Bloc 1 uniquement. Bloc 2 non commencé. Pourcentage officiel inchangé. Aucun frais, activation de facturation ou paramètre de paiement modifié.

## Prochain travail
Poursuivre les contrats de cohérence entre service d'infirmerie, coûts médicaux et cycle économique mensuel, sans modifier les règles validées.
