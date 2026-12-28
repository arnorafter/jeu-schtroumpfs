# V386 — correction des contrats de tests · 28 décembre 2026

## État initial vérifié
- Branche : `develop/bloc1-v136`
- Tête avant corrections : `27df4c760fa7663829f58ff07d164766cc3c8401`
- Le rapport V385 et l'historique horaire ont été relus.
- CI V385 #52201710711 : échec, 463/467 réussis, 4 échecs.

## Diagnostic
Trois tests de `player_month_cycle_wiring.test.js` isolent `nextMonth` jusqu'à `render`, alors que la vraie fonction suivante est `showEvent`. Le quatrième échec dans `welcome_bubble.test.js` provient d'une assertion du sélecteur vocal qui n'était pas alignée sur le sélecteur exact présent dans `index.html`.

## Corrections
- `player_month_cycle_wiring.test.js` : borne de fonction corrigée de `render` vers `showEvent`.
- `welcome_bubble.test.js` : assertion explicite du sélecteur `.narrator-play, .comic-voice-button`.

Commits :
- `8c0ea046b92f8afaba2126735588e1d557be9d64`
- `4ebe5e52d01ad6eca1bb686cc9ff66987f0a7836`

## Validation
Le run antérieur est en échec (463 réussis, 4 échecs). Les corrections ont été publiées, mais aucun run post-correction n'est encore confirmé par GitHub Actions. Aucun résultat positif n'est revendiqué. Le contrôle final doit établir si le push Contents a déclenché les workflows. À défaut, un déclenchement manuel nécessitera l'autorisation Actions write.

## Périmètre
Bloc 1 uniquement. Aucun changement de code moteur ou de règle économique. Bloc 2 non commencé. Pourcentage officiel inchangé. Aucun paiement, facturation ou paramètre de paiement touché.

## Prochain travail
Obtenir une exécution complète verte sur le SHA corrigé, puis poursuivre les tests d'intégration réels de la première partie (affectation, production, chantier, événement, sauvegarde et reprise).
