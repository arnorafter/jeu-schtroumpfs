# V367 — préserver l'identifiant animal numérique zéro dans les expéditions IA

Date : 27 décembre 2026  
Périmètre : Bloc 1 — Personnages et économie uniquement.

## État du dépôt au démarrage

- Dépôt public : `arnorafter/jeu-schtroumpfs`.
- Branche vérifiée : `develop/bloc1-v136`.
- Tête vérifiée au début : `4c75362f3508ca529cfe4f9365285e8375217032`.
- Suivi V366 et référentiel du Bloc 1 relus.
- La suite complète précédente #52132980120 était SUCCESS : 441/441.

## Défaut corrigé

Lorsqu'un compagnon animal IA avait l'identifiant numérique `0`, la création de sa mission utilisait un test de vérité (`|| null`). L'identifiant `0` était donc remplacé par `null`, alors que l'animal venait d'être réservé avec son identifiant réel. La mission perdait ainsi le lien vers le compagnon et ne pouvait pas le libérer correctement au retour.

## Modification

Dans `engine.js`, `planAIMission` conserve désormais l'identifiant canonique avec l'opérateur de nullité (`??`) et utilise l'alias legacy si nécessaire. Les identifiants numériques zéro sont donc préservés, sans modifier les règles de réservation ou les provisions.

## Test ajouté

Dans `animal_mission_lifecycle.test.js`, un test lance une véritable expédition IA avec un animal d'identifiant `0`, vérifie l'identifiant inscrit dans la mission et la réservation, simule le retour, puis vérifie la libération de l'animal et l'intégrité des affectations.

## Validation GitHub Actions

Commit moteur : `7c462a51d26d9e3356006d932ad15b9a277729ed`.  
Commit final contenant le test : `a916ce0a5c8ee6e5a8e76433e188d3578942b536`.

- Suite complète [#52133701239](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52133701239) : SUCCESS sur le SHA exact `a916ce0a5c8ee6e5a8e76433e188d3578942b536), checkout vérifié dans le journal ; **442/442**, 0 échec, 0 ignoré.
- Régressions affectations/repos [#52133701262](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52133701262) : SUCCESS sur le même SHA exact ; **258/258**, 0 échec, 0 ignoré.
- Provisions des animaux en expédition [#52133701228](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52133701228) : SUCCESS sur le même SHA exact ; **37/37**, 0 échec, 0 ignoré.
- Identité animale ciblée #52133695968 : SUCCESS sur le commit moteur `7c462a51d26d9e3356006d932ad15b9a277729ed`.
- Les journaux ont confirmé les SHA effectivement extraits et les résultats des tests.

## Fichiers modifiés

- `engine.js` — conservation des identifiants numériques zéro lors de la création des missions IA.
- `animal_mission_lifecycle.test.js` — test de réservation et de retour avec identifiant zéro.
- `SUIVI/LIVRAISON_BLOC1_V367_2026-12-27.md` — présent rapport.
- `SUIVI/AVANCEMENT_HORAIRE.md` — entrée V367 ajoutée en tête, historique conservé.

## Avancement et périmètre

- Pourcentage officiel du Bloc 1 inchangé : ce correctif de cohérence ne clôture pas à lui seul une tâche métier du référentiel.
- Bloc 2 non commencé.
- Aucun coefficient économique, aucune règle de gameplay gelée et aucun paramètre de facturation modifiés.

## Suite technique

Poursuivre la vérification de la durée réelle des expéditions et de la cohérence des provisions prépayées lorsque la météo ou un incident prolonge le trajet. Toute évolution des règles de rationnement devra respecter les paramètres économiques validés.
