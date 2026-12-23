# Livraison Bloc 1 — V234

Date : 23 décembre 2026  
Périmètre : personnages emblématiques et rosters des trois factions. Bloc 2 non commencé.

## Travail livré

- La factory réelle `makeAIResidents(faction)` construit désormais trois rosters IA distincts de 15 habitants.
- Chaque habitant possède un identifiant unique, une identité, un rôle, des traits, des compétences et une origine explicite.
- Les règles d'affectation des métiers et l'état initial de repos des habitants IA sont conservés ; cette livraison ne modifie pas les coefficients économiques ni les systèmes de fatigue.

## Roster bleu

9 personnages canoniques référencés officiellement : Grand Schtroumpf, Schtroumpfette, Schtroumpf à lunettes, Schtroumpf costaud, Schtroumpf farceur, Schtroumpf bricoleur, Schtroumpf grognon, Schtroumpf paysan et Schtroumpf gourmand. Six PNJ complémentaires sont explicitement classés comme créations de prototype.

## Village des filles

Saule, Tempête, Bouton d'Or, Lily et Menthe sont intégrées avec des profils inspirés de leurs descriptions officielles. Dix PNJ complémentaires sont classés comme créations de prototype.

## Schtroumpfs noirs

15 identités de jeu numérotées avec profils et traits différenciés. Elles sont marquées `adaptation_univers_jeu` : le site officiel décrit les Schtroumpfs noirs comme des Schtroumpfs transformés par la mouche Bzz, mais ne documente pas de liste de noms individuels canoniques. Le jeu ne présente donc pas de noms inventés comme des personnages officiels.

## Validation

- Test ajouté : `ai_faction_character_rosters.test.js`.
- Le test exécute la factory réelle extraite de `index.html` pour les trois factions.
- Vérifications : 15 habitants par faction, identifiants/noms uniques, profils présents, personnages officiels attendus, et classification explicite des PNJ/profils adaptés.
- CI Bloc 1 : **148/148 PASS, 0 échec** — [run #51301596427](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51301596427).

## Avancement

- V88 : 333 terminées / 19 en cours / 76 à faire — 80,02 %.
- V89 : 334 terminées / 19 en cours / 75 à faire — **80,26 %**.
- Progression : **+0,23 point** ; une seule tâche changée de statut.
- Classeur V88 conservé ; V89 fourni comme nouveau fichier.

## Références officielles

- Personnages : https://www.smurf.com/fr
- Les Schtroumpfs Noirs : https://www.smurf.com/fr/comics?page=6
- Menthe, Tempête et Bouton d'Or : https://www.smurf.com/fr/comics

## Limites et suite

La tâche couvre les rosters de départ et les habitants IA. Les personnages secondaires hors roster, les interactions narratives complètes et les tests réels sur navigateur/iPhone restent ouverts. La suite reste strictement dans le Bloc 1.
