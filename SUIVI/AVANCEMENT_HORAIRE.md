# La Forêt Schtroumpfante — tableau de bord

Dernier relevé : **20 décembre 2026 — 15h40 (Europe/Paris)**  
Branche : `develop/bloc1-v136`  
Projet : Bloc 1 — Personnages et économie. Bloc 2 fermé.

## Avancement global

**79,56 % — dernier chiffre issu du classeur V87, non recalculé ce cycle** — delta horaire : **+0 point**. Le classeur de référence V87 n'est toujours pas publié dans cette branche ; aucun pourcentage par sous-bloc n'est donc certifié.

Barre segmentée par statut (total 100 %) : **77,34 % réalisé** (#00D65A) · **4,44 % en cours** (#008CFF) · **18,22 % à faire** (#FFE600). Orange #FF7900 = difficulté · Rose #FF35A8 = critique. Le cumul pondéré reste 79,56 % (terminé + moitié des tâches en cours).

| Registre de référence V87 | Nombre |
|---|---:|
| Tâches terminées | 331 |
| Tâches en cours | 19 |
| Tâches à faire | 78 |
| Total | 428 |

Le pourcentage provient du registre détaillé V87 disponible dans la conversation : 428 lignes de tâches, 331 terminées, 19 en cours, 78 à faire. Le tableau secondaire de V87 affiche 329 terminées ; le registre détaillé et le compteur principal affichent 331. Le classeur V87 n'est pas encore synchronisé dans GitHub. Les pourcentages par bloc ne sont pas publiés car aucune correspondance explicite des lignes vers les blocs n'est définie.

## Dernière livraison technique

- Livraison V142 : [commit 530b43c](https://github.com/arnorafter/jeu-schtroumpfs/commit/530b43cac37320cfb777f456225cb2ea799f659b).
- 6 tests réussis, 0 échec sur le workflow de régression Bloc 1.
- Render : au début du relevé 15h40, l'API confirme le service LIVE sur le commit b22436f, égal au HEAD de branche ; le rendu navigateur/iPhone n'est pas certifié.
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


## Relevé horaire — 20 décembre 2026, 15h40 (Europe/Paris)

- **Cumul : 79,56 %** — calculé depuis les 428 lignes de la feuille `Avancement détaillé` du classeur V87 présent dans la conversation : (331 terminées + 19 × 0,5) / 428.
- **Delta : +0 point** — aucune tâche nouvellement clôturée ; aucun pointillé de delta.
- **Histogramme par statut :** 331/428 = 77,34 % terminées (vert #00D65A) ; 19/428 = 4,44 % en cours (bleu #008CFF) ; 78/428 = 18,22 % à faire (jaune #FFE600). Les couleurs orange #FF7900 et rose #FF35A8 restent réservées aux difficultés et alertes critiques.
- **Tâches :** 331 terminées, 19 en cours, 78 à faire, 428 au total. Le tableau secondaire du classeur V87 indique encore 329 terminées ; le registre détaillé comporte bien 331 lignes « Terminé ». Aucun statut n'a été changé.
- **Par bloc :** non calculable de façon fiable : le registre ne porte pas de correspondance explicite entre ses lignes et les blocs de pilotage. Aucun pourcentage de Bloc 1 ou Bloc 2 n'est inventé.
- **Chantier commencé :** réconciliation des sources et vérification de la chaîne de livraison. Le classeur V87 de la conversation est plus récent que le V76 présent dans la Bibliothèque ; V87 n'est pas encore synchronisé dans GitHub.
- **GitHub :** HEAD au début du cycle `b22436f3b36a991e569304a46aff1a242048bb45`. Livraisons documentaires V143 : [commit initial b138626](https://github.com/arnorafter/jeu-schtroumpfs/commit/b1386264d138d66367457785836ea05c6f89cc82), puis [actualisation visuelle 30d467f](https://github.com/arnorafter/jeu-schtroumpfs/commit/30d467fd33d539e16cb68252a876791277d6c2cf).
- **Tests :** aucun test exécuté pendant ce cycle. Les 6/6 de V142 restent une preuve historique. Le checkout local a échoué car l'environnement ne résout pas `github.com`; aucun correctif moteur n'a été livré sans exécution reproductible.
- **Render :** service Static Site `jeu-schtroumpfs`, auto-deploy actif. Après publication du tableau de bord, Render confirme le déploiement `dep-dcjuiq8m7kps73a3ur50`, commit `30d467fd33d539e16cb68252a876791277d6c2cf`, statut `live`, identique au HEAD de branche. Le rendu HTTP HTTPS n'a pas été lisible par le vérificateur web ; la preuve LIVE et le SHA proviennent de l'API Render.
- **Prochaine action :** faire exécuter les tests sur un checkout exact du commit courant, puis poursuivre les corrections ciblées des affectations, missions et sauvegardes. Bloc 2 reste fermé.
- **Preuve détaillée :** [Livraison V143](LIVRAISON_BLOC1_V143_2026-12-20_1540.md).
