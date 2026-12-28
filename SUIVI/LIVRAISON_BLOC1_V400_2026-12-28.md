# V400 — arrêter la narration au passage d'un tutoriel contextuel · 28 décembre 2026

## État initial vérifié
- Branche : `develop/bloc1-v136`.
- Tête avant modification : `3ea80590999acd66353bc532f80a0eb97ac43227`.
- Continuité : l'entrée V399 demandait de poursuivre la vérification des transitions de narration et de fermeture des tutoriels.
- La CI V399 #52276460387 est désormais **SUCCESS** sur le SHA exact `6cf0543d0c3963063b5f510daaac1071e87f9803` (confirmation obtenue dans cette exécution).

## Défaut corrigé
La fonction `continueTutorial()` fermait la fenêtre de tutoriel puis lançait l'action suivante, sans arrêter la synthèse vocale. Une voix pouvait donc continuer après disparition du panneau qui l'avait déclenchée.

`index.html` : appel de `stopCharacterVoice()` inséré après la récupération/vidange de l'action en attente et avant la fermeture du panneau et l'exécution de l'action suivante. L'action différée conserve son ordre et son comportement.

## Test ajouté
`welcome_bubble.test.js` vérifie que :
1. le test isole la fonction réelle `continueTutorial` ;
2. l'arrêt vocal est appelé avant l'action différée ;
3. le panneau du tutoriel est vidé.

## Commits
- Code : `c0aa023aee66ecb1586e029b7ab40f06e9b16579`.
- Test : `e7e2460256b80d648af3ab4531d12ea637415143`.
- Le test a été relu et son harnais corrigé dans le commit `2c4a322f10c86763c409dcf3716c57a43f261ef2) ; la fonction injecte maintenant explicitement l'action en attente.

## CI
- Full suite déclenchée sur le commit exact `e7e2460256b80d648af3ab4531d12ea637415143).
- Run #52286058048 : **FAILURE**, SHA exact `e7e2460256b80d648af3ab4531d12ea637415143`, 484/486 réussis. Le journal a révélé deux dépendances de test non injectées : `pendingTutorialAction` dans le nouveau test et `stopCharacterVoice` dans le test existant du tutoriel.
- Le harnais du nouveau test a été corrigé dans `2c4a322f10c86763c409dcf3716c57a43f261ef2`, puis le test existant `contextual_tutorials.test.js` a été adapté pour injecter `stopCharacterVoice` dans le commit `d14b10962f8938610f79d209923cbf425e15f016`.
- Nouvelle suite complète #52286211333 sur ce SHA exact : **in_progress** au dernier contrôle. Aucun succès anticipé.
- Les workflows déclenchés par le commit de code `c0aa023a...` sont également en cours.
- Tests locaux non lancés ; le workflow GitHub existant est utilisé.

## Fichiers modifiés
- `index.html)
- `welcome_bubble.test.js)
- `SUIVI/LIVRAISON_BLOC1_V400_2026-12-28.md)
- `SUIVI/AVANCEMENT_HORAIRE.md)

## Périmètre
Bloc 1 seulement. Bloc 2 non commencé. Aucun changement de règle économique, de sauvegarde ou de pourcentage officiel. Aucune dépense, activation de facturation ou modification des paramètres de paiement.

## Prochaine priorité
Relever le résultat final du run #52286058048 et son journal. Si le test passe, couvrir le cycle complet d'ouverture → écoute → continuation/fermeture du tutoriel, puis reprendre la vérification d'intégration du parcours joueur et des trois factions.
