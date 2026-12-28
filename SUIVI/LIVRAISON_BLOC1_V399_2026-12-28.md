# V399 — éviter la superposition des voix des personnages · 28 décembre 2026

## État au démarrage
- Branche publiée : `develop/bloc1-v136`.
- Tête vérifiée : `fc0ea9a435b9173a10427d444f636c27adca62c9`.
- Continuité V398 relue : prochaine priorité indiquée, vérifier la narration lors du changement de personnage et la fermeture du tutoriel.
- Les tests existants vérifiaient l'arrêt à la fermeture de l'introduction, mais pas le remplacement d'une réplique encore en cours lorsqu'on choisit un autre personnage.

## Correction
`index.html` : `selectCharacterNarrator` annule désormais la synthèse vocale précédente (si l'API est disponible) avant de définir le nouveau narrateur et de démarrer sa réplique. Le bouton déclencheur est toujours transmis à la routine de lecture.

## Tests ajoutés
`welcome_bubble.test.js` :
1. vérifie l'ordre strict `cancel` puis `speak` lors du passage à un autre personnage ;
2. vérifie que le nouveau texte et le nouveau locuteur sont utilisés et que le bouton exact est conservé ;
3. vérifie que la sélection reste fonctionnelle lorsque `speechSynthesis` n'existe pas.

## Commits
- Code : `04f7987f58e68532041c2d49f684cf64ea816167`.
- Tests : `97a5d9f0842787c30a43f9e5ffdf44df791be110`.

## CI
- Workflow complet déclenché par push : [run #52276359466](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52276359466).
- SHA exact : `97a5d9f0842787c30a43f9e5ffdf44df791be110`.
- Première CI #52276359466 sur le SHA `97a5d9f0842787c30a43f9e5ffdf44df791be110` : **FAILURE**, 484/485. Le journal a isolé un unique contrat statique devenu obsolète : il attendait l'ancien sélecteur sans annulation. Le comportement runtime ajouté n'était pas en cause.
- Correction du harnais : assertion de `welcome_bubble.test.js` mise à jour pour exiger l'annulation conditionnelle avant le changement de narrateur. Commit test corrigé : `6cf0543d0c3963063b5f510daaac1071e87f9803`.
- Deuxième CI complète #52276460387 déclenchée sur ce SHA exact ; état observé **queued** au dernier contrôle. Résultat final à confirmer, aucun succès anticipé.

## Périmètre
Bloc 1 seulement. Aucun changement de règle économique, de sauvegarde ou de pourcentage officiel. Bloc 2 non commencé. Aucune dépense, activation de facturation ou modification des paramètres de paiement.

## Suite
Après la CI, étendre les tests d'intégration au passage entre les panneaux de l'introduction et à la fermeture du tutoriel contextuel ; ensuite reprendre le parcours joueur complet faction → affectation → production → construction → mois/événement → sauvegarde/reprise.
