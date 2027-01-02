# Tâche 10/15 — Effets économiques des animaux, des soins et de la recherche

Date : 2027-01-02  
Branche : `develop/bloc1-v136`

## Audit et règles vérifiées

- **Animaux au village** : chaque compagnon disponible entraîne une dépense alimentaire mensuelle selon son espèce. Les soins augmentent sa santé et sa confiance et réduisent sa fatigue ; en cas de ration insuffisante, ses conditions se dégradent.
- **Animaux en mission** : ils ne sont pas nourris une seconde fois par le village pendant leur réservation ; leurs provisions de mission restent débitées séparément.
- **Protection alimentaire IA** : la demande alimentaire des animaux est intégrée au seuil de réserve. Elle peut donc augmenter la priorité de production alimentaire avant les postes discrétionnaires.
- **Soins des habitants** : un poste de soigneur n'est réservé que lorsqu'une infirmerie existe et qu'un besoin médical réel est présent. Le traitement consomme la dose complète de médicaments ; aucun effet complet n'est accordé contre une dose partielle.
- **Recherche** : un projet actif et des réserves suffisantes sont nécessaires pour affecter un chercheur. La progression provient du travail effectif et est enregistrée dans le registre du projet.
- Le plafond commun de 60 % des habitants actifs reste applicable ; les coûts d'animaux, de soins et la production de recherche sont comptabilisés dans leurs registres respectifs.

## Tests ajoutés

`animal_care_research_economy_contract.test.js` couvre :
1. le coût alimentaire des animaux au village, l'évolution de leur condition et l'exclusion des animaux en mission ;
2. l'augmentation du seuil de sécurité alimentaire IA due aux compagnons ;
3. la coexistence des soins et de la recherche dans la boucle mensuelle, avec contrôle du plafond de main-d'œuvre et des débits de ressources.

## Fichiers

- `animal_care_research_economy_contract.test.js` — nouveaux tests intégrés.
- `engine.js` — audit du comportement existant ; aucune règle économique ni aucun coefficient n'a été changé.

## Validation

La validation est confirmée sur le SHA final `f0ba9153963faa3f116885a3fdbef3732601dd4a` : suite complète #53340747057 **SUCCESS, 755/755, zéro échec**. Le journal confirme l'inclusion de `animal_care_research_economy_contract.test.js`. Les dépenses alimentaires des animaux, leur exclusion lorsqu'ils sont en mission, la réservation du soigneur et la progression effective de la recherche restent couvertes ; aucun coefficient économique n'a été changé.
