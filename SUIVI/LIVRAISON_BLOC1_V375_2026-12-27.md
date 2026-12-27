# V375 — guide de première partie et aide permanente · 27 décembre 2026

## Retour joueur pris en compte
Le premier essai réel a révélé trois défauts d'expérience : interface peu lisible, actions difficiles à comprendre et absence d'explication structurée. La priorité est désormais l'accompagnement du joueur, sans toucher aux règles économiques.

## État réel avant modification
- Dépôt : `arnorafter/jeu-schtroumpfs`.
- Branche publiée : `develop/bloc1-v136`.
- Tête vérifiée avant modification : `087c31b75885dd9f125ec2aa0cfce86f808c25a5`.
- Fichiers relus : `README.md`, `README_DEPLOIEMENT.md`, `index.html`, `engine.js`, `SUIVI/AVANCEMENT_HORAIRE.md`, rapport V374.
- Le paquet web est un prototype statique servi depuis la racine ; les sauvegardes sont locales à l'appareil.

## Travail produit
Fichier modifié : `index.html`.
- Ajout d'un bouton « Aide » permanent dans l'en-tête du jeu.
- Remplacement de l'accueil de nouvelle partie par un guide en cinq étapes : lire l'interface et les réserves ; affecter les habitants ; comprendre la production et l'entretien ; lancer un chantier et ses besoins en bâtisseurs ; terminer le mois et sauvegarder.
- Ajout de raccourcis depuis chaque étape vers les onglets concernés (Village, Habitants, Construire).
- Le guide est réouvrable à tout moment. Le retour sur une sauvegarde conserve le résumé des nouvelles et propose également de revoir le guide.
- Mise en page responsive : deux colonnes sur grand écran, une colonne sur téléphone, contenu du guide défilant dans la fenêtre.
- Aucun identifiant de sauvegarde, coût, coefficient, effectif ou calcul de production modifié.

## Vérifications et tests
- Contrôles statiques avant publication : bouton d'aide présent ; fonction du guide présente ; cinq étapes détectées ; navigation des raccourcis présente ; fermeture du guide, fermeture de bienvenue et branchement de sauvegarde préservés.
- Commit code : `628ac7b192b7870e807aaeee73c60e484b9c6029`.
- GitHub Actions déclenchées automatiquement sur ce SHA :
  - régressions affectations/repos #52163469264 ;
  - provisions animaux en expédition #52163469312 ;
  - validation recherche active #52163469334 ;
  - suite complète #52163469337.
- Au moment de la publication du rapport, les quatre workflows sont encore en cours ; aucun résultat final SUCCESS n'est revendiqué. Tests navigateur réels non exécutés.

## Périmètre
- Bloc 1 uniquement ; Bloc 2 non commencé.
- Pourcentage officiel inchangé.
- Aucun coût, paramètre de paiement ou facturation touché.

## Prochaine priorité produit
Tester la première partie sur téléphone et PC, puis transformer les explications des onglets Habitants, Construire et Explorer en instructions contextuelles courtes. Corriger ensuite les obstacles du parcours réel faction → affectation → production → chantier → mois → événement → sauvegarde/reprise.

## Retour de validation et correction de compatibilité
- Première suite complète sur le commit initial du guide `628ac7b192b7870e807aaeee73c60e484b9c6029` : **450/451**, échec du test existant `welcome_bubble.test.js`. Le test vérifie les voix de bienvenue des trois factions. Les trois workflows ciblés (affectations/repos, provisions animales, recherche active) étaient SUCCESS sur ce SHA.
- Cause : le test isole `showWelcome` sans charger `showGuide`. Le nouveau parcours appelait directement cette fonction dans le contexte isolé, et avait simplifié les voix factionnelles.
- Correction publiée dans `index.html`, commit `6fb6335ec323b2326815f89afc7725d161c223e5` : restauration des trois voix d'accueil et du message de reprise ; le démarrage ouvre le guide dans l'application réelle, tout en conservant le message de bienvenue comme solution de compatibilité dans le contexte isolé du test.
- Relance automatique sur le commit exact `6fb6335ec323b2326815f89afc7725d161c223e5` : affectations/repos #52163580858 ; provisions animaux #52163580829 ; recherche active #52163580884 ; suite complète #52163580854. Statuts au dernier contrôle : encore en cours/queued. Aucun résultat final n'est revendiqué à ce stade.
