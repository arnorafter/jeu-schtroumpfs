# Livraison V330 — lancement moteur des expéditions de sauvetage

Date : 26 décembre 2026  
Périmètre : Bloc 1 — Personnages et économie.

## Rectification de l'audit

Le rapport V328 avait conclu à tort que la capture et la libération des prisonniers étaient absentes. Le code actif contient déjà :
- `resolveCapture` : capture avec contrôle des relations, pactes, provisions et capacité ;
- `resolvePrisonerRelease` : libération sans rançon ou contre rançon vérifiée ;
- `resolvePrisonerExchange` : échange réciproque ;
- une interface Relations pour capturer, libérer et rendre un habitant à sa communauté ;
- 11 scénarios dans `prisoner_capture_release_exchange.test.js`.

Le V328 avait également confondu les numéros de tâches. Dans le classeur, les tâches de sauvetage sont **436, 437 et 438**. Les tâches 439 et suivantes portent sur l'accueil BD personnalisé et la mémoire des événements. Le classeur le plus récent retrouvé dans la bibliothèque est `Suivi_avancement_Projet_Schtroumpfs_maj70.xlsx`, alors que la copie présente à la racine du dépôt est `maj69_2`.

## Fonctionnalité ajoutée

La branche ne contenait pas de véritable lancement d'expédition pour retrouver un habitant détenu. J'ai ajouté et exporté `startRescueMission(owner, holder, prisonerId, approach, monthIndex)` dans `engine.js`.

La fonction :
- vérifie que le prisonnier détenu chez le rival appartient bien au village demandeur ;
- refuse le départ si le village d'origine ne dispose pas d'une place d'habitation ;
- vérifie les 3 rations avant toute réservation ;
- mobilise jusqu'à deux éclaireurs admissibles, dans la limite de capacité de travail existante ;
- lie les réservations des éclaireurs à l'identifiant de mission ;
- crée une mission sauvegardable ;
- débite les 3 rations une seule fois ;
- applique les durées décrites dans le classeur : 3 mois pour l'approche prudente, 2 mois pour l'approche rapide.

Aucune probabilité ni valeur de risque absente des règles retrouvées n'a été inventée.

## Tests ajoutés

Nouveau fichier `prisoner_rescue_launch.test.js`, huit scénarios :
1. lancement prudent avec deux éclaireurs et 3 rations ;
2. lancement rapide sur deux mois ;
3. respect du plafond de capacité de l'équipe ;
4. refus si le village d'origine n'a plus de logement ;
5. refus si les 3 rations ne sont pas disponibles, sans réservation ;
6. refus d'un prisonnier inconnu ou d'une approche invalide ;
7. refus si aucun éclaireur admissible n'est disponible ;
8. conservation de la mission et des réservations après sauvegarde/reprise.

## Validation complète

Commit testé : `e57050ed347e59ca727ea58e490bbff88764338b`.

GitHub Actions : [run #51985964730](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51985964730).

Résultat :
- **351 tests exécutés** ;
- **351 réussis** ;
- **0 échec** ;
- **0 ignoré**.

Le journal confirme les huit nouveaux scénarios de lancement de sauvetage. Les trois commits qui suivent le commit testé jusqu'à la tête courante sont documentaires uniquement.

## Limites restantes

Cette livraison apporte le lancement moteur, pas encore :
- le bouton d'expédition dans l'interface Relations ;
- la progression mensuelle de l'expédition ;
- les incidents de patrouille et les choix « se cacher », « profiter d'une ouverture » ou « battre en retraite » ;
- le calcul de succès/échec et le retour effectif du prisonnier ;
- la vérification de bout en bout avec les événements et les sauvegardes.

Les tâches 436–438 ne sont donc pas clôturées, malgré leur ancien statut « Terminé » dans le classeur. La formule probabiliste et les valeurs de risque doivent être retrouvées dans les règles validées ou faire l'objet d'une décision explicite.

## Gouvernance

- Aucun statut du classeur ni pourcentage global modifié.
- Aucun fichier XLSX modifié.
- Bloc 1 uniquement ; Bloc 2 fermé.
- Aucun coût économique validé modifié.
- Aucune dépense ni activation de facturation.
- Aucun déploiement Render LIVE ni test physique iPhone/Safari revendiqué.
