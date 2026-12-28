# V385 — contrat de résolution mensuelle du village · 28 décembre 2026

## État initial vérifié
- Branche : `develop/bloc1-v136`.
- Tête vérifiée avant intervention : `2556b1b8e1451cceb1e769f7812b1861df375558`.
- Le dépôt et le suivi V380–V384 ont été relus. V384 était publié mais son rapport ne revendiquait pas encore de résultat CI final.
- Les règles de production, de construction et de sauvegarde existantes ont été examinées. Bloc 1 uniquement.

## Travail effectué
Ajout de `player_month_cycle_wiring.test.js`, trois contrats automatisés sur la boucle mensuelle du joueur :
1. La production mensuelle est résolue avant la progression du chantier ; le chantier utilise le résultat du même mois ; les missions et le calendrier suivent dans cet ordre.
2. Une décision d'événement en attente bloque la résolution avant toute production ou progression de chantier, afin d'éviter une double résolution.
3. Le calendrier passe correctement au nouvel an après douze mois et applique la limite de 50 années.

Aucun changement des règles, coûts, coefficients, stocks, code de production ou données de sauvegarde. Ce travail renforce la couverture de non-régression du parcours de première partie sans prétendre corriger une mécanique qui fonctionne déjà.

## Fichier modifié
- `player_month_cycle_wiring.test.js` — nouveau fichier de tests.

## Validation
- Commit de test : `360f6485bdd74385ea39dd16d3e65a0572fed70b`.
- Le push sur la branche déclenche `full-suite.yml` (tous les `*.test.js`) et `bloc1-regressions.yml` selon ses filtres.
- Résultat CI final : à relever après exécution. Aucun nombre de tests réussis n'est annoncé avant le statut terminal du workflow.
- Aucun test local exécuté dans cet environnement.

## Périmètre et suivi
- Bloc 1 uniquement ; Bloc 2 non commencé.
- Pourcentage officiel inchangé.
- Aucun paiement, facturation ou paramètre de facturation touché.

## Prochaine priorité
Poursuivre les tests du parcours complet de première partie avec des états réels : affectation, production, chantier joueur, passage du mois, événement, sauvegarde et reprise ; puis corriger seulement les défauts reproduits.
