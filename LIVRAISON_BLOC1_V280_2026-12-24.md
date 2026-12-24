# Livraison V280 — vérification des compétences dans la production mensuelle

Date : 24 décembre 2026
Périmètre : Bloc 1 uniquement.

## Audit moteur

La relecture de `personWorkFactor` et de `monthly` confirme que les compétences de domaine sont reliées aux stocks réellement produits :
- agriculture → récolte cultivée ;
- observation → cueillette alimentaire, bois et fibres ;
- construction → bois et connaissance pratique ;
- soin → production de remèdes.

Les compétences de domaine explicites remplacent la compétence générale pour le métier correspondant ; les facteurs de fatigue, santé, maladie et traits continuent ensuite de moduler l'efficacité. Aucun coefficient de production n'a été changé.

## Tests ajoutés

Nouveau fichier `person_skill_production_contract.test.js` :
- compétence agriculture 5 : efficacité 1,05 et production alimentaire de printemps correspondante ;
- observation 5 : effets vérifiés sur nourriture, bois et fibres ;
- construction 5 : effets vérifiés sur bois et connaissance pratique ;
- soin 5 : effet vérifié sur la production de remèdes.

Le test est intégré au workflow `.github/workflows/bloc1-regressions.yml`, à la fois dans les chemins déclencheurs et dans la commande de tests.

## Validation

- Workflow déclenché sur le commit `f0d5b32e31a88b524bf8e9e733bdcbaa040d9523`.
- Résultat GitHub Actions : échec avant la première étape ; job sans étapes exposées, aucune sortie de test ni journal téléchargeable.
- Les contrats sont donc enregistrés mais non déclarés PASS.
- Aucun déploiement Render LIVE n'est revendiqué.

## Avancement

- Progression officielle : +0 point ; aucune tâche du classeur clôturée.
- Aucun taux global ou taux officiel Bloc 1 recalculé.
- Bloc 1 reste ouvert ; Bloc 2 reste fermé.


## Diagnostic runner GitHub Actions — 24/12/2026

- Le dépôt est privé (métadonnée GitHub vérifiée : `private=true`).
- Ajout du workflow isolé `.github/workflows/bloc1-diagnostic.yml` : il ne fait qu'afficher un marqueur de démarrage, installer Node 22, afficher les versions Node/npm et exécuter trois contrats ciblés.
- Exécution #1 du workflow diagnostic : run `51578863604`, job `159415615701`, résultat `failure` avant la première étape ; `steps=null`, `logs_url=null`, téléchargement des logs en 404.
- Ce résultat reproduit le même échec avec un workflow minimal indépendant des tests métier. Il démontre que les erreurs précédentes ne permettent pas d'accuser les tests ni le moteur : le runner GitHub ne démarre pas.
- La cause précise (quota/limite de minutes ou de dépenses du dépôt privé, restriction de facturation ou incident de service runner) n'est pas exposée par les endpoints disponibles ; je ne la présente pas comme confirmée. L'annotation GitHub du check-run est le diagnostic déterminant à consulter.
- Aucun changement de visibilité du dépôt, aucune activation payante, aucun ajout de carte et aucune dépense n'ont été effectués.
- Avancement officiel : +0 point ; tests métier toujours non validés tant qu'ils ne sont pas exécutés.

- Nouvelle tentative du job diagnostic via `rerun_workflow_job` : second job `159415997338`, même résultat `failure` sans étape ni journal. Le problème est reproductible et non un simple incident ponctuel.
