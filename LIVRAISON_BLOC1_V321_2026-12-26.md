# Livraison V321 — amélioration progressive des potagers

Date : 26 décembre 2026  
Périmètre : Bloc 1 — Personnages et économie.

## Fonctionnalité livrée

Le potager initial pouvait augmenter la production alimentaire de 10 % par niveau dans le moteur, mais l'interface et le contrôleur de construction interdisaient de lancer un second potager dès qu'un niveau existait déjà. La promesse affichée n'était donc pas réalisable par le joueur.

Le chantier « Potager » est désormais répétable :
- le bouton affiche « Améliorer » lorsqu'un potager existe déjà ;
- les contrôles de ressources et l'occupation du chantier restent appliqués ;
- à l'achèvement, le niveau du potager est incrémenté au lieu d'être réinitialisé à 1 ;
- le journal indique le nouveau niveau ;
- le moteur applique déjà le bonus de production cultivée de 10 % par niveau, sans augmenter la cueillette sauvage.

Aucun coût, coefficient, réserve protégée ni règle économique validée n'a été changé.

## Tests et validation

- Code fonctionnel : [eef7d356](https://github.com/arnorafter/jeu-schtroumpfs/commit/eef7d356b40b1b9621db6c159d3279f07fadd874).
- Contrat de non-régression : [53a827f4](https://github.com/arnorafter/jeu-schtroumpfs/commit/53a827f4ccbc5b463ed49d7d8525ace435218f1c).
- Suite complète : [GitHub Actions #51949753399](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51949753399) — **316/316 PASS, 0 échec, 0 ignoré**, Node.js 22.
- Une exécution intermédiaire a échoué sur une assertion de test qui cherchait le libellé du bouton dans la mauvaise fonction ; l'assertion a été replacée au niveau du document HTML, puis la suite complète a réussi.

## Avancement et limites

- Avancement métier inchangé : **79,68036529680366 %** (438 tâches, 340 terminées, 18 en cours, 80 à faire). Cette amélioration fonctionnelle n'est pas assimilée à la clôture d'une ligne du classeur maître.
- Bloc 1 uniquement ; Bloc 2 fermé.
- Aucun déploiement Render LIVE ni test manuel iPhone/Safari revendiqué.
- Aucune dépense et aucun changement des paramètres de paiement.

## Suite prioritaire

Poursuivre les améliorations concrètes des bâtiments et de l'économie du joueur, en alignant chaque possibilité affichée dans l'interface sur une action réellement réalisable, puis valider le cycle complet construction, production, sauvegarde et rechargement.
