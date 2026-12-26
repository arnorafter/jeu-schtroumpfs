# Livraison V316 — reprise des projets communs en hiver avec stocks minimaux

Date : 26 décembre 2026  
Périmètre : Bloc 1 — Personnages et économie.

## Scénario couvert

Deux villages commencent exactement au seuil protégé de 12 bois et 8 fibres. La contribution commune reste bloquée sans prélèvement. Le test exécute ensuite le mois d'hiver (rendement alimentaire saisonnier minimal) avec vingt habitants affectés à la récolte dans chaque village. La production réelle de bois et de fibres permet la reprise du projet commun.

## Vérifications

- Le projet reste bloqué tant que les réserves ne sont pas dépassées.
- Les productions hivernales de bois et de fibres sont positives ; aucun stock n'est injecté artificiellement.
- Les stocks de nourriture restent finis et non négatifs malgré le déficit saisonnier.
- Après reprise, les deux villages conservent au moins 12 bois et 8 fibres.
- Tous les stocks restent finis et non négatifs ; l'intégrité de la main-d'œuvre est préservée.
- Une seconde tentative pendant le même mois ne provoque ni progression ni prélèvement supplémentaire.

## Validation

- Test : `winter_low_stock_shared_project_reserve_recovery.test.js`.
- Commit testé : [37d2507e96d46ceb44859b08278e0a6c2540d61c](https://github.com/arnorafter/jeu-schtroumpfs/commit/37d2507e96d46ceb44859b08278e0a6c2540d61c).
- CI complète : [workflow #51939237275](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51939237275), **313/313 PASS, 0 échec**, Node.js 22.
- Render : déploiement documentaire [76a1cfa](https://github.com/arnorafter/jeu-schtroumpfs/commit/76a1cfa8b077ebe3cb6219ec30e1786abba45624) confirmé LIVE.

Aucun changement moteur, règle ou coefficient. Ce test ne clôt aucune tâche métier. Dernier relevé connu : 438 tâches, 340 terminées, 18 en cours, 80 à faire ; 79,68036529680366 %. Delta métier +0,00 point.

Bloc 1 uniquement ; Bloc 2 fermé ; aucune dépense ; aucun test manuel iPhone/Safari revendiqué.
