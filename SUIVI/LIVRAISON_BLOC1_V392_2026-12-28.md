# V392 — correction des assertions de production mensuelle — 28 décembre 2026

## Continuité et validation précédente
- Branche publiée : `develop/bloc1-v136`. Tête au démarrage : `758f334a2f774881d59104b36d53705f37203e01`.
- V391 a normalisé le mois de production dans `engine.js` afin que les index calendaires entiers soient ramenés à 0–11 avant le calcul saisonnier.
- Le premier workflow de régressions #52243184572 a révélé deux assertions incorrectes dans les nouveaux tests : elles demandaient `gatheredFoodProd`, variable interne non exposée par le résultat public de `monthly()`. Le moteur retournait correctement `foodProd` et `gardenFoodProd`.
- Le défaut était dans le contrat des tests, pas dans la production calculée. Les assertions ont été corrigées pour vérifier le résultat public `foodProd`.

## Correction publiée
- Fichier modifié : `monthly_building_economy_contract.test.js`.
- Commit correctif : `ac75bb067af923dbeb1acee6c09bacc9db073205`.
- Les tests gardent la couverture du mois 12 (printemps), du mois -1 (hiver), et des spécialités des Amazones et du peuple noir.
- Le correctif ne change ni l'API du moteur, ni les rendements, ni les coûts, ni les règles de faction.

## Validation relancée
- Suite complète #52243280894 : `queued` lors de la rédaction, SHA attendu `ac75bb067af923dbeb1acee6c09bacc9db073205`.
- Régressions affectations/repos #52243280881 : `queued`, même SHA attendu.
- La première exécution de régressions #52243184572 avait 268/270 réussis ; ses deux échecs étaient les assertions internes décrites ci-dessus.
- Les journaux du nouveau commit et le statut terminal restent à relever. Aucun résultat final n'est revendiqué à ce stade.

## Périmètre
Bloc 1 uniquement. Bloc 2 non commencé. Règles économiques validées et pourcentage officiel inchangés. Aucune dépense ni modification de facturation.

## Prochaine priorité
Après validation verte, poursuivre les tests runtime du parcours joueur affectation réelle → production mensuelle → chantier → sauvegarde/reprise.
