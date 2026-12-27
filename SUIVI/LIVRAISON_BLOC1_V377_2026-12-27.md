# V377 — village visuel interactif · 27 décembre 2026

## Objectif
Répondre au retour du joueur : le jeu doit donner l'impression d'entrer dans un village Schtroumpf, et non d'ouvrir un tableau de gestion.

## État vérifié
- Dépôt : `arnorafter/jeu-schtroumpfs`.
- Branche : `develop/bloc1-v136`.
- Tête vérifiée avant intervention : `983796518164bef0e95934764da539e312c80f80`.
- Fichiers relus : `index.html`, `engine.js`, `SUIVI/AVANCEMENT_HORAIRE.md`, rapport V376.
- Aucun changement des règles économiques, du moteur de simulation, des coûts, des coefficients ou des données de sauvegarde.

## Travail livré dans `index.html`
- Remplacement de la rangée de maisons statiques par une clairière illustrée en CSS, avec reliefs, chemin et huit lieux visibles.
- Les lieux sont présentés sous forme de petites constructions stylisées (toit, façade, porte, couleurs propres), plutôt que sous forme de cartes rectangulaires.
- Lieux interactifs : maisons-champignons, cantine, potagers, réserves, atelier, laboratoire, infirmerie et tour de guet.
- Les compteurs et états affichés pour les bâtiments déjà gérés proviennent de la vraie sauvegarde de partie : niveaux construits, activité ou terrain disponible.
- Chaque lieu ouvre une explication au premier clic, prononcée textuellement par un personnage-guide ; l'explication est mémorisée via le mécanisme de tutoriels déjà sauvegardé.
- Chaque fiche propose un accès à l'onglet de jeu correspondant.
- Mise en page à deux colonnes sur petit écran et quatre sur grand écran.
- Le laboratoire est représenté comme lieu de savoir et renvoie vers les recherches existantes. **Son bâtiment physique et sa construction ne sont pas encore implémentés** ; le libellé et l'explication l'indiquent explicitement.

## Commits
- Première version de la scène et interactions : `40b553af2bbe44dde0f18de453f85775d003202b`.
- Habillage des lieux en petites constructions : `8196a6ee9d150d4a1bae7e5092caff298072d7af`.
- Tests dédiés scène/tutoriels : `e898a2cb8100b6b9e4b5e4acc3d9f9936f54d060`, puis correction du test d'invocation du rendu : `e8898aee99bdff649938e3c057305769e7e3e277`.

## Validation
- La suite complète sur le commit intermédiaire de test `9b73eb11f3436a3d622ee4c620ae214b0a46a0f3` a révélé un défaut dans le test lui-même : le test récupérait la fonction de rendu sans l'appeler. Le code de l'application n'était pas en cause dans cet échec.
- Le test a été corrigé pour appeler effectivement `renderVillageScene()`.
- Sur le commit applicatif `8196a6ee9d150d4a1bae7e5092caff298072d7af`, les workflows ciblés provisions animales et recherche active sont SUCCESS ; affectations/repos et suite complète étaient encore en cours au relevé.
- Après correction du test isolé et de la syntaxe du rendu, la suite complète #52165712604 sur le commit exact `d5ae25eb93f3758b8bb19ecf5d176608f516766a` est SUCCESS : **457/457 réussis, 0 échec, 0 ignoré**.
- Les workflows ciblés provisions animales (#52165689422), affectations/repos (#52165689365) et recherche active (#52165689343) sont SUCCESS sur le commit applicatif `2a30e51b9636cde73f51e232d8fdcb62b6d27ffd`.
- Les échecs intermédiaires venaient de défauts détectés et corrigés : invocation manquante dans le test de rendu, syntaxe de template littéral, accès à `window` dans les tests isolés et assertion du clic sur les identifiants de lieux. Le commit final a repassé la suite complète.
- Déploiement Render vérifié : le commit `d5ae25eb93f3758b8bb19ecf5d176608f516766a` est LIVE sur le site statique `https://jeu-schtroumpfs.onrender.com`, service lié à la branche `develop/bloc1-v136`.
- Tests navigateur réels iPhone/PC non exécutés ; la mise en page responsive et le comportement de la synthèse vocale sont couverts par vérifications de code et tests automatisés, mais restent à essayer sur appareils.

## Limites et prochaine priorité
- Cette livraison est une première scène interactive stylisée, pas encore une illustration artistique détaillée ni un village animé avec des personnages qui se déplacent.
- Les voix françaises audio ne sont pas encore intégrées ; les explications sont textuelles.
- Le laboratoire physique reste à créer ; les recherches sont actuellement pilotées dans l'onglet Recherche.
- Prochaine priorité : améliorer les silhouettes et animations des Schtroumpfs dans le village, puis faire du laboratoire et de la cantine des bâtiments fonctionnels intégrés à la simulation.

## Périmètre
- Bloc 1 uniquement ; Bloc 2 non commencé.
- Pourcentage officiel inchangé : aucune tâche pondérée ni dénominateur n'a été recalculé.
- Aucun coût, paiement, abonnement ou paramètre de facturation touché.
