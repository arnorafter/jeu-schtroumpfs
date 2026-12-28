# Livraison Bloc 1 — V404 : sécuriser les transitions de narration · 28 décembre 2026

Branche : `develop/bloc1-v136`

## Travail livré

- Le changement d'écran vers l'accueil interrompt une narration laissée par l'écran précédent.
- L'ouverture d'un tutoriel contextuel interrompt également une voix précédente avant d'afficher son explication.
- L'ouverture du guide général passe elle aussi par le nettoyage vocal partagé, afin qu'aucune narration ne continue derrière un nouvel écran.
- Le test d'intégration de la planche d'accueil couvre les trois boutons réels : Grand Schtroumpf, Schtroumpfette et Schtroumpf à lunettes.
- Pour chaque bouton, le test vérifie le dialogue sélectionné, le statut local de démarrage et de lecture, puis la fermeture de l'introduction pendant la lecture.
- Après fermeture, la synthèse vocale est annulée, le narrateur et les références de contrôle sont effacés, le statut est vidé, le libellé exact du bouton est restauré et un callback tardif ne peut pas réactiver le panneau.

## Historique des vérifications et corrections de tests

- Les premières exécutions ont révélé des tests de transition incomplets : dépendance `document` non injectée dans les harnesses, assertion de tutoriel restée à l'ancien nombre d'arrêts, puis échappement de parenthèse incorrect dans un sélecteur.
- Les journaux des runs en échec ont été consultés ; les tests ont été corrigés sans modifier les règles du jeu ni les coefficients économiques.
- Le dernier correctif de harness isole explicitement `showWelcome` et injecte les dépendances navigateur et la routine de nettoyage.

## Validation finale

- Commit exact testé : `f1355fe668e760f1a27448c320860f2a9197ff7e`.
- Workflow complet [#52293412808](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52293412808) : **SUCCESS — 489/489**, 120 fichiers de test, 0 échec, 0 annulation, 0 test ignoré.
- Le journal du job confirme le résumé TAP et le succès du job.
- Tête de branche vérifiée après le workflow : `f1355fe668e760f1a27448c320860f2a9197ff7e` ; aucun commit applicatif postérieur au SHA testé.

## Périmètre et suite

Bloc 1 uniquement. Bloc 2 non commencé. Aucune règle économique, donnée de sauvegarde ou valeur de progression officielle modifiée. Aucun changement de facturation et aucune dépense.

Prochaine priorité : reprendre le parcours fonctionnel du Bloc 1 — affectations des habitants, production mensuelle, constructions et sauvegarde/reprise — en s'appuyant sur les contrats déjà testés, sans repartir sur des modifications de narration redondantes.
