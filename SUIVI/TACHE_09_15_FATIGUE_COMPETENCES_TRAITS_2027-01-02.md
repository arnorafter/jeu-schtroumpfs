# Tâche 9/15 — Fatigue et efficacité selon les compétences et traits individuels

Date : 2027-01-02
Branche : `develop/bloc1-v136`

## Règle intégrée

- L'efficacité de production reste calculée par métier à partir de la compétence de domaine, des traits compatibles, de la fatigue, de la santé et de la maladie.
- La charge de fatigue mensuelle des habitants actifs dépend désormais de leur efficacité personnelle dans le métier exercé.
- Le calcul compare le facteur personnel au facteur de référence d'un résident de niveau 1 pour ce métier : le niveau de fatigue de référence est donc conservé pour un profil neutre de niveau 1.
- À charge de travail identique, une compétence plus élevée et un trait favorable au métier réduisent la fatigue accumulée ; un trait défavorable l'augmente.
- Le facteur de modulation est borné entre 0,8 et 1,2 pour éviter les écarts excessifs.
- Les habitants forcés au repos conservent leur récupération actuelle ; les membres en mission conservent leur règle de fatigue de mission. La capacité de travail de 60 % n'est pas modifiée.

## Tests

- `person_fatigue_skill_trait_contract.test.js` couvre le niveau de référence, l'effet d'une compétence élevée, les traits favorables/défavorables et le repos forcé.
- `active_research_workforce.test.js` vérifie que la fatigue d'un chercheur dépend aussi de sa compétence et de ses traits.
- La tâche est **validée** sur le SHA final `f0ba9153963faa3f116885a3fdbef3732601dd4a`. La suite complète GitHub Actions #53340747057 est **SUCCESS : 755/755, zéro échec**. Le journal confirme l'inclusion et le succès de `person_fatigue_skill_trait_contract.test.js` et `active_research_workforce.test.js`. Le niveau 1 conserve sa charge de référence ; compétence et traits modulent la fatigue dans les bornes documentées. Le repos forcé, les missions et le plafond de 60 % restent inchangés.

## Fichiers modifiés

- `engine.js`
- `person_fatigue_skill_trait_contract.test.js`
- `active_research_workforce.test.js`
