# Audit de cohérence V2 — 20 décembre 2026

## État vérifié
- Dépôt : `arnorafter/jeu-schtroumpfs`
- Branche : `develop/bloc1-v136`
- Service Render : Static Site `jeu-schtroumpfs`, racine publiée `.`, auto-deploy sur commit.
- URL : https://jeu-schtroumpfs.onrender.com
- Fichiers web présents à la racine : `index.html`, `engine.js`, `sw.js`, `manifest.webmanifest`, `icon.svg`.
- L'archive historique présente dans le dépôt est `La_Foret_Schtroumpfante_Prototype_v2_2_2.zip`. Aucun paquet source complet V3.9/V86 n'a été retrouvé à la racine du dépôt.

## Rectification de l'étiquetage public
Le commit précédent avait rétabli l'affichage « V3.9/V86 » à partir du message de commit et de l'ancien README, sans preuve par empreinte que les fichiers du paquet web correspondaient exactement aux sources complètes V3.9/V86. Cette preuve manque. Le libellé public a donc été neutralisé en « Prototype web » et le cache PWA incrémenté pour forcer le renouvellement des ressources. Ce changement est une correction de métadonnées et de cache uniquement ; aucune mécanique de jeu, règle économique, valeur ou coefficient n'est modifié.

## Réconciliation du suivi
- Classeur Library le plus récent retrouvé : `Suivi_avancement_Projet_Schtroumpfs_maj86.xlsx`, daté du 17 décembre 2026.
- Il indique 426 tâches : 329 terminées, 19 en cours, 78 à faire, soit (329 + 19 × 0,5) / 426 = 79,46 %.
- `LIVRAISON_v134.md` annonce 428 tâches : 333 terminées, 18 en cours, 77 à faire, soit (333 + 18 × 0,5) / 428 = 79,9065 %.
- Le dépôt ne contient pas le classeur maj86 ; il contient un classeur plus ancien maj69_2. Le registre détaillé correspondant aux 428 tâches V134 n'a pas été retrouvé dans la Bibliothèque.
- Les deux ensembles ne sont donc pas rapprochés ligne à ligne. Le seul indicateur reposant sur le classeur maître disponible demeure 79,46 % (V86). Le chiffre V134 est conservé comme déclaration de livraison distincte, non comme nouvelle base officielle. Aucun progrès n'est ajouté.

## Écart de sources V86 / V134
La source web actuellement présente ne comporte pas `controller.check.js` à la racine et le moteur exporté ne fournit pas le contrat `effectiveJob` décrit par V134. Le résultat « 100 fichiers PASS » de V134 ne peut donc pas être attribué à cette source web. Il faut retrouver la source complète V134, comparer les différences avec le moteur web réel et porter uniquement des corrections ciblées, suivies de tests sur la source intégrée. Ne pas fusionner une archive à l'aveugle.

## Prochaine séquence — Bloc 1 uniquement
1. Retrouver la source complète V86 et/ou V134 avec son registre détaillé de tâches et ses tests ; établir des empreintes SHA-256 des fichiers comparés.
2. Comparer les contrats d'affectation, calculs mensuels, missions, repos, fatigue, santé/soins, chantiers, événements et sauvegardes.
3. Définir les tests de non-régression sur la version réellement publiée avant toute intégration.
4. Après correction, vérifier le déploiement Render et tester l'interface dans un vrai navigateur si l'environnement le permet.

Bloc 2 non commencé. Aucune validation navigateur ou iPhone n'est revendiquée dans cet audit.

## Vérification statique des tests présents dans la branche

La racine contient bien plusieurs tests JavaScript, mais leur présence ne prouve pas qu'ils s'appliquent au moteur web actuellement publié. La lecture des contrats révèle des écarts concrets :
- `legacy_job_single_source_contract.test.js` appelle `E.effectiveJob` et lit `controller.check.js`, alors que l'API du `engine.js` publié n'expose pas cette fonction et que `controller.check.js` est absent de la racine.
- `legacy_job_ui_consistency.test.js` dépend du même adaptateur UI/contrôleur absent.
- Plusieurs tests de raccordement de sauvegarde et d'expédition exigent des fonctions et des structures précises qui doivent être comparées au code présent avant exécution.
- Les tests UI de sauvegarde attendent des caches PWA v64/v65, et un test d'expédition attend v63, tandis que le service worker publié avant cette clarification était v39 (maintenant v40). Ces attentes signalent un mélange de générations de tests et de sources.
- Aucun `package.json`, script de test ou workflow CI n'apparaît dans la liste des fichiers racine consultée.

Il s'agit d'une revue statique des contrats, pas d'une exécution. Aucun résultat PASS/FAIL n'est revendiqué. La prochaine étape est de reconstituer une paire cohérente moteur + interface + tests d'une même livraison, puis d'exécuter toute la suite sur cette paire.
