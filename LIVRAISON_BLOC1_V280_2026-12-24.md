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
