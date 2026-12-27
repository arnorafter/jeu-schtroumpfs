# V368 — provisionner les compagnons lors des retards d'expédition

Date : 27 décembre 2026  
Périmètre : Bloc 1 — Personnages et économie uniquement.

## État réel avant intervention

- Dépôt public : `arnorafter/jeu-schtroumpfs`.
- Branche : `develop/bloc1-v136`.
- Tête vérifiée avant intervention : `e384800ef70d1566d0b8ff8b9755f0704a7be3e9`.
- Suivi V367 et référentiel Bloc 1 relus.
- Dernière suite complète validée : 442/442.

## Défaut constaté

Les provisions animales étaient payées au départ pour la durée estimée de l'itinéraire. Or, un détour décidé après incident ou un ralentissement météo pouvait ajouter un mois de mission. Les animaux en mission étant exclus des charges de soin du village, ce mois supplémentaire n'était pas provisionné.

## Correction

- Ajout dans `engine.js` de `chargeExpeditionAnimalExtension` : calcule le coût du mois supplémentaire selon l'espèce, vérifie les ressources, débite les provisions et met à jour les totaux de mission.
- Les décisions de détour/retour avec délai passent désormais par cette vérification. Si les provisions manquent, le choix retardant est refusé.
- Pour l'IA, si le détour sûr n'est pas finançable, elle choisit l'option sans délai plutôt que de créer un déficit.
- Dans `index.html`, le retard météo du joueur ne prolonge la mission qu'après réservation de la ration animale supplémentaire. Si les ressources manquent, l'échéance initiale est conservée et l'événement est inscrit au journal.
- Aucun tarif alimentaire ni coefficient économique n'a été changé.

## Tests ajoutés

- Un détour facture un mois supplémentaire au bon tarif de l'espèce.
- Un détour retardant est refusé sans mutation si les provisions sont insuffisantes.
- Une mission sans compagnon ne paie pas de ration animale.
- Le cas IA sans provisions choisit de poursuivre sans délai.
- Le retard météo du joueur vérifie le provisionnement avant d'augmenter la durée.

## Validation finale — commit exact

Commit testé : `129ee2a063c254390736e7be288777472a7541e7`. Les journaux GitHub confirment le checkout de ce SHA pour chaque validation.

- Suite complète [#52135313424](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52135313424) : SUCCESS, **447/447**, 0 échec, 0 ignoré.
- Provisions expéditions [#52135313499](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52135313499) : SUCCESS, **42/42**, 0 échec, 0 ignoré.
- Régressions affectations/repos [#52135313447](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52135313447) : SUCCESS, **263/263**, 0 échec, 0 ignoré.
- Identité mensuelle [#52135313533](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52135313533) : SUCCESS, **75/75**, 0 échec, 0 ignoré.

## Fichiers modifiés

- `engine.js`
- `index.html`
- `animal_mission_lifecycle.test.js`
- `player_expedition_launch_contract.test.js`
- `SUIVI/LIVRAISON_BLOC1_V368_2026-12-27.md`
- `SUIVI/AVANCEMENT_HORAIRE.md`

## Avancement et garde-fous

- Pourcentage officiel du Bloc 1 inchangé : ce correctif de cohérence ne clôt pas à lui seul une tâche métier du référentiel.
- Bloc 2 non commencé.
- Paramètres et tarifs économiques gelés conservés.
- Aucune dépense ni modification de facturation.

## Suite

Poursuivre l'audit du cycle complet des expéditions pour les trois factions : durée estimée, retards météo, incidents répétés, provisions et libération du compagnon au retour.
