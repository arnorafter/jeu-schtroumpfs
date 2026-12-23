# Audit du roster de départ — V233

Date : 23 décembre 2026  
Périmètre : roster joueur initial de 15 personnages dans `index.html`.

## Résultat de la vérification

Le roster distingue maintenant trois catégories explicites, sans supprimer ni réécrire les personnages créés pour le jeu :

| Catégorie technique | Nombre | Personnages |
|---|---:|---|
| `canonique_officiel` | 7 | Grand Schtroumpf, Schtroumpf bricoleur, Schtroumpf paysan, Schtroumpf costaud, Schtroumpf à lunettes, Schtroumpfette, Schtroumpf gourmand |
| `a_verifier_adaptation` | 3 | Curieux, Timide, Rêveur |
| `creation_prototype` | 5 | Joyeux, Malin, Sage, Pétillant, Agile |

Les sept noms canoniques sont alignés sur les appellations françaises publiées par le site officiel des Schtroumpfs. Les trois personnages de la catégorie intermédiaire ne sont pas présentés comme des créations : leur présence dans certaines adaptations doit être confirmée avant de leur attribuer un statut canonique définitif. Les cinq derniers sont explicitement identifiés comme créations du prototype ; cela ne prétend pas démontrer qu'aucun personnage homonyme n'existe dans l'ensemble des adaptations.

## Modifications

- Ajout du champ `origin` à chacun des 15 personnages du roster initial.
- Correction des noms affichés des personnages canoniques : « Schtroumpf bricoleur », « Schtroumpf paysan », « Schtroumpf costaud », « Schtroumpf à lunettes » et « Schtroumpf gourmand ».
- Conservation des noms et des profils de gameplay existants pour les créations.
- Ajout d'une régression automatisée qui vérifie le nombre de personnages, l'exhaustivité des catégories et les noms attendus.

## Références de vérification

- Site officiel, personnages et appellations françaises : https://www.smurf.com/fr
- Présentation TV5MONDE des noms français des personnages : https://usa.tv5monde.com/en/blog/les-schtroumpfs-everything-you-ever-wanted-to-know-about-the-popular-cartoon-927498

## Limites

Cet audit couvre uniquement le roster initial effectivement présent dans le prototype. Il ne valide pas encore les personnages des deux autres factions ni l'ensemble des personnages secondaires (Gargamel, Azraël, Tempête, Saule, Bouton d'Or, Lily, etc.). Il ne clôt donc pas la tâche distincte de finalisation exhaustive des personnages emblématiques.
