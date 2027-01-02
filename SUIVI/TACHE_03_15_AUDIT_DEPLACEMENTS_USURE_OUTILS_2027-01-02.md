# Tâche 3/15 — Coûts de déplacement et usure des outils

Date : 2027-01-02  
Branche : develop/bloc1-v136

## Barème validé et implémenté

- **1 outil par tranche de 10 unités de distance aller-retour**, arrondi à l'entier supérieur.
- Minimum : **1 outil par expédition** dès lors que la distance est positive.
- La distance enregistrée par le graphe est celle de l'aller ; le calcul la double pour couvrir l'aller-retour.
- Le coût est débité une seule fois au lancement, aussi bien pour le joueur que pour les factions IA.
- Le coût est enregistré dans `mission.toolCost`.
- Une mission interrompue ou un repli ne rembourse pas l'usure : le matériel a déjà servi au trajet.
- Si le stock d'outils est insuffisant, l'expédition ne part pas. En cas d'échec de réservation de l'animal, le débit est annulé et remboursé.
- Les ralentissements météo ne créent pas un second débit : ils modifient la durée, pas la distance de l'itinéraire retenu.

## Intégration et tests ajoutés

- `engine.js` : helper partagé `expeditionToolCost`, contrôle et débit pour les missions IA, enregistrement du coût et remboursement en cas d'échec de réservation.
- `index.html` : contrôle du stock et débit au lancement des expéditions joueur, avec remboursement si la réservation du compagnon échoue.
- `expedition_tool_wear.test.js` : tests du barème, des distances invalides, et du raccordement joueur/IA.

## Validation

Tâche clôturée sur l'implémentation et l'ajout des tests. Les tests n'ont pas été exécutés dans cette session : aucune exécution GitHub Actions n'est apparue pour les commits concernés. Aucun résultat CI vert n'est donc revendiqué.
