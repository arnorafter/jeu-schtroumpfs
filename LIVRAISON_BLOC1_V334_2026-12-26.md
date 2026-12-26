# Livraison V334 — préparation vérifiable du résolveur de sauvetage

Date : 26 décembre 2026.
Périmètre : Bloc 1 — Personnages et économie.

## Travail effectué
- Ajout de `buildRescueAssessment` dans `engine.js`.
- La fonction valide l'état de la mission, la présence du captif et les réservations des éclaireurs.
- Elle rassemble les compétences générales et spécialisées, la fatigue, la santé, le choix tactique, la sécurité adverse, l'animal assigné et les éléments de préparation.
- Elle renvoie les données manquantes au lieu de les remplacer par des valeurs supposées.
- Elle ne calcule volontairement aucune probabilité et ne modifie aucun état de partie : les coefficients de sauvetage restent non validés dans Maj70.

## Tests ajoutés
`prisoner_rescue_assessment.test.js` : quatre scénarios couvrent le relevé des facteurs, l'état prématuré, le captif absent et la réservation d'équipe incohérente.

## Fichiers modifiés
- `engine.js`
- `prisoner_rescue_assessment.test.js`
- `SUIVI/AVANCEMENT_HORAIRE.md`

## Validation
Suite complète GitHub Actions sur le commit exact `c9c72626916f928cd77c28d6a5bed1cec50e96e2` : [run #51991014888](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51991014888) — **370 tests réussis, 0 échec, 0 ignoré**. Les workflows ciblés animaux, identité animale et recherche active ont également terminé en succès sur le même commit.

## Gouvernance
- Aucune tâche du classeur n'est clôturée par cette livraison.
- Aucun pourcentage officiel n'est modifié.
- Bloc 1 uniquement ; Bloc 2 reste fermé.
- Aucun coût, paramètre de paiement ou service payant modifié.

## Prochaine étape
Raccorder l'évaluation commune au calcul de résultat, une fois les coefficients validés, puis appliquer le même résolveur aux factions IA.
