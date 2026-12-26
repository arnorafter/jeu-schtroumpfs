# Livraison V309 — contrôle saisonnier avec habitants affectés

Date : 26 décembre 2026, 10h18–10h20 (Europe/Paris)  
Périmètre : Bloc 1 — Personnages et économie. Bloc 2 reste fermé.

## Travail livré

Ajout dans `ten_year_diplomacy_world_simulation.test.js` d'un test saisonnier utilisant le véritable chemin de production par habitants :
- 3 factions : bleue, noire et filles ;
- 12 mois, couvrant les quatre saisons ;
- affectations réelles : 2 jardiniers, 3 cueilleurs, 1 bâtisseur, autres habitants au repos ;
- vérification des effectifs actifs, des rendements agricoles et de cueillette, du bonus printanier des filles, des stocks non négatifs et des plafonds d'entrepôt.

Le test utilise les facteurs de compétence déjà présents dans le moteur (compétence 2, santé 100, fatigue 0). Il ne change ni moteur, ni règle, ni coefficient validé. Il complète le test V308 qui vérifiait les rendements sur le chemin agrégé.

## GitHub

Commit corrigé : [ad30ed546a75791260db5fdd8faceda3fadb2c9a](https://github.com/arnorafter/jeu-schtroumpfs/commit/ad30ed546a75791260db5fdd8faceda3fadb2c9a). Le premier commit de test a échoué car le scénario appelait `allocateAI()` avant le calcul ; le test a été corrigé pour isoler les affectations préparées et ne plus les réallouer.

## Vérifications

- Suite complète V308 sur le commit précédent : 301/301 PASS, 0 échec ([run 51930194112](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51930194112)).
- Régressions ciblées V308 : 242/242 PASS, 0 échec ([run 51930194165](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51930194165)).
- La première tentative V309 (runs 51933659480 et 51933659493) a échoué sur le scénario de test : `allocateAI()` modifiait les affectations attendues. Correction appliquée dans le commit ci-dessus. Nouvelle validation en cours : [suite complète 51933775858](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51933775858) et [régressions 51933775863](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51933775863). Aucun PASS V309 revendiqué avant la conclusion des deux runs.
- Render : le commit de test initial a été LIVE ; le commit corrigé `ad30ed546a75791260db5fdd8faceda3fadb2c9a` est en cours de déploiement au moment de la mise à jour.

## Suivi métier

Le dernier chiffre vérifié dans le registre maj69_2 reste 438 tâches : 340 terminées, 18 en cours, 80 à faire ; avancement pondéré 79,68036529680366 %. Aucun statut métier n'est modifié par ce test : delta officiel +0,00 point.

## Anomalie de continuité

Le tableau de bord sur `main` est ancien (V152) et les fichiers `SUIVI/CONTINUITE_INTER_DISCUSSIONS.md` et `SUIVI/TABLEAU_MAITRE_COURSE_54_67.md` n'ont pas été retrouvés à ces chemins sur `main`. Le tableau de bord de la branche de travail était également en retard (dernier relevé V297). Cette livraison ajoute un relevé append-only sur la branche de travail ; elle ne prétend pas réconcilier ni remplacer les sources absentes de `main`.

Aucune dépense, activation de facturation, ni test manuel iPhone/Safari revendiqué.
