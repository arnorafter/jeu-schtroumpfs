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
- La suite complète GitHub Actions est en cours ; la tâche ne sera déclarée validée qu'après succès du workflow global.

## Fichiers modifiés

- `engine.js`
- `person_fatigue_skill_trait_contract.test.js`
- `active_research_workforce.test.js`
