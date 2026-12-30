# Audit V460 — priorité d'alimentation des compagnons en pénurie

Date : 30 décembre 2026  
Périmètre : Bloc 1 — Personnages et économie  
Branche : `develop/bloc1-v136`

## État contrôlé

- La branche de travail existe.
- Le journal `SUIVI/AVANCEMENT_HORAIRE.md` a été relu jusqu'à V459.
- `SUIVI/CONTINUITE.md` reste absent (404).
- Le moteur `engine.js`, le contrat `monthly_food_storage_annual_contract.test.js` et les tests existants de soins des animaux ont été relus.
- Le moteur `careAnimals(actor)` parcourt directement `actor.animals` dans l'ordre du tableau. Pour chaque compagnon non affecté à une mission et dont l'identité n'est pas en conflit, il finance la ration si le stock restant couvre le coût complet. Il n'y a ni tri préalable, ni rotation, ni critère de santé/confiance/espèce dans cette décision.

## Démonstration du biais d'ordre

Coûts de ration déjà utilisés par les contrats de test : écureuil = 0,5 ; cigogne = 0,8.

Avec un stock initial de 0,8 :
- Tableau [écureuil, cigogne] : l'écureuil consomme 0,5 ; il reste 0,3 ; la cigogne subit une pénurie.
- Tableau [cigogne, écureuil] : la cigogne consomme 0,8 ; il reste 0 ; l'écureuil subit une pénurie.

Le résultat de la pénurie dépend donc de l'ordre de stockage des animaux, pas d'une priorité métier explicite.

## Recherche des règles existantes

Les tests présents couvrent les coûts par espèce, les rations complètes, les stocks invalides, les collisions d'identité, les réservations de mission, la sauvegarde et le réapprovisionnement. Aucun des fichiers examinés ne définit une priorité de distribution en cas de ration insuffisante pour tous les compagnons. Les contrats actuels de pénurie vérifient seulement que le premier compagnon de la liste est nourri et que le suivant ne l'est pas : ils décrivent le comportement actuel, sans établir qu'il s'agit d'une règle de conception voulue.

## Décision technique

Aucune modification de `engine.js` n'est faite dans V460 : choisir une priorité par espèce, état de santé/confiance ou rotation mensuelle reviendrait à inventer une règle de jeu non validée. Il faut une décision de conception avant de remplacer le comportement actuel.

Pistes à arbitrer :
1. ordre fixe par espèce ;
2. priorité au compagnon le plus en difficulté ;
3. rotation équitable d'un mois à l'autre ;
4. maintien explicite de l'ordre d'enregistrement.

La rotation équitable éviterait qu'un compagnon reste systématiquement le dernier servi, mais nécessite un état de rotation persistant et une définition de son comportement lors des sauvegardes, adoptions, départs en mission et changements de roster.

## Conclusion

V460 clôt l'audit technique et établit un défaut de neutralité reproductible, mais ne clôt pas la décision métier. Aucun pourcentage d'avancement n'est augmenté. Bloc 1 reste ouvert ; Bloc 2 non commencé. Aucun coût ou changement de facturation.
