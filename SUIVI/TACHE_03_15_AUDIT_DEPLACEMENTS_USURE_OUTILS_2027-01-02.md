# Tâche 3/15 — Déplacements et usure des outils : écart constaté

Date : 2027-01-02  
Branche : develop/bloc1-v136

## Audit du code réel

- Les routes disposent d'une distance, d'une durée estimée et d'un risque ; la météo peut modifier la durée.
- Le moteur applique les conséquences de voyage (détour, fatigue, blessure), mais l'audit de `engine.js` ne trouve aucun débit d'outils lié à la distance ou au déroulement d'une mission.
- Les outils sont produits par l'atelier et stockés dans `actor.tools`. L'interface les affiche, mais aucun coût d'usure de déplacement n'est raccordé au cycle des missions.
- Les coûts de nourriture de mission existent, mais ils ne constituent pas un coût matériel de déplacement.

## Décision

Tâche non clôturée : il manque une règle économique explicite et vérifiable pour convertir le déplacement en consommation d'outils. Je n'ai pas inventé de coefficient (par kilomètre, par étape ou par mois), car cela modifierait l'équilibre économique sans règle validée. La prochaine modification doit définir un barème simple, puis le débiter une seule fois au lancement / à l'avancement de la mission, avec tests couvrant aller-retour, météo, échec et sauvegarde.

Aucun changement de gameplay n'est introduit par ce constat.
