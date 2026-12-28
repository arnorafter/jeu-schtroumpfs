# V384 — retour d'état vocal sur les cases BD · 28 décembre 2026

## État initial vérifié
- Branche publiée : `develop/bloc1-v136`.
- Tête avant modification : `f87d812e94ddab0f0a7a6a2e5dd82a4f35455618`.
- Dépôt public confirmé ; README, suivi horaire, rapport V383, interface, tests de narration et workflows CI relus.
- Bloc 1 uniquement ; Bloc 2 non commencé.

## Défaut corrigé
Les boutons audio propres aux trois cases BD utilisent la classe `.comic-voice-button`, tandis que le lecteur vocal ne recherchait que `.narrator-play`. La synthèse vocale pouvait donc démarrer sans que le bouton de la case affiche son état (démarrage, lecture, fin ou erreur).

## Modifications
- `index.html` : le lecteur vocal cible désormais les contrôles génériques de tutoriel et les boutons individuels des cases BD.
- `welcome_bubble.test.js` : ajout d'un contrat vérifiant le branchement des contrôles BD au retour d'état du lecteur et les états de lecture.
- `SUIVI/AVANCEMENT_HORAIRE.md` : ajout de cette intervention à l'historique.

## Validation
- Tests locaux : non exécutés dans cet environnement.
- Le push de `index.html` et du test déclenche le workflow GitHub Actions `full-suite.yml` ; le push de `index.html` déclenche aussi `bloc1-regressions.yml`.
- Les exécutions, SHA exact, conclusion et journaux doivent être contrôlés après publication. Aucun résultat de test n'est revendiqué à ce stade.

## Périmètre
- Aucun changement des règles, coûts, stocks, affectations, production ou sauvegardes.
- Aucun pourcentage augmenté.
- Aucune dépense, facturation ou configuration de paiement modifiée.

## Prochain travail
Terminer la vérification automatisée du parcours de première partie (faction, affectation, production, chantier, passage du mois, événement, sauvegarde/reprise), puis contrôler le rendu et l'audio sur un navigateur mobile réel.
