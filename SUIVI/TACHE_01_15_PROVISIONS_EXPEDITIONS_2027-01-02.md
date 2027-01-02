# Tâche 1/15 — Provisions des expéditions

Statut : terminée après audit du code et des tests existants.

## Vérifications réalisées

- Au lancement d'une expédition joueur, le trajet est validé avant tout débit de provisions.
- Les provisions de l'équipe et celles du compagnon sont prépayées pour la durée estimée ; le total et la part animale sont enregistrés dans la mission.
- Si la réservation du compagnon échoue, la mission et les réservations d'équipe sont annulées et l'intégralité des provisions est remboursée.
- Une prolongation météo ne rallonge la mission qu'après validation et débit de la ration animale supplémentaire.
- Les retours, retraits et annulations libèrent le compagnon en vérifiant l'identifiant de la mission.
- Les registres de provisions invalides, les réservations incohérentes, les identités animales ambiguës et les soldes alimentaires invalides sont refusés sans débit partiel.

## Couverture de tests déjà présente

- `player_expedition_launch_contract.test.js` : validation du trajet, prépaiement complet, remboursement sur échec de réservation, message de coût et ration animale, prolongation météo et libération à la fin/annulation.
- `animal_mission_provision_identity_guard.test.js` : intégrité des identités, réservation, durée et soldes.
- `animal_mission_lifecycle.test.js` : cycle de mission, décisions, sauvegarde/reprise, retour et libération.
- Le workflow `.github/workflows/animal-mission-provisions.yml` exécute les tests du cycle animal, du lancement joueur et du soin mensuel sur Node 22.

## Conclusion

Aucune nouvelle règle n'a été ajoutée : le comportement attendu est déjà raccordé au jeu et couvert par les tests dédiés. La tâche est clôturée sur la base de cette couverture existante. Le dernier passage CI dédié n'a pas pu être relu dans cette vérification ; ne pas présenter cette clôture comme une nouvelle exécution CI.
