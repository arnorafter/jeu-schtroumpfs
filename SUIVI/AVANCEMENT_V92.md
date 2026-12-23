# Suivi d'avancement — V92

Date : 23 décembre 2026  
Classeur : `Suivi_avancement_Projet_Schtroumpfs_maj92.xlsx`  
Onglet de référence : `Avancement détaillé`

| Statut | Nombre |
|---|---:|
| Terminées | 336 |
| En cours | 20 |
| À valider | 0 |
| À faire | 72 |
| **Total** | **428** |

**Avancement pondéré : 80,84 %**  
Calcul : (336 + 20 × 0,5) / 428.  
V91 : 336 terminées, 19 en cours, 73 à faire, soit 80,72 %.  
Variation V91 → V92 : **+0,12 point**.

## Tâche passée en cours

« Simuler la production réelle, les soins, les animaux et la recherche des bâtiments ».

V238 apporte une campagne intégrée de 50 ans sur 12 graines pour chacune des trois factions : 36 trajectoires et 21 600 mois-village. Les trois factions achèvent chacune 12 ateliers, 12 infirmeries et 12 tours de guet. Aucune pénurie alimentaire ni aucun stock nul de nourriture, bois ou fibres n'est observé. Les soins, animaux, missions, chantiers, météo et sauvegardes/restaurations sont contrôlés.

La tâche reste **En cours**, pas terminée : les effets productifs et la recherche de tous les bâtiments/factions ne sont pas encore raccordés. Le registre de connaissance progresse actuellement pour les Bleus uniquement.

Preuve : `fifty_year_three_faction_building_services_simulation.test.js`, CI Bloc 1 : **155/155 PASS, 0 échec**, [run #51314001874](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51314001874).

## Limites

L'audit du moteur ne trouve pas encore de boucle réelle de dégradation/réparation des bâtiments. Aucun coefficient nouveau n'a été inventé. Tests réels navigateur/ordinateur/iPhone non revendiqués.

Une seule tâche a changé de statut. V91 reste conservé. Bloc 1 uniquement ; Bloc 2 non commencé.
