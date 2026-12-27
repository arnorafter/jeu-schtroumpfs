# V383 — dialogues individuels des trois personnages de la planche d'accueil · 28 décembre 2026

## Objectif
À la suite de la demande d'entendre séparément Grand Schtroumpf, Schtroumpfette et Schtroumpf à lunettes, rendre chaque dialogue de la planche d'introduction directement écoutable.

## Modifications publiées
- `index.html` : ajout d'un bouton de lecture dans chacune des trois premières cases de la planche.
- Chaque bouton sélectionne explicitement le nom et la réplique de son personnage avant d'appeler le lecteur vocal déjà existant.
- Le lecteur conserve le retour d'état, la sélection d'une voix française disponible et les réglages de hauteur déjà présents.
- La quatrième case reste une conclusion narrative, sans commande audio supplémentaire.
- Aucun changement des règles de jeu, de la simulation, des stocks, des coûts, des affectations ou des sauvegardes.

## Tests et correction
- Premier run complet sur le commit intermédiaire `1f635909d9413b055de29c824f9ea7e0433fffae` : échec. Les apostrophes utilisées dans les gestionnaires HTML ont cassé l'analyse de plusieurs scripts inline (`Unexpected identifier 'Grand'`). Les journaux ont permis d'identifier le défaut.
- Correction dans `index.html` : les guillemets des arguments des gestionnaires sont désormais encodés en entités HTML `&quot;`, décodées par le parseur HTML au moment du clic, sans casser le script contenant le balisage.
- Test ajouté dans `welcome_bubble.test.js` : vérifie la présence des trois contrôles indépendants et le branchement vers le narrateur courant.
- Suite complète finale : **463/463 réussis, 0 échec, 0 ignoré** sur le SHA exact `f126f91f9288f26c41334f0704476243300b293a` (workflow [#52188095971](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52188095971)).
- Régressions Bloc 1 : SUCCESS sur le même SHA (workflow [#52188096060](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52188096060)).
- Les workflows de provisions d'animaux en expédition et de validation de recherche active : SUCCESS sur le même SHA.
- Les journaux de la suite complète confirment 463 tests, 463 réussis, aucun échec ni test ignoré.

## Fichiers modifiés
- `index.html`
- `welcome_bubble.test.js`
- `SUIVI/LIVRAISON_BLOC1_V383_2026-12-28.md`
- `SUIVI/AVANCEMENT_HORAIRE.md`

## Déploiement
- Render a confirmé LIVE pour le commit final `f126f91f9288f26c41334f0704476243300b293a` : déploiement `dep-dcoptqh42hec73dmk010`.

## Limites honnêtes
- Les boutons lancent toujours la synthèse vocale du navigateur. Les timbres ne sont pas des enregistrements de comédiens distincts : les variations de hauteur existantes ne peuvent pas garantir une vraie voix de personnage. Aucun fichier audio professionnel ou voix clonée n'a été ajouté.
- La CI valide le branchement et le code ; elle ne remplace pas un essai d'écoute réel sur iPhone.

## Périmètre et suivi
- Bloc 1 uniquement ; Bloc 2 non commencé.
- Pourcentage officiel inchangé : amélioration d'interface et de narration, sans clôture d'une tâche métier pondérée.
- Aucun paiement, abonnement, facturation ou paramètre de paiement modifié.
- Prochain travail : poursuivre le parcours jouable de première partie de bout en bout, avec contrôle de la production, du chantier, de la résolution du mois et de la sauvegarde/reprise.
