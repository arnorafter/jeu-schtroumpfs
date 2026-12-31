# Livraison Bloc 1 — V496 — arrivée différée après construction IA d'une maison

Date : 31 décembre 2026

## Travail effectué

Ajout du test d'intégration `population_arrival_after_ai_house.test.js`. Il vérifie le parcours complet suivant pour une faction IA :

1. Le village atteint 16 habitants pour 8 maisons ; l'arrivée du mois 24 est mise en attente faute de logement.
2. L'IA lance une maison champignon avec le contrat existant : 8 bois, 4 fibres, 2 mois et 2 bâtisseurs.
3. L'allocation IA et le moteur mensuel sont exécutés pendant les deux mois de chantier ; la maison n'est achevée que lorsque les deux bâtisseurs actifs sont disponibles.
4. La capacité passe de 16 à 18 places, puis l'arrivée en attente est accueillie au mois suivant.
5. Les identités, le compteur de population et le drapeau d'attente sont vérifiés.

Ce test relie concrètement les mécanismes V492/V495 (construction autonome et croissance démographique) sans introduire de règle ou de coefficient supplémentaire.

## Fichier modifié

- Nouveau : `population_arrival_after_ai_house.test.js`
- Commit : `ad6ca653715376a3059fcdf373323c5d5ed58e20`

## Validation

- Workflow GitHub Actions : [run #52931593238](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52931593238)
- SHA exact soumis au workflow : `ad6ca653715376a3059fcdf373323c5d5ed58e20`
- Dernier contrôle : job `full-node-test-suite` en cours ; aucun résultat PASS global revendiqué à ce stade.
- Le test local n'a pas été exécuté ; le workflow existant utilise Node.js 22 sur GitHub.

## Progression et périmètre

- Progression officielle : delta **+0** ; aucune tâche du classeur n'est reclassée sur la seule base de ce test.
- Bloc 1 uniquement ; Bloc 2 non commencé.
- Aucun changement des coûts ou durées validés, des coefficients économiques ou des règles d'affectation.
- Aucune dépense, facturation ou modification des paramètres de paiement.

## Suite

Lire le journal final du run #52931593238. Si une assertion échoue, corriger le test ou le code selon la cause démontrée et relancer la suite sur le nouveau SHA. Après validation, étendre la campagne à la construction de logements au fil de la croissance et à la soutenabilité des ressources sur plusieurs décennies.
