# Livraison Bloc 1 — correctif ciblé affectations historiques (V137)

Date : 20 décembre 2026
Branche : `develop/bloc1-v136`
Périmètre : Bloc 1 — Personnages et économie uniquement.

## Constat vérifié sur la source publiée

Le moteur interprétait directement `person.job` dans le calcul mensuel. Une valeur de poste historique inconnue (par exemple `woodcutter_old`) pouvait donc être considérée comme un poste actif, alors que l'interface ne possède pas de choix correspondant. Le compteur UI pouvait également créer une catégorie de poste inattendue. Le contrat de test historique `legacy_job_single_source_contract.test.js` réclame une normalisation commune, mais sa suite complète ne correspond pas à la source actuelle : elle attend notamment `controller.check.js` et des API supplémentaires absentes.

## Correction intégrée

- Ajout de `SmurfEngine.effectiveJob` : les postes connus restent inchangés ; toute valeur inconnue ou absente est interprétée comme `rest`.
- Le champ `person.job` n'est pas réécrit : la valeur historique est conservée dans la sauvegarde.
- Le calcul mensuel, le plafond de travail effectif, le comptage des postes et la charge de fatigue utilisent le poste effectif normalisé.
- L'interface utilise le même contrat pour compter et afficher les postes et sélectionner le repos pour une affectation historique inconnue.
- Aucun coefficient, seuil de santé/fatigue, règle de production ou format de sauvegarde n'a été modifié.

## Régression ajoutée

`effective_job_legacy_contract.test.js` couvre les postes connus, les valeurs inconnues, la conservation de la valeur sauvegardée et l'absence de production d'un poste inconnu.

**Statut des tests :** test ajouté au dépôt, mais non exécuté dans cette livraison. Aucun PASS n'est revendiqué. La suite historique complète n'est pas exécutable de façon fiable tant que ses dépendances et générations de sources ne sont pas réconciliées. Une exécution Node sur un checkout exact de cette branche reste nécessaire.

## Suivi et validation

- Le classeur de référence disponible reste V86 : 426 tâches, 329 terminées, 19 en cours, 78 à faire, soit 79,46 %. Aucune tâche n'est clôturée par ce seul correctif.
- Les déclarations V134 (428 tâches) ne sont pas fusionnées faute de registre détaillé permettant une réconciliation ligne à ligne.
- Bloc 1 : EN COURS — NON TERMINÉ.
- Bloc 2 : NON COMMENCÉ.
- Validation navigateur/iPhone : non réalisée et non revendiquée.
- Render est configuré en auto-déploiement sur cette branche ; vérifier le dernier déploiement et le site après propagation.

## Prochaine action

Obtenir un checkout reproductible de la branche et exécuter le test ciblé ainsi que les tests compatibles avec la source actuelle ; ensuite poursuivre la comparaison des contrats de mission, soins, chantiers et sauvegardes. Ne pas importer les autres tests V134 avant d'avoir établi leurs dépendances et leur provenance.
