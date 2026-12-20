# La Forêt Schtroumpfante — tableau de bord

Dernier relevé : **20 décembre 2026 — 14h40 (Europe/Paris)**  
Branche : `develop/bloc1-v136`  
Projet : Bloc 1 — Personnages et économie. Bloc 2 fermé.

## Avancement global

**79,56 % — dernier chiffre issu du classeur V87, non recalculé ce cycle** — delta horaire : **+0 point**. Le classeur de référence V87 n'est toujours pas publié dans cette branche ; aucun pourcentage par sous-bloc n'est donc certifié.

`🟩🟩🟩🟩🟩🟩🟩🟩🟩🟩🟩🟩🟩🟩🟩🟩🟩🟩🟩🟩░░░░░`  
Vert = réalisé (#00D65A) · Bleu = en cours (#008CFF) · Jaune = à faire (#FFE600) · Orange = difficulté (#FF7900) · Rose = critique (#FF35A8).

| Registre de référence V87 | Nombre |
|---|---:|
| Tâches terminées | 331 |
| Tâches en cours | 19 |
| Tâches à faire | 78 |
| Total | 428 |

Le pourcentage provient du registre détaillé V87. **Réserve de fiabilité :** le classeur V87 n'est pas encore publié dans cette branche GitHub ; le dépôt contient encore l'ancien classeur maj69_2. Un tableau secondaire de V87 affiche 329 tâches terminées alors que le registre et le compteur principal en affichent 331. Aucun statut n'a été modifié pour cette livraison. Les pourcentages par sous-bloc ne sont pas publiés tant que leur calcul à partir des tâches n'est pas réconcilié.

## Dernière livraison technique

- Livraison V142 : [commit 530b43c](https://github.com/arnorafter/jeu-schtroumpfs/commit/530b43cac37320cfb777f456225cb2ea799f659b).
- 6 tests réussis, 0 échec sur le workflow de régression Bloc 1.
- Render : livraison annoncée LIVE sur le commit applicatif contrôlé dans la note V142 ; l'interface navigateur/iPhone n'est pas certifiée.
- Site : [https://jeu-schtroumpfs.onrender.com](https://jeu-schtroumpfs.onrender.com).

## Chantier en cours

Audit croisé des contrats individuels de santé et d'affectation, repos, fatigue, soins, missions et sauvegardes. Prochaine étape : poursuivre l'intégration et les tests sans modifier les règles validées.

## Historique horaire

| Date/heure | Avancement | Delta | Livrable / preuve |
|---|---:|---:|---|
| 20/12/2026 13h45 | 79,56 % | +0 pt | V142, 6/6 tests, [commit](https://github.com/arnorafter/jeu-schtroumpfs/commit/530b43cac37320cfb777f456225cb2ea799f659b) |
| 20/12/2026 14h40 | 79,56 %* | +0 pt | Audit moteur et contrôles d'accès GitHub/Render ; aucune tâche du classeur clôturée |

Les relevés suivants doivent être ajoutés à la fin de ce tableau sans supprimer les entrées historiques.


## Relevé horaire — 20 décembre 2026, 14h40

- **Cumul :** 79,56 %* (dernier chiffre de V87, conservé sans recalcul).
- **Delta :** +0 point ; aucune tâche du classeur n'a été validée comme terminée pendant ce cycle.
- **Tâches :** 331 terminées, 19 en cours, 78 à faire — chiffres du registre V87, non revalidés par une nouvelle version du classeur.
- **Par bloc :** non publié ; la ventilation réelle par bloc n'est pas disponible dans les éléments vérifiés.
- **Chantier commencé :** audit des affectations individuelles et de la production mensuelle dans `engine.js`. Le contrôle du code confirme la normalisation des anciens métiers, le filtrage des personnes en mission et la détection des identités dupliquées ; aucune correction sûre n'a été isolée sans les tests sources.
- **Tests :** les 6/6 de V142 restent une preuve historique, pas un test exécuté dans ce cycle.
- **Render :** non vérifiable dans ce cycle : l'intégration Render n'a retourné aucun service et l'ouverture HTTP du site n'a pas fourni de réponse exploitable. Aucun statut LIVE ni commit déployé n'est revendiqué.
- **Prochaine action :** retrouver le classeur de référence et le jeu de tests exacts dans la branche, puis exécuter une régression ciblée avant toute modification du moteur.

\* Le 79,56 % est un chiffre historique du classeur V87 fourni dans la conversation ; il n'est pas une mesure recalculée depuis un classeur publié dans GitHub.
