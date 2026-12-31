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


## Résultat final de validation — 31 décembre 2026

- Suite complète #602 / run `52972403000`, job `164011326474`, commit testé exactement `cef2fada91cc71f8be43e153f8e33d11bbe93dfc` : **SUCCESS — 668/668 PASS, 0 FAIL, 0 annulé, 0 ignoré**.
- Le journal complet a été récupéré et lu. Il confirme l'étape de checkout du commit exact, Node.js 22, l'exécution de tous les tests et le résumé TAP final. Durée : 16,08 s. Artifact : https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52972403000/artifacts/18332648509.
- Les cinq validations complémentaires sont également SUCCESS sur ce SHA moteur : provisions animales #259 (run 52972403061), identité animale #139 (52972402975), affectations/repos #733 (52972402988), recherche active #260 (52972403013), identité mensuelle #269 (52972402980).
- Conclusion : correction V501B techniquement validée ; aucune régression détectée par la suite complète et les validations ciblées. Les avertissements Node/actions de dépréciation ne sont pas des échecs de tests.
- Progression officielle inchangée ; Bloc 1 uniquement, Bloc 2 non commencé. Aucune dépense ni modification de paiement.
- Prochain travail : vérifier l'imputation mensuelle des coûts d'animaux en expédition et des charges d'exploitation des bâtiments, conformément au référentiel Bloc 1.
