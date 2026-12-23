# Suivi d'avancement — V89

Date : 23 décembre 2026  
Classeur : `Suivi_avancement_Projet_Schtroumpfs_maj89.xlsx`  
Onglet de référence : `Avancement détaillé`

| Statut | Nombre |
|---|---:|
| Terminées | 334 |
| En cours | 19 |
| À faire | 75 |
| **Total** | **428** |

**Avancement pondéré : 80,26 %**  
Calcul : (334 + 19 × 0,5) / 428.  
V88 : 333 terminées, 19 en cours, 76 à faire, soit 80,02 %.  
Variation V88 → V89 : **+0,23 point**.

## Tâche nouvellement terminée
« Vérifier et finaliser les personnages emblématiques de chaque peuple » — les rosters IA des trois factions sont désormais différenciés et comprennent 15 habitants chacun, avec identifiants, rôles, traits et compétences propres.

- **Bleus :** 9 personnages canoniques documentés (Grand Schtroumpf, Schtroumpfette, Schtroumpf à lunettes, Schtroumpf costaud, Schtroumpf farceur, Schtroumpf bricoleur, Schtroumpf grognon, Schtroumpf paysan, Schtroumpf gourmand) et 6 PNJ de prototype.
- **Village des filles :** Saule, Tempête, Bouton d'Or, Lily et Menthe, personnages documentés officiellement, et 10 PNJ de prototype.
- **Schtroumpfs noirs :** 15 identités numérotées et différenciées, explicitement classées comme adaptation du jeu ; aucun nom canonique individuel non documenté n'est inventé.

Preuve : test de la factory réelle `makeAIResidents(faction)` ajouté à la CI Bloc 1 : **148/148 PASS, 0 échec**, [run #51301596427](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51301596427).

Références officielles : [personnages](https://www.smurf.com/fr), [BD Les Schtroumpfs Noirs](https://www.smurf.com/fr/comics?page=6), [Menthe, Tempête et Bouton d'Or](https://www.smurf.com/fr/comics).

Une seule tâche a changé de statut. V88 reste conservé. Les personnages secondaires hors rosters et les tests réels navigateur, ordinateur et iPhone restent ouverts. Bloc 1 uniquement ; Bloc 2 non commencé.
