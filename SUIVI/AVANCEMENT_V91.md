# Suivi d'avancement — V91

Date : 23 décembre 2026  
Classeur : `Suivi_avancement_Projet_Schtroumpfs_maj91.xlsx`  
Onglet de référence : `Avancement détaillé`

| Statut | Nombre |
|---|---:|
| Terminées | 336 |
| En cours | 19 |
| À valider | 0 |
| À faire | 73 |
| **Total** | **428** |

**Avancement pondéré : 80,72 %**  
Calcul : (336 + 19 × 0,5) / 428.  
V90 : 335 terminées, 19 en cours, 74 à faire, soit 80,49 %.  
Variation V90 → V91 : **+0,23 point**.

## Tâche nouvellement terminée

« Tester les spécialisations sur des simulations de 50 ans ».

Simulation déterministe de 600 cycles mensuels pour chacune des trois factions, comparée à un témoin strictement identique où seule la compétence métier de chaque habitant est neutralisée au niveau 1. Les profils, traits, population, stocks initiaux, affectations et règles mensuelles restent identiques entre les deux scénarios.

Production cumulée mesurée (nourriture + bois + fibres + outils) :
- **Bleus : +7,76 %**
- **Schtroumpfs noirs : +8,28 %**
- **Village des filles : +14,55 %**

Ces résultats confirment que les compétences spécialisées ont un effet mesurable sur la production sur 50 ans. Ils ne constituent pas une validation de l'équilibre global des trois factions : les gains relatifs diffèrent, et la comparaison multi-graines avec chaînes complètes, coûts et bâtiments reste à faire. Aucun coefficient économique n'a été modifié.

Preuve : `ai_specialist_profiles_50_year_simulation.test.js`, exécuté dans la CI Bloc 1 : **153/153 PASS, 0 échec**, [run #51311857562](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51311857562).

Une seule tâche a changé de statut. V90 reste conservé. Tests réels navigateur/ordinateur/iPhone non revendiqués. Bloc 1 uniquement ; Bloc 2 non commencé.
