# Livraison Bloc 1 — V297 — 26 décembre 2026

## Vérification multi-mois du projet commun
Extension du test `save_three_faction_resumed_worldplay.test.js` pour couvrir plusieurs cycles mensuels et échéances diplomatiques après sauvegarde/rechargement.

Le scénario vérifie :
- sauvegarde et rechargement du monde partagé avec traité de coopération actif ;
- première contribution au projet à l'échéance trimestrielle ;
- deuxième appel sur le même mois sans double contribution ;
- sauvegarde/rechargement intermédiaire ;
- économie mensuelle des trois villages pendant les mois intermédiaires, sans progression prématurée du projet ;
- contribution à la prochaine échéance trimestrielle, achèvement du projet et création d'un unique pont partagé ;
- nouvel appel sur la même échéance sans duplication de l'infrastructure ;
- sauvegarde/rechargement final et intégrité de la main-d'œuvre des trois factions.

## CI
- Suite complète Node.js 22 : **290 tests PASS, 0 échec**, 79 fichiers `.test.js`.
- Run : [GitHub Actions #51922773127](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51922773127) — conclusion `success`.
- Commit testé : `a5ea724a593dd83bbee8c2f5040e485d064ea800`.

## Publication
- Dépôt public : `arnorafter/jeu-schtroumpfs`, branche `develop/bloc1-v136`.
- Render : déploiement `dep-dcnnpbom7kps738gi9vg`, statut `LIVE`, sur le commit testé.
- Jeu : https://jeu-schtroumpfs.onrender.com/
- Tableau de bord : https://jeu-schtroumpfs.onrender.com/SUIVI/

## Progression officielle et périmètre
Classeur `Suivi_avancement_Projet_Schtroumpfs_maj69_2.xlsx` : dernier relevé vérifié 438 tâches, 340 terminées, 18 en cours, 80 à faire ; avancement pondéré `79,68036529680366 %`. Aucun statut de tâche métier clôturé pendant cette livraison : delta officiel `+0,00 point`.

Aucune règle économique ni aucun coefficient validé modifié. Bloc 1 uniquement ; Bloc 2 reste fermé. Aucun coût ni activation de facturation.

## Limite
Validation automatisée confirmée. Aucun test manuel sur iPhone/Safari ni test visuel humain revendiqué.