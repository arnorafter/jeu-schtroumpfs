# Livraison V471 — libération des compagnons au retour des expéditions IA historiques
Date : 30 décembre 2026

## État initial
- Branche : `develop/bloc1-v136`, reprise après V470.
- HEAD de départ : `f546b837d0493383f520fa1dba877999f865c826`.
- Journal `SUIVI/AVANCEMENT_HORAIRE.md` et référentiel `SUIVI/REFERENTIEL_PERIMETRE_BLOC1.md` relus.
- `SUIVI/CONTINUITE.md` absent (404), sans création artificielle.
- Périmètre strict : Bloc 1 — Personnages et économie.

## Anomalie reproduite
Dans `advanceAIMissions()`, au retour normal d'une expédition IA, le compagnon n'était libéré que si `mission.animalId` était présent. Une ancienne sauvegarde pouvait avoir perdu ce pointeur tout en conservant la réservation inverse `animal.missionId`. La mission se terminait, le résident revenait, mais l'animal restait réservé et indisponible indéfiniment.

## Test de régression rouge
- Fichier : `animal_mission_lifecycle.test.js`.
- Commit du test seul : `2014c737e37a27124d4e1056de1093ee2271fdb5`.
- Le test vérifie un retour sans récompense (mission en retraite), la libération de l'habitant, la libération de l'animal unique, l'application unique des 12 points de fatigue, la disponibilité, la suppression de mission et le compteur de retours.
- Le workflow provisions #52770527824 a reproduit l'échec attendu : l'animal gardait `missionId = M-legacy-return` au lieu d'être libéré. Les workflows de test sur ce commit étaient donc volontairement rouges ; ce n'est pas le résultat final.

## Correction moteur
Dans le bloc de retour d'`advanceAIMissions()`, remplacer l'appel conditionnel direct par :
`releaseMissionAnimal(actor,m.id,m.animalId??null)`.
- Si `animalId` est connu, le helper délègue à la libération avec vérification d'identité et de propriété.
- Si le pointeur est absent, il retrouve une seule réservation historique liée à la mission.
- Si plusieurs animaux correspondent ou si la réservation est ambiguë, aucun animal n'est libéré arbitrairement.
- Le helper est appelé avant le retrait de la mission de `actor.missions`, ce qui lui permet de vérifier l'unicité de la mission.
- Les retours modernes avec `animalId` explicite conservent leur chemin de validation existant.
- Aucun coût, provision, récompense, seuil, coefficient ou règle de progression n'a été changé.

## Fichiers et commits
- `animal_mission_lifecycle.test.js` : commit `2014c737e37a27124d4e1056de1093ee2271fdb5`, blob `ca6cf0128837c862947e4719ba3d63a4799fb354`.
- `engine.js` : commit final testé `8b586c7f1a0b0ed380da4a8dc8deb6dee40e38d5`, blob `2b3242e5627643038844930d136eb175da0189cb`.

## Validation GitHub Actions sur le SHA final exact `8b586c7f1a0b0ed380da4a8dc8deb6dee40e38d5`
Six workflows SUCCESS ; les métadonnées confirment tous le SHA exact, les journaux confirment le checkout, l'exécution et zéro échec.

| Workflow | Run | Résultat |
|---|---:|---:|
| Suite complète | 52770625955 | 617/617 |
| Régressions Bloc 1 | 52770625836 | 393/393 |
| Identité animale | 52770625750 | 26/26 |
| Provisions animales en expédition | 52770625925 | 53/53 |
| Identité mensuelle | 52770625915 | 85/85 |
| Recherche active | 52770625770 | 26/26 |

La suite complète a utilisé Node.js 22. Le workflow mensuel a utilisé Node.js 20. Tous les jobs sont terminés en SUCCESS avec `# fail 0`.

## Avancement et limites
- Bloc 1 uniquement ; Bloc 2 non commencé.
- Pourcentage officiel inchangé : correction de robustesse et test de compatibilité historique, sans clôture d'une tâche métier complète du classeur.
- Aucun paiement, dépense ou activation de facturation. Aucune modification des paramètres de paiement ou des automatisations.

## Prochain travail
Poursuivre la vérification des retours et annulations joueur/IA, notamment les missions de sauvetage et la cohérence des réservations après sauvegarde/rechargement. Comparer les chemins historiques et modernes sans changer les règles métier validées.
