# V376 — introduction narrative et tutoriels contextuels · 27 décembre 2026

## Retour joueur et direction produit
Le joueur a précisé la vision attendue : un jeu immersif dans un village vivant, avec ateliers, laboratoire, cantine, trois peuples qui se développent et partent explorer la forêt. Le démarrage doit être scénarisé par un personnage-guide ; chaque mécanique doit être expliquée lors de sa première découverte.

## État vérifié
- Dépôt : `arnorafter/jeu-schtroumpfs`.
- Branche : `develop/bloc1-v136`.
- Tête vérifiée avant cette intervention : `f3af4f749a05f821036a6687bd1b174b7f6df676`.
- Fichier applicatif relu : `index.html` ; moteur relu : `engine.js`.
- La sauvegarde sérialise l'état complet en JSON ; le suivi des tutoriels peut donc être conservé dans la sauvegarde existante sans changer le schéma moteur.

## Travail livré dans `index.html`
- Le démarrage d'une nouvelle partie affiche désormais l'accueil du personnage de la faction (Schtroumpfette, Chef noir ou Saule) au lieu d'ouvrir directement le guide générique.
- L'introduction explique le monde, les trois peuples, les territoires inconnus, les dangers (Gargamel, Azraël, Cracoucass) et l'objectif général : développer son peuple, découvrir la forêt, renforcer ses connaissances et ses défenses et préserver l'avenir des trois peuples.
- Les tutoriels contextuels s'affichent lors de la première ouverture des onglets Habitants, Construire, Explorer, Diplomatie et Recherche.
- Des explications spécifiques sont ajoutées à la première construction de chaque type de bâtiment existant, à la première affectation de chaque métier, au premier départ en expédition, au lancement de la recherche et au premier passage de mois.
- Le tutoriel suspend l'action ; le joueur valide l'explication, puis l'action initiale reprend. Les explications déjà vues ne se répètent pas.
- Les clés `tutorialsSeen` sont conservées dans l'état de partie sauvegardé. Les anciennes sauvegardes reçoivent une valeur par défaut vide au chargement.
- Commit applicatif : `da4bed732a07816ca5c6e3b90b1762dd0d7670ee`.
- Test dédié ajouté : `contextual_tutorials.test.js`, commit `26758328d05301f77437efaac8d576aa559b7d3d`.

## Vérifications
- Compilation syntaxique du script JavaScript de la page : OK.
- Exécution isolée de l'accueil pour les trois factions : voix/nom du personnage, récit et objectif présents.
- Simulation isolée du tutoriel : l'action attend la validation, puis s'exécute ; une seconde utilisation ne réaffiche pas le tutoriel.
- GitHub Actions sur le commit applicatif `da4bed732a07816ca5c6e3b90b1762dd0d7670ee` : suite complète SUCCESS ; régressions affectations/repos SUCCESS ; provisions animales SUCCESS ; validation recherche SUCCESS.
- Après ajout du test dédié, la suite complète #52164634245 sur le commit exact `26758328d05301f77437efaac8d576aa559b7d3d` était encore en cours au moment de ce relevé. Ne pas considérer le test dédié comme validé avant son résultat final.
- Tests navigateur sur iPhone/PC et déploiement Render non vérifiés dans cette livraison.

## Limites assumées et prochaines étapes
- Cette livraison améliore l'introduction et l'apprentissage ; elle ne transforme pas encore l'écran en village 3D/illustré animé.
- Les voix sont pour l'instant des personnages et dialogues textuels ; la lecture audio avec des voix françaises adaptées reste à intégrer.
- Le laboratoire et la cantine doivent devenir des bâtiments réellement visibles et interactifs ; l'atelier existant doit être intégré dans le village vivant.
- Poursuivre par l'environnement visuel du village, les bâtiments interactifs et l'accompagnement audio, sans revenir à une interface de type tableur.
- Bloc 1 uniquement ; Bloc 2 non commencé ; pourcentage officiel inchangé ; aucun coût, paiement ou réglage de facturation touché.

## Résultat final du test dédié
- La suite complète #52164634245 sur le commit exact `26758328d05301f77437efaac8d576aa559b7d3d` est terminée avec la conclusion **SUCCESS**. Les trois tests ajoutés pour le tutoriel contextuel sont donc validés avec la suite du dépôt.
