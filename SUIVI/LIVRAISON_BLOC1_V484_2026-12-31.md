# Livraison Bloc 1 — V484 — normalisation commune des quantités de bâtiments

Date : 31 décembre 2026

## État initial
V483 a été validée sur le SHA `0ca23ec7aab2cccf241bff23be0c8775afa1db76` : suite complète 629/629 et régressions affectations/repos 403/403, zéro échec et zéro test ignoré. Les journaux confirment le checkout du SHA exact.

## Travail
Le moteur avait trois variantes équivalentes de la normalisation des bâtiments : dans l'entretien, les effets mensuels et l'initialisation des conditions. Elles ont été remplacées par un helper commun `buildingCount()` : conversion numérique, rejet des valeurs non finies, borne basse zéro, plancher pour obtenir un nombre entier de constructions.

## Tests ajoutés
- Toutes les catégories : maisons, jardin, cuisine, entrepôt, atelier, infirmerie et guet.
- Vérification dans les trois factions.
- Valeurs fractionnaires : entretien attendu bois 0,68 et fibres 0,05.
- Valeurs invalides négatives et non finies : aucun coût.
- Chaînes numériques : entretien attendu bois 0,88 et fibres 0,09.

## Commits
- Contrat multi-faction : `ccf6829f6395e68c0e2c7bee77cec116a9c45852`
- Helper commun moteur : `29396db50c02128e31a1d6dfa9fe4e4ac09a69d0`
- Contrat de chaînes numériques : `27991eac0ee40b2734328fcd637d44b7b41759f8`
- Correction de l'attente arithmétique : `d510a92a39d2ad61229b62cb75a759ab4c97bbeb`

## Validation CI — EN ATTENTE
SHA exact soumis : `d510a92a39d2ad61229b62cb75a759ab4c97bbeb`.
- Suite complète #52878209688 : queued au dernier contrôle.
- Régressions affectations/repos #52878209683 : in_progress au dernier contrôle.
Les journaux ne sont pas encore disponibles ; aucune réussite V484 n'est revendiquée. Le clone local n'est pas utilisé comme preuve de test.

## Progression
Delta officiel : +0. Aucun pourcentage augmenté. Bloc 1 uniquement ; Bloc 2 non commencé. Aucune dépense ni modification de facturation.

## Prochaine action
Récupérer les statuts et journaux finaux des deux workflows sur le SHA exact. Puis reprendre la priorité du référentiel : vérifier l'imputation des charges de bâtiments dans le cycle mensuel et l'absence de double débit.


## Analyse CI et correction de test
Le run de régression #706 (`52878209683`) sur le SHA `d510a92a39d2ad61229b62cb75a759ab4c97bbeb` a échoué sur une seule assertion exacte de flottants : résultat bois `0.8799999999999999` au lieu de `0.88`. Les fibres valent `0.09`, et le contrat multi-faction est PASS. Le moteur n'a pas été modifié en réponse à cet écart de représentation binaire.

Assertion corrigée avec tolérance `1e-12`, commit `cd1afa62790322951cbba0fa5d1b9a48934262d3`. Au contrôle 02:24, aucun run Actions n'était encore retourné pour ce SHA ; la suite complète sur le SHA précédent était encore en cours. V484 reste NON VALIDÉE en attente des journaux et d'une exécution verte du SHA corrigé.


## Relance après correction
Le run de suite complète #554 (`52878209688`) sur le SHA antérieur `d510a92a39d2ad61229b62cb75a759ab4c97bbeb` a terminé avec 630 PASS / 1 FAIL / 0 skipped ; l'unique échec est l'égalité flottante `0.8799999999999999` contre `0.88`. Sur le SHA corrigé `cd1afa62790322951cbba0fa5d1b9a48934262d3`, suite complète #554 (`52878278826`) queued et régressions #707 (`52878278950`) in_progress au contrôle 02:25. V484 reste non validée en attente des deux résultats.
