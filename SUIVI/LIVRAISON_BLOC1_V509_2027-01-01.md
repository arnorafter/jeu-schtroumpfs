# V509 — Diagnostic des régressions CI de V508

Date : 1er janvier 2027  
Branche : `develop/bloc1-v136`

## Résultat de validation

La suite complète GitHub Actions #53113402302 a terminé en FAILURE sur le SHA exact `60584cdd8b3f9273191c0a7f5dce8a1da7236801`. Le checkout et l'installation de Node.js 22 ont réussi. Les tests ont été exécutés : 676 au total, 672 passés, 4 échoués.

Les quatre échecs identifiés dans les journaux :
1. `animal_mission_lifecycle.test.js:611` — « expedition delay prepays one additional month for its assigned animal ».
2. `animal_mission_provision_identity_guard.test.js:33` — compagnon historique identifié de façon unique.
3. `animal_mission_provision_identity_guard.test.js:79` — compatibilité historique d'un solde nourriture insuffisant.
4. `animal_mission_provision_identity_guard.test.js:122` — compatibilité des durées numériques et chaînes décimales.

Les workflows Bloc 1 #53113402238 (identité mensuelle), #53113402274 (provisions animaux) et #53113402248 (affectations/repos) sont également en FAILURE sur le même SHA.

## Conclusion

La validation stricte introduite en V508 a cassé des chemins de compatibilité de sauvegardes historiques. Elle doit être corrigée avant de considérer cette livraison comme saine. Aucun test vert final n'est revendiqué.

## Travail de ce cycle

Aucune modification moteur ou test n'a été effectuée dans ce cycle ; le diagnostic CI et la prochaine action ont été consignés dans `SUIVI/AVANCEMENT_HORAIRE.md` (commit documentaire `b5bb2a3168364c63185436ed4e6e1cd4a9d2bc8f`).

Avancement métier : delta +0. Pourcentages inchangés. Bloc 1 uniquement, Bloc 2 non commencé.

## Prochaine action

Rétablir la compatibilité des registres historiques incomplets tout en rejetant les totaux explicites contradictoires lorsque les composants sont fiables. Ajouter les quatre cas de régression, puis relancer les workflows ciblés et la suite complète sur le nouveau SHA.

Aucune dépense, facturation ou modification des paramètres de paiement.
