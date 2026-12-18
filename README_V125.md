# La Forêt Schtroumpfante — Prototype V3.46 (V125)

Cette livraison poursuit exclusivement le Bloc 1 — Personnages et économie.

Correction principale : les réservations d'expédition respectent désormais le plafond de travail commun de 60 %, y compris lorsque des habitants sont déjà en mission. L'interface limite aussi l'équipe aux places disponibles. Les réservations sont refusées sans mutation partielle ni dépense de provisions.

## Lancer les tests

Depuis ce dossier, avec Node.js :

```bash
node --test *.test.js
```

Résultat V125 : 136 tests PASS, 0 FAIL, 0 skipped.

## Règles gelées

- Plafond de travail mensuel : 60 %.
- Schtroumpfs noirs : +8 % bois et +6 % fibres.
- Aucun bonus fixe +0,40.
- Bloc 2 non commencé avant clôture réelle du Bloc 1.

Les coefficients expérimentaux de compétences, fatigue, maladies et rendements restent provisoires.
