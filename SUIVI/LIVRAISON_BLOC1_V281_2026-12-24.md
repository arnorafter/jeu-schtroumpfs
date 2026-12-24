# V281 — affectation manuelle et identités dupliquées

Date : 24 décembre 2026

## Périmètre
Bloc 1 uniquement. Aucune règle économique, aucun coefficient gelé et aucun paramètre de jeu modifié.

## Constat
Dans `engine.js`, `monthly()` normalisait les identités avant de sélectionner les travailleurs : pour des copies ordinaires d'une même identité, la première fiche était canonique et les suivantes étaient mises en quarantaine. En revanche, `assignPerson()` rejetait immédiatement toute identité dupliquée avant cette normalisation. Le joueur ne pouvait donc pas affecter la fiche canonique, alors que le calcul mensuel la reconnaissait.

## Correctif
- L'affectation manuelle applique désormais la normalisation commune avant toute décision.
- La fiche canonique reste affectable.
- Les copies non canoniques et toutes les copies d'un groupe ambigu impliquant une mission sont refusées avec `duplicate_identity`.
- Aucun changement au plafond de main-d'œuvre de 60 % ni à la sélection mensuelle des travailleurs.

## Tests ajoutés
`manual_assignment_identity_conflict_contract.test.js` couvre :
1. l'acceptation de la fiche canonique et le rejet de la copie ;
2. la mise en quarantaine de toutes les copies lorsqu'une identité dupliquée est liée à une mission.

Le test est intégré au workflow `.github/workflows/bloc1-regressions.yml`.

## Validation et limites
- Commit moteur : `190ccd556afa02c5235be9786f560ee0bc130e74`.
- Commit tests : `60c37c56342761004d04cfe59dbbe70e97fe8a96`.
- Commit workflow : `81bd6118004baa181bd234d72de7f51211b11902`.
- Fichier de test et workflow relus sur la branche après écriture.
- Aucun résultat d'exécution Node/GitHub Actions disponible au contrôle ; le test est ajouté mais **non déclaré PASS**.
- Déploiement Render de cette livraison non confirmé au contrôle.

## Progression
Delta certifié : **+0 point**. Aucune tâche du classeur n'est clôturée sur la seule base de ce correctif. Bloc 2 fermé.
