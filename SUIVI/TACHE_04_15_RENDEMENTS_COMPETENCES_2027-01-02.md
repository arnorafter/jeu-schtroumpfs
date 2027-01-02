# Tâche 4/15 — Rendements de récolte et d'extraction selon les compétences

Date : 2027-01-02  
Branche : develop/bloc1-v136

## Règles appliquées

- Les récoltes mensuelles utilisent déjà la compétence de domaine : agriculture pour les jardiniers, observation pour les cueilleurs, construction pour les bâtisseurs. Fatigue, santé, maladie et traits continuent de moduler le rendement.
- L'extraction en expédition utilise désormais la moyenne de compétence exploration de l'équipe (à défaut, la compétence générale).
- Barème d'extraction simple : 5 unités à compétence 1, puis +0,25 unité par niveau ; maximum 6 unités à compétence 5.
- Le rendement reste plafonné par le stock réellement disponible dans le biome.
- La compétence moyenne est enregistrée dans la mission au départ pour que le rendement soit stable jusqu'au retour. Les anciennes sauvegardes sans cette donnée conservent le rendement de base de 5.

## Intégration

- `engine.js` : helper `expeditionExtractionYield` et rendement appliqué au retour de mission ; transmission de la compétence moyenne pour les missions IA.
- `index.html` : transmission de la compétence moyenne pour les expéditions du joueur.
- `expedition_extraction_skill_yield.test.js` : tests des rendements mensuels, du barème d'extraction, du plafond par stock et de la transmission des compétences joueur/IA.
- Le workflow `.github/workflows/full-suite.yml` inclut automatiquement tous les fichiers `*.test.js` à chaque push sur la branche.

## Validation

Tâche clôturée sur l'intégration et l'ajout des tests. L'exécution GitHub Actions du dernier commit reste à confirmer ; aucun résultat vert n'est revendiqué tant que le workflow n'a pas terminé.
