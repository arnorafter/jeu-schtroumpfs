# Livraison V523 — validation des tâches 9 à 14

Date : 2 janvier 2027  
Branche : `develop/bloc1-v136`

## Tâches 9 à 11 — preuves d'intégration

- **Tâche 9 — fatigue, compétences et traits :** la charge mensuelle active est modulée par l'efficacité individuelle par métier, normalisée sur un résident neutre de niveau 1 et bornée entre 0,8 et 1,2. Les contrats couvrent les traits favorables/défavorables, le chercheur et le repos forcé. Règles de mission et plafond de 60 % préservés.
- **Tâche 10 — animaux, soins et recherche :** le coût alimentaire des animaux, leur exclusion du repas villageois lorsqu'ils sont en mission, le poste de soigneur et la progression d'un projet actif sont couverts.
- **Tâche 11 — simulation intégrée :** `bloc1_integrated_50_year_economy_contract.test.js` exécute 600 mois pour chacune des trois factions, contrôle les ressources, santé, fatigue, main-d'œuvre, intégrité des réservations, bâtiments, soins, recherche, réparations et sauvegarde/reprise.

## Tâche 12 — audit des spécialisations

Les trois factions ont des profils distincts et les compétences déjà sauvegardées ne sont pas écrasées. Sur 12 graines appariées et 600 mois :
- Bleus : gain moyen de production de 1,45 % (plage 1,37–1,52 %).
- Noirs : 1,88 % (plage 1,88–1,88 %).
- Amazones : 1,52 % (plage 1,47–1,59 %).

Ces gains démontrent un effet spécialisé face à une base neutralisée, mais ne constituent pas une preuve d'équilibre inter-factions. Aucun bonus de compensation n'est inventé.

## Tâche 13 — régénération des biomes

Le cycle mensuel régénère les stocks de la carte joueur et les nœuds locaux IA. L'extraction au retour d'expédition consomme le stock du nœud réel ; la régénération mensuelle le restaure ensuite selon le taux et le plafond existants. Les routes générées conservent un chemin vers chacun des six biomes. Le calcul d'itinéraire ne consomme pas de ressources.

## Tâche 14 — recettes et entretien des bâtiments

Le registre partagé joueur/IA conserve cinq recettes constructibles. Tests complémentaires sur l'entretien de chacune des sept catégories (maisons, potager, cuisine, entrepôt, atelier, infirmerie, tour) et sur les coûts proportionnels de réparation des cinq bâtiments disposant d'une recette. Aucune recette n'a été ajoutée pour cuisine ou entrepôt.

## Validation CI

Sur le SHA applicatif `6b470fb3c09df856796392bd7b36f1343dc81f83` :
- Suite complète #53341703272 : **SUCCESS, 760/760, zéro échec**.
- Régressions ciblées #53341703164 : **SUCCESS, 463/463, zéro échec**.

Les fichiers de tâches 9 à 15 et le suivi horaire V522/V523 ont été actualisés. Aucun pourcentage global n'a été modifié. La validation automatisée ne vaut pas clôture automatique des lignes métier du classeur. Bloc 2 non commencé.
