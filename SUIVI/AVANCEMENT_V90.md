# Suivi d'avancement — V90

Date : 23 décembre 2026  
Classeur : `Suivi_avancement_Projet_Schtroumpfs_maj90.xlsx`  
Onglet de référence : `Avancement détaillé`

| Statut | Nombre |
|---|---:|
| Terminées | 335 |
| En cours | 19 |
| À valider | 0 |
| À faire | 74 |
| **Total** | **428** |

**Avancement pondéré : 80,49 %**  
Calcul : (335 + 19 × 0,5) / 428.  
V89 : 334 terminées, 19 en cours, 75 à faire, soit 80,26 %.  
Variation V89 → V90 : **+0,23 point**.

## Tâche nouvellement terminée

« Relier les compétences individuelles aux métiers et à la fatigue ».

La fonction d'initialisation des factions IA complète maintenant les compétences métier manquantes sans écraser les valeurs déjà présentes. Ces compétences sont utilisées par `personWorkFactor` pour calculer le rendement du métier exercé. Les coefficients économiques et les règles de fatigue/santé existants n'ont pas été modifiés.

Preuve : `ai_resident_skill_profile_merge.test.js`, qui couvre les trois factions, la fusion des compétences, la conservation des valeurs personnalisées et l'effet d'une compétence spécialisée sur le facteur de travail. CI Bloc 1 : **150/150 PASS, 0 échec**, [run #51307759922](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51307759922).

Une seule tâche a changé de statut. V89 reste conservé. Les simulations longues comparatives et les tests réels navigateur/iPhone restent ouverts. Bloc 1 uniquement ; Bloc 2 non commencé.
