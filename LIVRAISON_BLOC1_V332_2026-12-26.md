# Livraison V332 — accueil BD par civilisation et nouvelles non lues

Date : 26 décembre 2026  
Périmètre : Bloc 1 — Personnages et économie.

## Accueil personnalisé

Une bulle de dialogue BD apparaît au démarrage d'une nouvelle partie et à la reprise d'une sauvegarde.

| Civilisation | Nouvelle partie | Reprise |
|---|---|---|
| Schtroumpfs bleus | Schtroumpfette — ton chaleureux | Grand Schtroumpf — ton sage |
| Schtroumpfs noirs | Chef noir — ton direct | Éclaireur noir — ton vigilant |
| Village des filles | Saule — ton bienveillant | Tempête — ton vif |

Si une décision d'événement est déjà en attente dans la sauvegarde, elle est présentée en premier ; l'accueil BD arrive après la résolution des événements en file.

## Actualités réellement enregistrées

Le journal de partie alimente maintenant une file `unreadNews` :
- chaque nouvelle entrée reçoit un identifiant et un mois/année ;
- jusqu'à 30 entrées non lues sont conservées dans la sauvegarde ;
- la bulle n'en affiche que les quatre plus récentes ;
- les actions diplomatiques autonomes des IA (troc, accord, visite, aide, projet commun) utilisent également le journal commun et peuvent apparaître dans les actualités.

Pour les sauvegardes antérieures à cette fonctionnalité, la migration reprend les quatre dernières entrées du journal comme premières actualités.

## Marquage comme lu et sauvegarde

À la fermeture de l'accueil après reprise :
- les actualités sont marquées comme lues ;
- la date de lecture est conservée ;
- la sauvegarde existante est actualisée via le mécanisme de sauvegarde déjà présent.

Pour une nouvelle partie qui n'a pas encore été sauvegardée, la lecture est conservée dans l'état courant et sera incluse à la prochaine sauvegarde manuelle ; le jeu ne crée pas automatiquement une sauvegarde au premier démarrage.

La file d'actualités est conservée lors d'un cycle de sérialisation et de rechargement.

## Présentation

La bulle utilise un contour vert, une pointe de dialogue et une mise en forme adaptée au mobile et à l'ordinateur. Les noms et les actualités sont échappés avant affichage.

## Tests et validation

Nouveau fichier `welcome_bubble.test.js`, cinq scénarios couvrent :
1. le personnage et le ton pour les trois civilisations, en nouvelle partie et à la reprise ;
2. la limite de quatre actualités affichées ;
3. le marquage comme lu et l'actualisation de la sauvegarde existante ;
4. l'enregistrement des événements et actions diplomatiques autonomes des IA ;
5. la conservation des actualités non lues dans le cycle sauvegarde/rechargement.

Suite complète GitHub Actions : [run #51987522539](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51987522539).

Commit testé : `91b465514bb05343d7cd2237779fca8b349508be`.

Résultat : **359 tests exécutés, 359 réussis, 0 échec, 0 ignoré**.

## Fichiers modifiés

- `index.html` — accueil, voix par civilisation, actualités non lues, migration des sauvegardes et style BD.
- `welcome_bubble.test.js` — cinq tests d'accueil et de persistance.
- `SUIVI/AVANCEMENT_HORAIRE.md` — suivi append-only.

## Suivi métier et gouvernance

- Aucun fichier XLSX ni pourcentage officiel modifié.
- La copie de suivi à la racine du dépôt est `Suivi_avancement_Projet_Schtroumpfs_maj69_2.xlsx`, antérieure au classeur Maj70 retrouvé dans la bibliothèque. Les versions doivent être rapprochées avant de modifier les statuts ou le taux global.
- Bloc 1 uniquement ; Bloc 2 fermé.
- Aucun coût économique validé modifié.
- Aucune dépense ni activation de facturation.
- Aucun déploiement Render LIVE ni test physique iPhone/Safari revendiqué.

## Prochaine étape

Reprendre le cycle de sauvetage : incidents de patrouille et choix cliquables (se cacher, profiter d'une ouverture, battre en retraite). Vérifier les valeurs de risque déjà validées avant de coder la résolution finale ; ne pas inventer de probabilités.
