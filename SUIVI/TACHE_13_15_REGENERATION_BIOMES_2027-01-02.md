# Tâche 13/15 — audit de la régénération des biomes

Date de validation : 2 janvier 2027  
Branche : `develop/bloc1-v136`

## Raccordements vérifiés

- La boucle mensuelle appelle `regenerateBiomeStocks` sur la carte du joueur (`actor.map`) et sur les nœuds locaux des factions IA (`actor.localNodes`).
- La récolte d'une expédition est débitée au retour via `resolveExpeditionReturn`, sur le nœud réel de la carte ou du registre local IA.
- La régénération se fait ensuite au rythme mensuel déjà défini et respecte les plafonds de chaque biome.
- Le graphe de routes généré par graine conserve un chemin praticable vers chacun des six biomes de ressources. Le calcul d'itinéraire ne consomme pas le stock : seule l'extraction au retour le fait.

## Tests ajoutés

`biome_resource_regeneration.test.js` couvre désormais :
- les taux de régénération et plafonds des six biomes ;
- la correction des stocks négatifs et la préservation des valeurs non numériques ;
- les nœuds locaux IA ;
- le branchement automatique dans la boucle mensuelle ;
- la séquence réelle extraction joueur puis régénération ;
- la séquence réelle extraction IA puis régénération ;
- l'accessibilité de chaque biome dans le graphe généré et l'absence de débit lors du calcul de route.

## Validation CI

- SHA final : `6b470fb3c09df856796392bd7b36f1343dc81f83`.
- Suite complète #53341703272 : **SUCCESS, 760/760, zéro échec**.
- Régressions ciblées #53341703164 : **SUCCESS, 463/463, zéro échec**.

**Statut : audit de la régénération et de ses raccordements validé.** Aucune valeur de régénération, capacité ou règle d'extraction n'a été modifiée. Les lignes officielles du classeur ne sont pas déclarées clôturées par ce seul audit.