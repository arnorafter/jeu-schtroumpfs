# Livraison V279 — contrats de l'économie mensuelle des bâtiments

Date : 24 décembre 2026
Périmètre : Bloc 1 uniquement.

## Audit ciblé

La relecture du moteur confirme que :
- les coûts d'entretien des maisons et bâtiments sont calculés par `maintenance(actor)` ;
- les coûts bois/fibres sont déduits dans `monthly()` ;
- les services de cuisine, entrepôt, atelier, infirmerie et garde dépendent de l'affectation effective d'un habitant ;
- les effets de ces services sont appliqués à la boucle mensuelle (moral, capacité de stockage, outils, soins et sécurité).

Aucune règle économique, aucun coefficient et aucune valeur de service n'ont été modifiés.

## Tests ajoutés

Nouveau fichier `monthly_building_economy_contract.test.js` :
1. vérification des coefficients d'entretien bois/fibres pour maisons et bâtiments ;
2. vérification que l'entretien est déduit une seule fois dans la production mensuelle ;
3. vérification de la couverture et des effets des cinq services lorsqu'ils sont pourvus en personnel.

Le test est rattaché à `.github/workflows/bloc1-regressions.yml` (déclenchement sur changement du fichier et inclusion dans la commande Node de régression).

## Validation

- Le workflow global déclenché sur le commit `d891e4aa15f1ed9c78ff1ab3ac56c495344fedaa` s'est terminé en échec avant la première étape ; aucune sortie de test ni journal téléchargeable n'est disponible. Le test reste non validé.
- Les workflows précédents terminent en échec avant leurs premières étapes, sans logs téléchargeables. Aucun PASS n'est revendiqué tant qu'une exécution effective du runner n'est pas disponible.
- Aucun déploiement Render LIVE n'est revendiqué.

## Avancement

- Progression officielle : +0 point ; aucune tâche du classeur clôturée.
- Aucun taux global ou taux officiel Bloc 1 recalculé.
- Bloc 1 reste ouvert ; Bloc 2 reste fermé.
