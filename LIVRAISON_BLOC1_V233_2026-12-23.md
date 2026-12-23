# Livraison Bloc 1 — V233

Date : 23 décembre 2026  
Périmètre : Personnages — vérification des noms et séparation canon/créations. Bloc 2 non commencé.

## Travail livré

- Audit des 15 personnages du roster joueur initial dans `index.html`.
- Ajout du champ `origin` à chaque fiche : `canonique_officiel`, `a_verifier_adaptation` ou `creation_prototype`.
- Harmonisation des appellations officielles : Schtroumpf bricoleur, Schtroumpf paysan, Schtroumpf costaud, Schtroumpf à lunettes et Schtroumpf gourmand.
- Conservation des personnages inventés pour le jeu, désormais clairement identifiés.
- Ajout de `character_roster_classification.test.js` et intégration à la suite CI Bloc 1.

## Résultat de l'audit

| Classification | Nombre | Noms |
|---|---:|---|
| Canonique officiel | 7 | Grand Schtroumpf, Schtroumpf bricoleur, Schtroumpf paysan, Schtroumpf costaud, Schtroumpf à lunettes, Schtroumpfette, Schtroumpf gourmand |
| Adaptation à confirmer | 3 | Curieux, Timide, Rêveur |
| Création du prototype | 5 | Joyeux, Malin, Sage, Pétillant, Agile |

Les personnages « à confirmer » ne sont pas présentés à tort comme des créations ou comme des canoniques certains. Le rapport détaillé et les références sont dans [AUDIT_ROSTER_PERSONNAGES_V233.md](./AUDIT_ROSTER_PERSONNAGES_V233.md).

## Validation

- CI Bloc 1 : **147/147 PASS, 0 échec** — [run #51292941119](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51292941119).
- Tâche #28 du classeur : clôturée après preuve automatisée.
- Aucun test réel iPhone/navigateur revendiqué.

## Avancement

- V87 : 332 terminées / 19 en cours / 77 à faire — 79,79 %.
- V88 : 333 terminées / 19 en cours / 76 à faire — **80,02 %**.
- Progression : **+0,23 point** ; une seule tâche changée de statut.
- Classeur V87 conservé ; V88 fourni comme nouveau fichier, sans remplacement de l'ancienne version.

## Références externes

- Site officiel des personnages : https://www.smurf.com/fr
- TV5MONDE, noms français des personnages : https://usa.tv5monde.com/en/blog/les-schtroumpfs-everything-you-ever-wanted-to-know-about-the-popular-cartoon-927498

## Limites et suite

L'audit ne clôt pas la finalisation des personnages emblématiques des deux autres factions, des personnages secondaires, ni les tests réels multi-écrans. La suite reste strictement dans le Bloc 1.
