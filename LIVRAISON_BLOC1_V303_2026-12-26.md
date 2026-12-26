# Livraison Bloc 1 — V303 — 26 décembre 2026

## Verrouillage terminal des projets communs

### Défaut corrigé
La fonction `advanceSharedProjects` ne filtrait pas les projets dont le statut était déjà `completed`. À partir du mois suivant leur achèvement, ils pouvaient être traités une nouvelle fois : débit de ressources, incrément de progression, ajout d'une nouvelle infrastructure et répétition des bonus de relation/moral.

Le moteur comporte maintenant un garde terminal au début de la boucle : tout projet achevé est ignoré définitivement.

### Test de bout en bout
Le nouveau scénario reproduit :
1. un projet presque achevé ;
2. l'absence du partenaire et la suspension ;
3. une sauvegarde et un rechargement ;
4. le retour du partenaire et l'étape finale ;
5. une seconde sauvegarde et un rechargement ;
6. l'exécution du mois suivant.

Vérifications : une seule étape finale facturée, une seule infrastructure, un seul bonus de relation (+5) et de moral (+2) par participant, un seul événement d'achèvement dans chaque historique. Le mois suivant, aucun stock, bonus, historique ou élément d'infrastructure ne change. L'audit confirme la cohérence du projet terminé et détecte une seconde infrastructure logique pour la même paire de factions.

### Commits
- Test initial qui formalise le défaut : [d3b4ffad](https://github.com/arnorafter/jeu-schtroumpfs/commit/d3b4ffad599b122e0ae4075844783711bb383cc0).
- Correctif moteur : [c726ad4d](https://github.com/arnorafter/jeu-schtroumpfs/commit/c726ad4de25431af9124c2d080c0b25b29369277).
- Test final et commit de référence : [97127dfa](https://github.com/arnorafter/jeu-schtroumpfs/commit/97127dfaeddbe503fe6f6d426f5c21809f6973d6).

### Validation
- Suite complète [GitHub Actions #51926166338](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51926166338) : **296/296 PASS, 0 échec**.
- Régressions ciblées [GitHub Actions #51926166276](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51926166276) : **SUCCESS**.
- Render : déploiement `dep-dcno8cnt1lnc73ap1kig`, **LIVE** sur le commit final `97127dfaeddbe503fe6f6d426f5c21809f6973d6`.
- Aucun test manuel iPhone/Safari revendiqué.

### Avancement et périmètre
Dernière base enregistrée dans V302 : 438 tâches, 340 terminées, 18 en cours, 80 à faire ; 79,6803652968 %. Delta métier V303 : +0,00 point. Le classeur source `maj69_2` n'a pas été récupéré pour un nouveau calcul et aucun statut métier n'est clôturé par ce seul correctif technique.

Réconciliation : sur `main`, `SUIVI/AVANCEMENT_HORAIRE.md` est ancien (V152 du 20/12/2026, base V86 à 79,46 %). Les fichiers `SUIVI/CONTINUITE_INTER_DISCUSSIONS.md` et `SUIVI/TABLEAU_MAITRE_COURSE_54_67.md` ne sont pas présents aux chemins demandés (404). Ils ne sont pas remplacés par des suppositions. Le travail de ce cycle reste sur la branche publiée `develop/bloc1-v136`.

Bloc 1 uniquement ; Bloc 2 fermé. Aucune règle économique ni aucun coefficient validé modifié. Aucune dépense ni activation de facturation.

### Prochaine étape
Tester plusieurs projets simultanés qui sollicitent le même village, l'addition des contributions et réserves, l'absence de doublons après plusieurs sauvegardes annuelles, puis l'application des infrastructures achevées au graphe de déplacement, limitée aux factions partenaires.
