# V520 — correction du fixture de condition des maisons et validation CI

Date : 2 janvier 2027  
Branche : `develop/bloc1-v136`  
Commit applicatif testé : `f7ed55dea8d7870837690df5e999d6583323b31d`

## Travail concret

La suite complète sur le commit précédent avait révélé un seul échec dans `monthly_building_economy_contract.test.js` : le scénario « monthly initialization creates full condition records for constructed buildings in all factions » attendait `house: 100` alors que son fixture ne déclarait aucune maison (`houses` absent).

Correction du jeu de données du test : ajout de `houses: 1` dans le fixture concerné. Le moteur et les règles de condition des bâtiments n'ont pas été modifiés.

## Validation GitHub Actions

Les deux workflows ont terminé en SUCCESS sur le même SHA exact `f7ed55dea8d7870837690df5e999d6583323b31d` :

- Suite complète #53284701893 : **713/713 tests réussis, 0 échec** ; 154 fichiers de test découverts. Le journal confirme le checkout du SHA exact et Node.js 22.
- Régressions affectations/repos #53284701956 : **432/432 tests réussis, 0 échec**.

Les journaux des deux jobs ont été relus. La suite ciblée des 11 tests de sauvetage IA a également réussi dans le job complet (11/11).

## Fichier modifié

- `monthly_building_economy_contract.test.js` — fixture corrigé, assertion métier inchangée.

## Avancement et limites

Delta métier : **+0**. Cette correction répare le test de validation ; elle ne clôture pas une tâche métier supplémentaire et ne justifie aucun changement de pourcentage. Les règles économiques, coefficients et priorités de production/construction restent inchangés.

Bloc 1 uniquement ; Bloc 2 non commencé. Aucune dépense, activation de facturation ou modification des paramètres de paiement.

## Prochain travail

Reprendre la prochaine tâche métier restante du noyau Bloc 1 et ne la déclarer terminée qu'après preuve fonctionnelle et CI verte sur le SHA exact.
