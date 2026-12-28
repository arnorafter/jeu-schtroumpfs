# V387 — réparation des contrats de tests du cycle mensuel et de la narration — 28 décembre 2026

## État initial vérifié
- Branche : `develop/bloc1-v136`
- Tête initiale : `c3718fd6fae600715512501ee6ddafa335c6f21e`
- Continuité V385/V386 et rapport V386 relus.
- Workflow #52209633131 terminé en échec sur le SHA `4ebe5e52d01ad6eca1bb686cc9ff66987f0a7836` : 464/467 réussis, 3 échecs.
- Journaux consultés : deux tests mensuels utilisaient encore `render` comme borne de fin alors que la fonction suivante est `showEvent`; le test vocal utilisait des expressions régulières sur-échappées et ne reconnaissait pas les lignes valides du moteur.

## Corrections publiées
- `player_month_cycle_wiring.test.js` : les deux extractions de `nextMonth` utilisent maintenant la vraie borne `showEvent`.
- `welcome_bubble.test.js` : les trois assertions de retour vocal utilisent des comparaisons exactes avec `String.includes`, cohérentes avec les lignes réelles de `speakCurrentNarrator`.
- Aucun code moteur, paramètre économique ou donnée de sauvegarde modifié.

## Commits
- `d65236b45aa3d9ceb2005c31ac95f1ead18fcd58` — correction des bornes mensuelles.
- `2869ec91d794ff30472e490492a62e0e7c6678e3` — correction des assertions vocales.
- Tête de branche vérifiée après publication : `2869ec91d794ff30472e490492a62e0e7c6678e3`.

## Tests
- Run précédent #52209633131 : échec confirmé, 464 réussis / 3 échoués / 0 ignoré.
- Nouveau workflow complet #52216771372 lancé automatiquement sur le SHA exact `2869ec91d794ff30472e490492a62e0e7c6678e3`. Au moment de ce rapport : `queued`, job `full-node-test-suite` en attente. Aucun succès final revendiqué.
- Tests locaux non lancés ; la CI GitHub est utilisée, Node.js local n'étant pas disponible dans cette session.

## Fichiers modifiés
- `player_month_cycle_wiring.test.js`
- `welcome_bubble.test.js`
- `SUIVI/AVANCEMENT_HORAIRE.md`
- `SUIVI/LIVRAISON_BLOC1_V387_2026-12-28.md`

## Prochaine action
Vérifier la fin du workflow #52216771372, consulter ses journaux et confirmer le nombre exact de tests. Si la suite passe, poursuivre les tests d'intégration de la première partie (affectations, production, chantier, événement, sauvegarde/reprise).

## Périmètre
Bloc 1 uniquement. Bloc 2 non commencé. Aucun changement de règles ou paramètres économiques. Pourcentage officiel inchangé. Aucune dépense, facturation ou modification des paramètres de paiement.
