# Audit moteur — bâtiments, production et recherche — V239

Date : 23 décembre 2026
Périmètre : Bloc 1 exclusivement.
Base de code auditée : commit `1a7ec64543503dddac7294d86cbec3c1c3b2a4b8` (moteur `engine.js`).
Référence de livraison précédente : V238 / classeur V92.
Cet audit est un relevé technique, pas une clôture de tâche ni une validation d'équilibrage.

## Constats vérifiés dans le moteur

| Bâtiment / système | Comportement actuellement codé | État |
|---|---|---|
| Potager (`garden`) | Coût d'entretien en bois. La production alimentaire mensuelle est calculée à partir des jardiniers et cueilleurs, sans lecture de `buildings.garden`. | Effet annoncé dans l'interface mais absent du calcul de production. |
| Cuisine (`kitchen`) | Un cuisinier affecté génère une couverture de service ; le moral reçoit `0,7 × couverture` par mois. | Effet opérationnel présent. |
| Entrepôt (`warehouse`) | Capacité de nourriture +30 par niveau ; le responsable ajoute jusqu'à +15 selon la couverture. Capacités bois/fibres/médicaments également liées au niveau. | Effet de stockage présent ; à vérifier sur l'ensemble des ressources et factions. |
| Atelier (`workshop`) | Couverture artisanale ; production d'outils = `0,25 × couverture` par mois. | Effet productif présent pour toute faction passant par `monthly`. |
| Infirmerie (`infirmary`) | Consomme des médicaments selon la couverture et accélère la récupération du village et d'un patient éligible. | Service présent ; le test V238 couvre les trois factions. |
| Tour de guet (`watch`) | La couverture du garde réduit certaines pertes lors d'une menace ; le seuil actuel est une couverture strictement supérieure à 0,5. | Effet défensif présent ; pas une réparation de bâtiment. |

## Recherche

Le moteur incrémente actuellement `actor.knowledge` uniquement lorsque `faction === 'blue'`, avec `eff.builder × 0,25`. Les factions noire et filles n'accumulent donc aucune connaissance via cette ligne. Aucun bâtiment de recherche distinct ni boucle de recherche technologique commune aux trois factions n'a été identifié dans le chemin mensuel audité.

## Dégradation et réparation

La fonction `maintenance(actor)` prélève des ressources d'entretien selon les bâtiments et les maisons. Elle ne suit pas l'état, l'usure, la durabilité ou les dégâts d'un bâtiment. Aucun cycle mensuel de dégradation/réparation n'est présent dans les fonctions auditées. L'entretien de ressources ne doit donc pas être confondu avec une dégradation réelle.

## Ordre de travail recommandé — sans changement de coefficient non validé

1. Raccorder un effet réel au potager, cohérent avec sa description d'interface, après validation de la règle et de son amplitude.
2. Définir le modèle de recherche des trois factions : mêmes règles ou spécialisations distinctes ; ne pas recopier automatiquement le bonus bleu.
3. Étendre les tests comparatifs de production et de recherche aux trois factions, en séparant effets de bâtiment, affectation du personnel et bonus de faction.
4. Concevoir ensuite la dégradation/réparation : états, déclencheurs, coûts, durée, main-d'œuvre et conséquences ; aucune valeur numérique n'est inventée dans cet audit.

## Référence V238 conservée

La campagne V238 reste une validation des services déjà implémentés : 36 trajectoires de 50 ans, 21 600 mois-village, 155/155 tests PASS selon le relevé V238. Elle ne démontre pas les effets productifs/recherche de tous les bâtiments et factions. Le classeur V92 reste à 336 terminées, 20 en cours, 72 à faire, 428 tâches, soit 80,84 % pondérés. Aucune tâche n'est clôturée par le présent audit.

Bloc 2 : non commencé.
