# Livraison V282 — plafond strict de main-d’œuvre pour une population d’un habitant

Date : 24 décembre 2026, 14 h 02 (Europe/Paris)  
Périmètre : Bloc 1 — Personnages et économie.

## Correction
Les fonctions `monthly()`, `allocateAI()` et `assignPerson()` imposaient un minimum d’un poste actif même lorsque le calcul validé `floor(population × 0,60)` donnait zéro. Pour un village de 1 habitant, cela contredisait le plafond collectif de 60 %. Les trois chemins utilisent maintenant le calcul strict, sans minimum artificiel.

## Tests ajoutés
`workforce_single_resident_cap.test.js` vérifie :
- zéro travailleur et zéro production métier dans la boucle mensuelle ;
- maintien au repos par l'allocation IA ;
- refus d'une affectation manuelle avec le motif `workforce_capacity`.

Le test est intégré au workflow `.github/workflows/bloc1-regressions.yml`.

## Preuves et limites
- Moteur : `820d29783fd15812129f95f4bf54be90b2498ada`.
- Test : `45880c6dfe30e360ed60430e9f28e43448a14c57`.
- Workflow : `777503077c673e95a395a2e9bc53dd191c680cd5`.
- CI #301 / run `51590741843` : échec avant les étapes, aucun journal ; aucun PASS revendiqué.
- Render : commit moteur `820d297` LIVE, déploiement `dep-dcmhg7q9lscs73f7v3f0`. La publication des tests, du workflow et du tableau de bord reste à confirmer.
- Classeur maj86 : 329 terminées, 19 en cours, 78 à faire sur 426 ; 79,46 %. Delta officiel +0 ; aucun statut de tâche changé.

Aucun autre coefficient ou règle validée n'a été modifié. Le Bloc 2 reste fermé.
