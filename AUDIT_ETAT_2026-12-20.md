# Audit de cohérence — 20 décembre 2026

## Source et publication vérifiées

- Dépôt : `arnorafter/jeu-schtroumpfs`
- Branche : `develop/bloc1-v136`
- Service Render : `jeu-schtroumpfs`, Static Site, publication `.`, auto-deploy sur commit.
- Commit source observé avant correction : `1b27f2dd7cb60d08f60dcfa7cd0919db2c48cdab` (`V3.9 V86 - ajout du prototype web jouable`).
- Le commit Render en service correspondait exactement à la tête de branche au moment de la vérification (comparaison GitHub : identical, 0 ahead / 0 behind).

## Corrections de métadonnées effectuées

- Le sous-titre visible de `index.html` indiquait « version 3.8 » alors que le commit et `README_DEPLOIEMENT.md` identifient le paquet comme V3.9 / V86. Le libellé a été corrigé en « version 3.9 ».
- Le cache du service worker est passé de `foret-schtroumpfante-v38` à `foret-schtroumpfante-v39` afin que les clients PWA rechargent les fichiers corrigés.
- Aucune mécanique, règle économique, valeur ou coefficient n'a été modifié.
- Commits : `e89f0ba3ba2cecb7d8a55bbd3bc33214ec178966` (index) puis `9b5168a2cb9c7df0e8c4f78bd7d221b4bcdf88a8` (service worker).

## Écart V86 / V134 à résoudre avant intégration

- Le paquet web publié est celui identifié V3.9 / V86.
- Les documents V134 présents dans le dépôt décrivent une livraison distincte V3.55 et indiquent explicitement que ses sources de production sont dans une archive complète, pas encore dans les sources de production de la branche.
- La source actuellement présente à la racine expose un moteur étiqueté v3.1 et l'interface portait v3.8 avant la correction de métadonnées. Le changement V134 documenté (API partagée `effectiveJob`, adaptation UI et contrôleur) n'est pas entièrement intégré dans cette source : l'API exportée ne contient pas `effectiveJob`, l'interface ne délègue pas à cette API, et `controller.check.js` est absent de la racine.
- Le test `legacy_job_single_source_contract.test.js` attend ces éléments. Il n'a pas été exécuté dans cet audit ; son contrat est manifestement non satisfait par l'arborescence courante. Le résultat « 100/100 PASS » de V134 ne doit donc pas être présenté comme une validation de la source V86 publiée.
- Ne pas fusionner l'archive V134 à l'aveugle : comparer les sources et leurs règles, puis porter les changements ciblés avec tests reproductibles.

## Réconciliation du suivi

- Classeur Library V86 : 426 tâches, 329 terminées, 19 en cours, 78 à faire, avancement pondéré 79,46 %.
- `LIVRAISON_v134.md` : 428 tâches, 333 terminées, 18 en cours, 77 à faire, avancement pondéré 79,9065 %.
- Le registre détaillé du classeur V86 n'a pas été mis à jour avec les deux tâches supplémentaires ni les statuts V134. Le dépôt ne contient pas le classeur maj86 ; il contient un classeur plus ancien maj69_2.
- Aucune valeur officielle d'avancement n'est remplacée dans cet audit. Base de progression à réconcilier avec le registre ligne par ligne avant toute nouvelle annonce.

## Suite prioritaire — Bloc 1 uniquement

1. Obtenir / identifier le registre détaillé exact qui sous-tend les 428 tâches V134 et rapprocher chaque ligne des 426 tâches V86.
2. Comparer les sources de production V86 et V134, notamment l'API d'affectation effective, le calcul des postes, les missions et les sauvegardes.
3. Intégrer seulement les corrections ciblées dont les tests passent sur les sources réellement publiées.
4. Vérifier le déploiement Render du commit final et effectuer un test navigateur lorsque l'environnement le permet.
5. Ne pas commencer le Bloc 2 avant clôture prouvée du Bloc 1.

## Limites de cet audit

- L'accès web direct au site Render n'a pas fourni de contenu exploitable lors de cette exécution.
- Les tests complets du paquet source n'ont pas été exécutés dans cet audit ; aucune validation navigateur ni iPhone n'est revendiquée.
