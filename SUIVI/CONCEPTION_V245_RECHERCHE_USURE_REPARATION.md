# Conception V245 — recherche et cycle de vie des bâtiments

Date : 23 décembre 2026
Périmètre : Bloc 1 uniquement.
Statut : proposition technique à valider avant activation ; aucun coefficient de production existant n'est modifié.

## A. Recherche : séparer le savoir de la construction

### A1. Diagnostic de départ

Le moteur incrémente actuellement `actor.knowledge` de `eff.builder * 0.25` chaque mois. Cela explique que le compteur dépende directement des décisions d'affectation de l'IA. Ce compteur ne constitue pas un système de recherche.

Les profils de résidents possèdent déjà des compétences utiles :
- Bleus : Inventeur (research 5), Intendant (research 3), Observateur (research 3).
- Noirs : pas de spécialiste portant explicitement la compétence `research` dans le roster audité ; les profils ont notamment observation, protection, exploration et construction.
- Amazones : roster distinct, avec traits et compétences à examiner lors du paramétrage final.

### A2. Proposition fonctionnelle

Créer un registre de projets de recherche indépendant de `knowledge`, stocké par village :
- `research.projects` : projets disponibles, en cours, terminés ;
- `research.activeProjectId` : projet sélectionné ;
- `research.progress` : progression persistante ;
- `research.pointsEarned` : cumul de points effectivement investis ;
- `research.unlocked` : effets acquis.

Le savoir pratique existant reste conservé pour compatibilité et ne devient pas une monnaie de recherche.

### A3. Production des points de recherche

Proposition : un résident affecté à la recherche produit des points selon sa compétence `skills.research`, son état de santé, sa fatigue et son aptitude au travail, avec les mêmes plafonds de charge que les autres métiers.

Formule de prototype à tester, pas encore activée :
`points mensuels = somme(max(1, researchSkill) × facteur santé × facteur fatigue) × 0,10`.

Le facteur de faction ne doit pas exister. Une faction sans spécialiste explicite doit pouvoir progresser par des résidents polyvalents ; les profils spécialisés accélèrent, mais ne monopolisent pas l'accès.

### A4. Accès et spécialisations

Les trois factions doivent avoir :
- un accès initial au même socle de projets ;
- au moins un profil ou une voie d'accès à la recherche ;
- des spécialisations thématiques qui reflètent leur identité, sans verrouiller les améliorations essentielles.

Proposition de familles de projets, effets à définir après inventaire des mécaniques existantes :
1. Agriculture et conservation.
2. Matériaux et artisanat.
3. Soins et bien-être.
4. Exploration et déplacements.
5. Organisation et défense.

Aucun projet ne doit modifier rétroactivement les règles gelées ou les coefficients validés sans autorisation explicite.

### A5. Bâtiment de recherche

Ne pas exiger un bâtiment dédié pour débloquer le premier projet : cela risquerait de créer un cercle vicieux pour les factions dont le roster recherche est faible.

Proposition : recherche de base possible sans bâtiment, puis un futur bâtiment spécialisé augmente la capacité ou le confort de recherche. Son coût, sa durée et son bonus restent à établir à partir du système de construction réel et d'une simulation économique.

## B. Bâtiments : condition, dégradation et réparation

### B1. Modèle de données proposé

Ajouter un objet optionnel `buildingCondition` dans chaque village, indexé par type de bâtiment. Chaque entrée contient :
- `condition` de 0 à 100 ;
- `lastDamageMonth` ;
- `lastRepairMonth` ;
- `repairProgress` ;
- `repairTarget` (si intervention en cours).

La migration des sauvegardes existantes initialise à 100 la condition des bâtiments déjà possédés. Les bâtiments absents n'obtiennent pas d'entrée. Une sauvegarde ancienne doit rester chargeable sans perte de données.

### B2. Seuils fonctionnels proposés

- 80–100 : bon état, aucun malus.
- 50–79 : état usé, aucun malus de production ; alerte visuelle et priorité de réparation modérée.
- 25–49 : état dégradé, efficacité du service associé réduite progressivement.
- 1–24 : état critique, efficacité fortement réduite ; réparation prioritaire.
- 0 : bâtiment hors service, mais toujours présent et récupérable.

La perte d'efficacité doit être progressive, sans effet brutal au passage d'un seul point de condition. Les bâtiments résidentiels ne doivent pas faire disparaître des habitants ni réduire la capacité de logement avant qu'une règle de sécurité distincte soit définie.

### B3. Déclencheurs

Ne pas appliquer une usure automatique mensuelle uniforme : elle punirait mécaniquement les villages prospères et créerait un impôt caché.

Déclencheurs proposés :
- tempête : risque de dégâts limité aux bâtiments exposés ;
- incident spécifique : seulement si un événement de jeu existant le justifie ;
- vieillissement : à étudier séparément, uniquement si un mécanisme lisible et prévisible est souhaité.

La garde et les améliorations futures peuvent réduire les risques, mais ne doivent pas annuler systématiquement les événements.

La fréquence et les pertes de condition ne sont pas chiffrées ici : elles nécessitent une campagne de simulation avant choix.

### B4. Réparation

- Le réparateur est un résident affecté au métier `builder` et disposant d'une compétence `construction` suffisante ; les artisans peuvent contribuer si le système de compétences le confirme.
- Une réparation consomme du temps de travail effectif et des ressources ; elle ne doit pas être gratuite.
- Le chantier de réparation est distinct du chantier de construction et ne doit pas réserver deux bâtisseurs si une réparation légère peut être faite par un seul.
- L'IA traite d'abord les bâtiments critiques nécessaires à la survie et aux services, puis les bâtiments usés, sans abandonner durablement nourriture, soins ou sécurité.
- Les ressources et la durée sont déterminées par le type de bâtiment et l'ampleur des dégâts, après calibration.

### B5. Séparation stricte des coûts

Conserver trois lignes séparées :
1. entretien courant mensuel déjà existant ;
2. coût ponctuel des réparations ;
3. coût ponctuel de construction/amélioration.

Ne jamais augmenter artificiellement l'entretien courant pour représenter l'usure.

## C. Plan de tests obligatoire avant activation

1. Sauvegarde V16 et sauvegarde sans `buildingCondition` chargées sans perte.
2. Condition initiale à 100 pour chaque bâtiment existant.
3. Aucun bâtiment absent créé par migration.
4. Tempête sans bâtiment exposé : aucun dégât structurel.
5. Dégâts bornés entre 0 et 100 ; aucune condition négative ou supérieure à 100.
6. Réparation impossible sans ressources, travailleur ou bâtiment valide.
7. Réparation interrompue/reprise sans perte de progression.
8. Efficacité cohérente sur chacun des seuils.
9. L'IA ne laisse pas durablement un village sans production alimentaire ou soins pour réparer.
10. Trois factions, graines appariées, simulations de 50 ans : mesurer survie, pénuries, état moyen des bâtiments, réparations, ressources et recherche.

## D. Découpage d'implémentation

- V246 : schéma de sauvegarde et migration non destructive, sans dégradation activée.
- V247 : calcul de condition et effets fonctionnels, tests unitaires.
- V248 : événements de dégâts et réparations manuelles, tests.
- V249 : décisions IA de réparation, tests de priorités.
- V250 : recherche indépendante et profils d'accès des trois factions.
- V251 : campagne longue multi-graines, réglages seulement après analyse.

## E. Décisions non prises

Les valeurs de production de recherche, coûts, durées, fréquences de tempête, dégâts, seuils et bonus restent des hypothèses de conception. Cette note ne les considère pas comme validées et ne les injecte pas dans le moteur.

Aucun fichier moteur n'est modifié dans V245. Aucun déploiement n'est déclenché. Aucun pourcentage du classeur n'est modifié. Bloc 2 non commencé.
