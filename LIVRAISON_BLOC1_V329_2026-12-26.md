# Livraison V329 — capture, libération et échange de prisonniers

Date : 26 décembre 2026  
Périmètre : Bloc 1 — Personnages et économie.

## Fonctionnalités rétablies

Le moteur publié ne contenait pas les mécanismes de capture et de retour pourtant décrits dans le classeur de suivi. Cette livraison rétablit une première tranche jouable et testée :

- Capture autorisée uniquement lorsque la relation est à -20 ou moins.
- Un pacte de non-agression actif bloque la capture.
- Coût de capture : 2 rations.
- Maximum de 3 prisonniers détenus par village.
- Les habitants en mission, les personnages uniques et les identités dupliquées ne sont pas capturables.
- Le profil individuel complet est conservé pendant la détention : santé, fatigue, métier, compétences, traits et autres données du personnage.
- Libération sans rançon ou contre transfert vérifié de ressources.
- Le retour est refusé si le village d'origine n'a pas de place de logement disponible.
- Échange réciproque : les deux logements sont vérifiés avant tout transfert ; les deux habitants retrouvent leur communauté ensemble.

## Interface

L'onglet Relations permet désormais :
- de tenter une capture lorsque les conditions sont réunies ;
- de voir les habitants détenus par chaque peuple ;
- de libérer sans rançon un habitant détenu par un rival ;
- de rendre à son peuple un habitant détenu dans le village du joueur.

Les scripts intégrés de l'interface sont contrôlés par un test de syntaxe automatisé.

## Tests et validation

Nouveau fichier `prisoner_capture_release_exchange.test.js` : 11 scénarios couvrent la capture, les protections, les limites, la libération, la rançon, le logement, l'échange réciproque et la conservation des données après sauvegarde/rechargement.

Nouveau fichier `prisoner_capture_ui_contract.test.js` : vérifie la présence des commandes de l'interface et la syntaxe du JavaScript intégré.

Suite complète GitHub Actions : [run #51985964730](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51985964730) — **351 tests réussis, 0 échec, 0 ignoré**. Le journal confirme le checkout exact de la branche au commit `e57050ed347e59ca727ea58e490bbff88764338b`.

Le premier essai a mis en évidence une altération involontaire du profil par la normalisation d'identité ; la vérification des doublons a été rendue non destructive, puis la suite complète a été relancée avec succès.

## Limites restantes — fonctionnalité non déclarée terminée

Cette livraison ne prétend pas achever tout le cycle de captivité. Restent notamment à développer et tester :
- entretien mensuel des prisonniers et risque d'évasion ;
- expéditions de sauvetage, durée prudente/rapide et incidents de patrouille ;
- décisions pendant les incidents et résolution du sauvetage ;
- comportement autonome des deux factions IA ;
- convalescence au retour et raccordement complet au journal/à la campagne.

Ces éléments restent dans le Bloc 1. Aucune tâche du classeur n'est clôturée par cette livraison partielle.

## Gouvernance

- Avancement métier inchangé : 438 tâches, 340 terminées, 18 en cours, 80 à faire ; **79,6803652968 %**.
- Aucun coût, seuil ou coefficient économique validé modifié, hormis l'application des coûts de capture déjà spécifiés dans le classeur.
- Bloc 2 non commencé.
- Aucun déploiement Render LIVE ni test physique iPhone/Safari revendiqué.
- Aucune dépense, activation de facturation ou modification des paramètres de paiement.

