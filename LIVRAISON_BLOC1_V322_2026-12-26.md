# Livraison V322 — sauvegarde et production des améliorations de potager

Date : 26 décembre 2026  
Périmètre : Bloc 1 — Personnages et économie.

## Tâche réalisée

La livraison V321 permet au joueur d'améliorer plusieurs fois le potager. Ce cycle devait être vérifié jusqu'à la sauvegarde et à la production réelle, pas seulement au niveau du bouton et du compteur de niveau.

Ajout de `garden_upgrade_save_reload_production.test.js` :
- crée un village avec un potager de niveau 2 et sauvegarde/recharge l'état avec `serializeSaveState` / `parseSaveState` ;
- vérifie que le niveau 2 est conservé après rechargement ;
- exécute le calcul mensuel avec deux jardiniers et un cueilleur actifs ;
- compare les rendements cultivés du niveau 1 et du niveau 2 ;
- confirme que le bonus du potager n'augmente pas la part issue de la cueillette.

Le moteur et les règles de production n'ont pas été modifiés : le test valide le comportement déjà livré.

## Correction de test

Les deux premières exécutions ont détecté une comparaison trop stricte d'un nombre décimal : le résultat calculé était 10.799999999999999 au lieu de 10.8. Le test a été corrigé pour utiliser une tolérance numérique de 1e-9, adaptée aux calculs flottants. La seconde exécution a confirmé la même cause ; la troisième a réussi.

## Validation finale

- Commit du test corrigé : [0a739963](https://github.com/arnorafter/jeu-schtroumpfs/commit/0a739963a2fb4ca74f01dd082f47c2024219f682).
- Suite complète GitHub Actions : [run #51981169048](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51981169048).
- Résultat du journal TAP : **319 tests, 319 PASS, 0 FAIL, 0 skipped**, Node.js 22.
- Le nouveau scénario est le test n°113 de la suite complète.
- Aucun test local n'est revendiqué ; la suite a été exécutée sur le runner GitHub Actions.

## État du dépôt et continuité

- Branche de travail : `develop/bloc1-v136`.
- Tête de branche au moment du test : `0a739963a2fb4ca74f01dd082f47c2024219f682`.
- Le fichier de suivi `SUIVI/AVANCEMENT_HORAIRE.md`, les livraisons V310/V316/V321, l'audit d'état et le README ont été lus.
- Les fichiers `SUIVI/CONTINUITE_INTER_DISCUSSIONS.md` et `SUIVI/TABLEAU_MAITRE_COURSE_54_67.md` ne sont pas présents sous ces chemins.
- Correction importante par rapport au relevé précédent : le classeur `Suivi_avancement_Projet_Schtroumpfs_maj69_2.xlsx` est bien présent à la racine de la branche. Son contenu n'a pas été exploité dans cette exécution ; il reste à lire et à rapprocher du registre d'avancement avant toute modification du pourcentage.
- La comparaison avec `main` indique que les branches ont divergé (branche de travail en avance de 1 232 commits et en retard de 4 commits au moment du contrôle). Aucune fusion n'est tentée automatiquement.

## Progression métier

Dernière base documentée : 438 tâches, 340 terminées, 18 en cours, 80 à faire ; **79,68036529680366 %**. Delta officiel **+0,00 point** : cette validation ne clôt pas une tâche métier du registre.

Bloc 1 uniquement ; Bloc 2 fermé. Aucune dépense, aucune activation de facturation, aucun changement de paramètres de paiement.

## Prochaine priorité

Lire le classeur de suivi réellement présent dans le dépôt et réconcilier ses lignes avec les livraisons V310 à V322. Ensuite, poursuivre la vérification fonctionnelle des cycles de construction, d'entretien, de production et de sauvegarde sur une partie neuve, en conservant les règles validées.
