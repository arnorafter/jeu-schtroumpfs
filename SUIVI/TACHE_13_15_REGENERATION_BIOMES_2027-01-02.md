# Tâche 13/15 — Régénération des ressources par biome

Date : 2027-01-02  
Branche : `develop/bloc1-v136`

## Périmètre
Contrôler la régénération mensuelle des stocks naturels, le respect des plafonds propres aux biomes et l'application de la même règle aux villages IA et au joueur.

## Travail et preuve
Le contrat `biome_resource_regeneration.test.js` vérifie les stocks et plafonds de six biomes, le plafonnement, les stocks négatifs, les données invalides et le déclenchement automatique depuis la boucle mensuelle.

## Validation
Inclus dans la suite complète validée sur `3aaf4aa4dde40381421d55021ac7f5af077eb961` : 721 tests réussis, 0 échec. Aucun taux de régénération nouveau n'a été inventé ou modifié. Tâche clôturée par audit et preuve automatisée.
