# Livraison Bloc 1 — validation automatisée du correctif repos / fatigue météo (V142)

Date : 20 décembre 2026
Branche : `develop/bloc1-v136`
Périmètre : Bloc 1 — Personnages et économie exclusivement.

## Résultat des tests

Le workflow GitHub Actions `Bloc 1 — régressions affectations et repos` a exécuté les tests sur un checkout exact du commit `f3529ee55f23b171297357309a463fab22dcc958`, avec Node.js 22.24.0.

Résultat : 6 tests réussis, 0 échec.
- Normalisation des postes connus et anciens postes inconnus.
- Conservation de la valeur historique sauvegardée.
- Absence de production active pour une affectation inconnue.
- Repos effectif et fatigue de tempête.
- Récupération santé mensuelle des habitants au repos effectif.
- Repos forcé sous plafond mensuel et protection contre la fatigue de tempête.

Le premier passage du workflow est conservé dans l'historique avec son échec initial : il a permis d'identifier le défaut de fatigue météo des habitants au repos forcé. Le correctif V141 a ensuite été validé par le second passage.

Le commit de tête après le test est `a8d772ec9ac9d660036912d47736724f91ffe482`. La comparaison GitHub confirme que son unique changement par rapport au commit testé est l'ajout de cette note V141 ; le moteur et les tests sont donc identiques.

## Déploiement

Render a déployé le commit de tête `a8d772ec9ac9d660036912d47736724f91ffe482` avec le statut LIVE. Le site est publié sur `https://jeu-schtroumpfs.onrender.com`. Le rendu interactif n'a pas été testé dans un navigateur ni sur iPhone.

## Suivi du classeur

Le classeur V87 fourni dans la conversation a été inspecté :
- registre détaillé : 428 lignes de tâches, 331 terminées, 19 en cours, 78 à faire ;
- le compteur principal du tableau de bord affiche 331 terminées ;
- un tableau secondaire du même tableau de bord affiche encore 329 terminées.

Cette incohérence de synthèse n'affecte pas les statuts du registre. Aucun statut n'est changé et aucune tâche n'est clôturée par cette livraison. Le V87 n'est pas encore présent sur la branche GitHub ; le seul classeur XLSX retrouvé dans l'arborescence de la branche est l'ancien `Suivi_avancement_Projet_Schtroumpfs_maj69_2.xlsx`. La synchronisation du classeur de référence avec GitHub reste donc à traiter avant de le considérer comme source centrale publiée.

## Avancement

Aucun point de progression n'est acquis : delta +0. La correction moteur, les tests et le déploiement ne sont pas assimilés à des tâches du registre terminées.

Bloc 1 reste en cours. Bloc 2 non commencé.
