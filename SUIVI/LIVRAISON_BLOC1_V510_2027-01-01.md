# V510 — compatibilité des registres partiels de provisions d'expédition

Date : 1er janvier 2027
Branche : `develop/bloc1-v136`

## État initial
Référentiel Bloc 1, rapport V508, diagnostic V509 et journal horaire relus. La continuité `SUIVI/CONTINUITE.md` n'existe pas dans le dépôt. Le moteur courant contenait toujours le contrôle introduit en V508 qui exigeait l'égalité entre le total explicite et la somme des deux composantes, même lorsque le champ historique des provisions d'équipe était absent.

## Défaut corrigé
Les sauvegardes historiques peuvent avoir un `totalProvisions` renseigné, un `animalProvisions` renseigné et aucun champ `provisions` pour l'équipe. Dans ce cas, l'absence du champ équipe ne signifie pas que sa contribution vaut explicitement zéro : elle est inconnue. Le contrôle strict d'égalité rejetait donc à tort :
- la prolongation avec compagnon du test `animal_mission_lifecycle.test.js:611` ;
- le compagnon historique avec total déjà renseigné du test `animal_mission_provision_identity_guard.test.js:33`.

Le contrôle d'égalité stricte n'est désormais appliqué que lorsque les deux composantes `provisions` et `animalProvisions` sont explicitement présentes. Les contrôles de finitude, de non-négativité et de couverture minimale des composantes connues restent actifs. Un total explicite contradictoire lorsque les deux composantes sont connues reste rejeté avant débit.

## Fichier modifié
- `engine.js` — commit `dada5ce1a38b35fab1b1267187b4de67b14b713d`.

## Tests et limites de validation
Les cas de régression existants couvrent les prolongations, les compagnons historiques, les soldes alimentaires manquants et les durées numériques/chaînes. Aucun test local n'est revendiqué. La recherche des exécutions GitHub Actions pour le SHA exact `dada5ce1a38b35fab1b1267187b4de67b14b713d` via l'événement push n'a retourné aucun run au moment de ce rapport. Il n'est donc pas possible de revendiquer une suite verte ni de confirmer que les quatre échecs sont tous corrigés. Le contrôle CI reste à faire sur ce SHA exact.

## Avancement
Delta métier : +0. Aucun pourcentage modifié. Cette correction restaure une compatibilité de sauvegarde ; elle ne clôt pas une tâche métier supplémentaire. Bloc 1 uniquement ; Bloc 2 non commencé.

## Prochaine action
Obtenir et vérifier le run complet sur le SHA V510, consulter les journaux, puis corriger tout échec restant. En particulier, le cas de solde alimentaire historique et celui de durée décimale doivent être confirmés par exécution, pas seulement par inspection.

Aucune dépense, facturation ou modification des paramètres de paiement.
