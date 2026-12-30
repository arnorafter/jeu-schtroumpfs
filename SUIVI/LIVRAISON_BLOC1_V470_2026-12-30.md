# Livraison V470 — annulation sûre d'une expédition IA à équipe corrompue
Date : 30 décembre 2026

## État initial
- Branche publiée : `develop/bloc1-v136`.
- HEAD avant publication du suivi : `85d336669f167e7e7d513fea7d80ae1e126827a1`.
- Journal horaire et référentiel `SUIVI/REFERENTIEL_PERIMETRE_BLOC1.md` relus.
- `SUIVI/CONTINUITE.md` absent (404), sans création d'un fichier fictif.
- Périmètre strict : Bloc 1 — Personnages et économie.

## Anomalie reproduite
Lorsqu'une expédition IA est annulée parce que `mission.team` est mal formé, `missionTeamIndexes()` renvoie une liste vide. Le chemin d'annulation ne libérait alors pas les habitants pourtant encore marqués par `missionId`. Les compagnons des anciennes sauvegardes pouvaient également rester réservés si la mission avait perdu son pointeur `animalId`.

## Correction moteur
Dans `advanceAIMissions()`, le chemin `invalid_mission_team` :
- libère les réservations de tous les habitants dont `missionId` correspond exactement à la mission annulée, au lieu de s'appuyer sur les indices devenus inutilisables de l'équipe corrompue ;
- appelle `releaseMissionAnimal(actor, mission.id, mission.animalId ?? null)` afin de libérer un compagnon historique uniquement si son identité est unique ;
- conserve les compagnons en cas d'identité ambiguë ;
- conserve l'annulation sans récompense, le cooldown et le motif existants.

Aucun coût, seuil, coefficient, provision ou règle nominale de mission n'a été modifié.

## Tests ajoutés
Fichier : `animal_mission_lifecycle.test.js`
1. Équipe mal formée + habitant et compagnon réservés + pointeur animal absent : les deux réservations sont libérées, la fatigue normale du compagnon est appliquée, aucune récompense n'est versée, l'audit d'intégrité est propre.
2. Deux compagnons orphelins portant la même réservation de mission : aucun compagnon n'est choisi arbitrairement ; les deux réservations animales sont conservées.

## Fichiers et commits
- `animal_mission_lifecycle.test.js` : commit `709b7ac55f423295e191dd5c771bd7c5e100e586`, blob `daf0802d9e8264170ffc7ae325c65228804f200d`.
- `engine.js` : commit final du code `85d336669f167e7e7d513fea7d80ae1e126827a1`, blob `37f9b42a41caa9edb39ef05208e2d7aafae77896`.

## Validation GitHub Actions — SHA exact `85d336669f167e7e7d513fea7d80ae1e126827a1`
Tous les six workflows sont terminés en SUCCESS. Les métadonnées des runs confirment le SHA exact ; les journaux confirment le checkout, l'exécution Node et zéro échec.

| Workflow | Run | Résultat |
|---|---:|---:|
| Suite complète | 52760577145 | 615/615 |
| Régressions Bloc 1 | 52760577196 | 392/392 |
| Identité animale | 52760577134 | 26/26 |
| Provisions animales en expédition | 52760577180 | 52/52 |
| Identité mensuelle | 52760577242 | 84/84 |
| Recherche active | 52760577136 | 26/26 |

Les exécutions préalables sur les commits de test puis sur la première correction ont reproduit deux défauts successifs : d'abord le compagnon non libéré, puis l'habitant resté réservé lorsque l'équipe est mal formée. Ces deux cas sont couverts par la correction finale et les workflows finaux ci-dessus.

## Avancement et limites
- Bloc 1 uniquement ; Bloc 2 non commencé.
- Pourcentage officiel inchangé : correction de robustesse et contrats de régression, sans clôture d'une tâche métier complète du classeur.
- Aucun changement des décisions métier validées, aucun paiement, aucune activation de facturation, aucune dépense.
- Aucun changement apporté aux automatisations.

## Prochain travail
Poursuivre l'audit des annulations et retours d'expéditions joueur/IA : réservations habitants/animaux, provisions, récompenses, sauvegarde/rechargement et cas de données historiques. Garder les cas ambigus en quarantaine plutôt que de libérer arbitrairement une identité.
