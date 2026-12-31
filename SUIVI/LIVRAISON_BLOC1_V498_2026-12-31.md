# Livraison Bloc 1 — V498 — campagne longue de logements et croissance démographique

Date : 31 décembre 2026.

## État initial
- Dépôt : `arnorafter/jeu-schtroumpfs`, public, accès push confirmé.
- Branche : `develop/bloc1-v136`.
- Référentiel Bloc 1 et journal horaire relus.
- `SUIVI/CONTINUITE.md` est absent (404) ; aucune continuité fictive n'a été créée.
- La priorité de V497 est de valider la croissance sur une campagne où les logements se construisent au fil des arrivées.

## Travail
- Nouveau test : `three_faction_long_term_housing_growth.test.js`.
- Commit de test : `00a1dfb88b6739969c25907797081fe6bc8bca09`.
- Blob du test : `1428bc19acb668867e9a8b8a3ecea1eea65df236`.
- Le scénario exécute 600 mois pour les factions bleue, noire et filles.
- Il fait tourner le moteur mensuel, la progression de construction IA, les arrivées périodiques, les demandes de logement, et contrôle chaque mois la capacité, la cohérence du compteur de population, les stocks non négatifs et l'intégrité de la main-d'œuvre.
- Critère de sortie : atteindre 25 habitants dans chaque faction, avoir construit au moins cinq maisons, ne laisser aucune arrivée en attente et ne jamais dépasser la capacité de logement.
- Aucun coût, rendement, coefficient, délai ou seuil validé n'a été modifié. Aucun pourcentage officiel n'a été modifié.

## Tests
- Node.js local est présent (v22.16.0), mais le clone GitHub local a échoué à cause de la résolution DNS indisponible. Le workflow GitHub Actions existant a été utilisé.
- Workflow complet #52950955010, run #590, job #163940210141.
- Le checkout du commit exact et Node.js 22 ont réussi ; le test ciblé de sauvetage IA a réussi.
- Première suite complète #52950955010 sur le SHA `00a1dfb88b6739969c25907797081fe6bc8bca09` : **661/662 PASS**, 1 échec dans le nouveau scénario. Le journal a montré que l'IA démarrait d'abord un potager (`garden`) au lieu d'une maison (`house`) lorsque la réserve alimentaire tombait sous le seuil. Ce choix respecte la priorité alimentaire existante ; l'assertion du test était trop stricte, pas le moteur. Le test a été corrigé pour accepter le potager ou la maison comme construction prioritaire, tout en conservant les critères finaux de capacité et de population. Commit de correction du test : `768c495ee917f8ed76cdcc223a3c09d09603923b`. Validation du nouveau SHA à récupérer.
- SHA de code soumis à validation : `00a1dfb88b6739969c25907797081fe6bc8bca09`.
- Journaux : https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52950955010

## Prochain travail
- Lire le résultat final du workflow et les métriques du nouveau scénario.
- Si un échec est constaté, corriger la cause et relancer la suite sur le nouveau SHA.
- Ne pas augmenter le pourcentage du Bloc 1 sans clôture vérifiée d'une tâche source du classeur.
- Bloc 2 non commencé.

Aucune dépense, activation de facturation ou modification des paramètres de paiement.

## Revalidation après correction

- Workflow relancé automatiquement sur le commit corrigé exact `768c495ee917f8ed76cdcc223a3c09d09603923b`.
- Run #52951048903 (run number 591), job #163940520550 : statut **QUEUED** au dernier contrôle ; aucun résultat de test n'est encore disponible.
- La correction porte uniquement sur l'assertion de priorité de construction du test. Le moteur n'a pas été modifié.
- Ne pas considérer V498 comme validée avant la fin du workflow et la lecture de ses journaux.

## Deuxième résultat et correction du scénario

- Run #52951048903 sur le SHA `768c495ee917f8ed76cdcc223a3c09d09603923b` : **661/662 PASS**, échec du scénario long terme car la faction bleue termine à 22 habitants au lieu de 25.
- Diagnostic : le test appelait `monthly()` sans appeler au préalable `allocateAI()`. Il conservait donc des affectations initiales statiques au lieu de reproduire l'arbitrage autonome mensuel de la main-d'œuvre. Ce n'est pas une preuve d'un défaut de croissance du moteur.
- Correction : appel de `E.allocateAI(actor)` avant chaque cycle mensuel, comme requis pour tester les décisions d'affectation IA. Commit : `a826f21e00fb9f427e9b47ce8692d5cb45e53812`.
- Aucun changement au moteur, aux coûts, coefficients ou règles. Le scénario corrigé doit encore être validé par le workflow complet.


### Validation finale V498 — 31 décembre 2026

- Workflow complet #592, run ID `52956614554`, job `163959098619`, sur le commit exact `a826f21e00fb9f427e9b47ce8692d5cb45e53812` : **SUCCESS**.
- Suite complète : **662 tests, 662 PASS, 0 FAIL**. Tests ciblés IA : 11/11 PASS.
- Le scénario de 600 mois confirme pour blue, black et girls : population 25, capacité d'habitat 26, cinq maisons construites et aucune arrivée encore en attente. Aucun stock négatif et audit de main-d'œuvre propre à chaque mois.
- V498 est validée techniquement. Cela ne modifie pas à lui seul le pourcentage officiel du Bloc 1 : aucune tâche source du référentiel de progression n'a été clôturée dans cette livraison.
- Workflow : https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52956614554
