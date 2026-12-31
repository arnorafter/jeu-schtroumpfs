# V501 — diagnostic CI et correction regex

Date : 31 décembre 2026.

## État constaté
- Branche : `develop/bloc1-v136`.
- Le workflow complet #601 / run `52964432215`, SHA exact `f0751198c6b6ff21ef00a11d71d2e32ec4b29cc6`, a terminé en échec.
- Artifact du journal TAP : `18329877167`.
- Bilan : 667 PASS / 1 FAIL sur 668. Échec du test `expedition animal duration keeps numeric and decimal-string compatibility`, test 171, ligne 122.
- Cause : motif regex avec antislashs doublés dans les deux fonctions de validation de durée ; la chaîne décimale valide `' 1.2 '` était rejetée.

## Correction
- Fichier modifié : `engine.js`.
- Les deux motifs regex sont corrigés pour reconnaître chiffres et décimales explicitement, sans réintroduire de coercition implicite des booléens, tableaux ou objets.
- Commit : `cef2fada91cc71f8be43e153f8e33d11bbe93dfc`.
- Aucun paramètre de gameplay, coût ou coefficient modifié.

## Revalidation lancée
Tous les workflows de validation ont été déclenchés sur le SHA exact `cef2fada91cc71f8be43e153f8e33d11bbe93dfc`.
- Suite complète #603 : run `52972403000`, QUEUED au relevé.
- Provisions animales #259 : run `52972403061`, QUEUED.
- Identité animale #139 : run `52972402975`, QUEUED.
- Régressions affectations/repos, identité mensuelle et recherche active également en attente.

Aucun résultat PASS n'est revendiqué pour le correctif tant que les journaux et statuts finaux n'ont pas été lus.

## Périmètre
Bloc 1 uniquement. Bloc 2 non commencé. Progression officielle inchangée. Aucun coût ni changement de facturation ou de paiement.
