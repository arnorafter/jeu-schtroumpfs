# Référentiel de périmètre — Bloc 1 Personnages et économie

Mise à jour : 1er janvier 2027 — cycle V507  
Source de référence : classeur `Suivi_avancement_Projet_Schtroumpfs_maj69_2.xlsx`, onglet `Avancement détaillé` (440 lignes de tâches). Les numéros ci-dessous sont les numéros de ligne Excel, en-tête compris.

## Règle de classement

- **Noyau Bloc 1** : tâches explicitement consacrées aux personnages, métiers, production, ressources, bâtiments et gestion économique.
- **Transversal à rattacher au Bloc 1** : développement du moteur ou de la boucle qui implémente directement ces règles. Conservé à part du sous-total des phases métier pour éviter le double comptage.
- **Dépendance** : prérequis partagé avec le Bloc 1, suivi séparément.
- **Hors périmètre Bloc 1** : fonctionnalités d'autres blocs, même si elles utilisent le moteur commun.

## Tâches transverses de développement

| Ligne Excel | Phase | Tâche | Statut source | Classement |
|---:|---|---|---|---|
| 93 | 15 — Développement | Construire le moteur de simulation mensuelle | En cours | Transversal Bloc 1 : la boucle porte l'économie, la fatigue individuelle et les services. |
| 95 | 15 — Développement | Développer les villages, bâtiments et affectations | En cours | Transversal Bloc 1 : bâtiments, affectations et capacité de travail. |
| 96 | 15 — Développement | Développer personnages, animaux et expéditions | En cours | Transversal mixte : personnages et animaux relèvent du Bloc 1 ; expéditions sont une dépendance d'intégration, sans réintégrer deux fois leurs tâches propres. |
| 94 | 15 — Développement | Développer la carte, exploration et brouillard de guerre | En cours | Dépendance technique / exploration, pas un livrable économique du Bloc 1. |
| 97 | 15 — Développement | Développer diplomatie, IA et événements | En cours | Hors périmètre métier Bloc 1 ; conserver les interfaces communes sans compter la diplomatie comme économie. |
| 99 | 15 — Développement | Développer interface responsive iPhone et ordinateur | En cours | Hors périmètre métier Bloc 1 ; prérequis d'expérience utilisateur. |

Ligne 93 et lignes 95–96 sont les trois tâches de développement transverses à suivre avec le Bloc 1, sans les ajouter au sous-total des phases métier de V276 tant que le classeur ne définit pas de règle de pondération commune. La ligne 94 est une dépendance de carte. Les lignes 97 et 99 ne sont pas des tâches de personnages/économie au sens du périmètre retenu.

## Phase 12 — Victoire et équilibre : exclusion du noyau

| Ligne Excel | Tâche | Statut source | Traitement |
|---:|---|---|---|
| 80 | Simuler des parties entre les trois factions | À faire | Validation globale d'équité ; dépend de plusieurs blocs, ne clôture pas à elle seule une tâche métier Bloc 1. |
| 81 | Équilibrer les ressources, coûts et événements | À faire | Validation transversale ; les sous-règles de ressources/coûts restent dans les phases métier Bloc 1, mais cette simulation globale est suivie séparément. |

La phase 12 contient **5 tâches** dans le classeur actuel (3 terminées, 2 à faire), et non 56. Elle ne doit pas être présentée comme une phase de 56 tâches.

## Décompte consolidé sans double comptage

- Noyau métier strict V519 : **89 tâches** (74 terminées, 0 en cours, 15 à faire), score descriptif pondéré **83,15 %**. La tâche de la ligne Excel 341 (« Intégrer les besoins individuels, la fatigue, les compétences et les animaux dans la boucle ») est clôturée sur preuves d’intégration mensuelle et tests ciblés ; voir `SUIVI/LIVRAISON_BLOC1_V507_2027-01-01.md`.
- Dépendances population/habitat et bâtiments V276 : **25 tâches** (21 terminées, 4 à faire), suivies à part.
- Transverses développement V277 : **3 tâches en cours** à rattacher qualitativement (lignes 93, 95, 96), non ajoutées au 89.
- Validation globale V277 : **2 tâches à faire** (lignes 80–81), suivies à part.
- Pourcentage strict Bloc 1 recalculé : **82,02 %**, soit **+1,12 point** depuis 80,90 %. Une tâche métier clôturée ; aucune autre tâche ni statut transverse n’est modifié.

## Clôture V519 — lignes 381 et 382 du classeur

- Ligne 381 — « Calibrer fatigue et rotation des équipes sur 50 ans » : clôturée après simulation déterministe de 600 mois sur les trois factions. Le plafond de 60 % est respecté et les 10 habitants effectuent chacun 360 mois actifs.
- Ligne 382 — « Raccorder services, animaux, soins et événements à la boucle » : clôturée après vérification de la boucle joueur/IA dans `index.html` et tests des services, soins, animaux, météo et file d’événements.
- Preuve : `SUIVI/LIVRAISON_BLOC1_V519_2027-01-02.md`; CI sur SHA applicatif `983e2dee684f249bd266af6c43a47d925e15b011`, 432/432 régressions Bloc 1 et 689/689 suite complète, zéro échec.

## Prochaine vérification

Poursuivre les 15 tâches restantes du noyau Bloc 1. Les règles et coefficients gelés restent inchangés.
