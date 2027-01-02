# Tâche 12/15 — audit des spécialisations des factions

Date de validation : 2 janvier 2027  
Branche : `develop/bloc1-v136`

## Couverture vérifiée

- Les trois factions disposent chacune de 15 profils de résidents distincts, avec métier, trait et compétences propres.
- L'initialisation fusionne les compétences spécialisées sans écraser les valeurs déjà présentes dans une sauvegarde.
- Les profils de spécialisation influencent réellement le facteur de travail mensuel.
- Les tests de simulation comparent les profils spécialisés à une base neutralisée sur 600 mois et 12 graines appariées pour chacune des trois factions.

## Résultats mesurés

Sur le test `ai_specialist_profiles_50_year_12_seed_simulation.test.js`, exécuté dans la suite complète finale :

| Faction | Gain moyen de production | Fourchette sur 12 graines |
|---|---:|---:|
| Bleus | +1,45 % | +1,37 à +1,52 % |
| Noirs | +1,88 % | +1,88 à +1,88 % |
| Amazones | +1,52 % | +1,47 à +1,59 % |

Aucun mois de pénurie alimentaire supplémentaire n'a été observé dans la comparaison spécialisée/neutre : 0 mois pour les deux variantes de chaque faction.

## Limite à ne pas masquer

Ces résultats démontrent que les profils spécialisés produisent un gain réel et reproductible face à des compétences neutralisées. Ils **ne démontrent pas** que les trois factions sont parfaitement équilibrées entre elles. Aucun seuil d'écart inter-factions ni aucune règle officielle de compensation n'est défini dans cette fiche ; je n'ajoute donc aucun coefficient ou bonus correctif arbitraire.

## Validation CI

- SHA final testé : `f0ba9153963faa3f116885a3fdbef3732601dd4a`.
- Suite complète GitHub Actions #53340747057 : **SUCCESS, 755/755, zéro échec**.
- Le journal confirme les tests `ai_faction_character_rosters.test.js`, `ai_resident_skill_profile_merge.test.js`, `ai_specialist_profiles_50_year_simulation.test.js` et `ai_specialist_profiles_50_year_12_seed_simulation.test.js`.

**Statut : audit de spécialisation validé.** L'équilibrage inter-factions reste explicitement non revendiqué tant qu'un critère officiel de compensation n'est pas fourni.
