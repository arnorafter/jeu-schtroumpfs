# Livraison V522 — exploration autonome IA et priorités de production/construction

Date : 2 janvier 2027  
Branche : `develop/bloc1-v136`

## Point 7 — exploration autonome IA : terminé

- Correction dans `engine.js` : une frontière de territoires entièrement épuisée ne bloque plus les expéditions. L'IA privilégie toujours les territoires inconnus disposant de ressources ; lorsqu'il n'en reste aucun, elle se replie sur les territoires déjà connus et exploitables.
- Les règles de préparation d'expédition, l'équipe de deux éclaireurs, les provisions et les réserves existantes sont conservées.
- Tests ajoutés dans `ai_exploration_frontier_contract.test.js` : repli vers une ressource connue si toute la frontière est épuisée ; priorité maintenue aux territoires inconnus encore exploitables.
- Commits : moteur `4fcd60237bc6052021ff10241f351430986ab7fa`, test `9210ccbdcd80ed0ecd409d257a14763205c9ac8a`, workflow `c609c5ac9e7080371aa0a53c1d29ec60c508380b`.
- CI : workflow #53340474803 **SUCCESS, 755/755** ; workflow de régressions #53340474835 **SUCCESS**.

## Point 8 — priorités de production et de construction : terminé

- Audit de la règle de production : soins urgents, nourriture (potager puis cueillette), construction lorsque les réserves de bois l'exigent, recherche lorsque les réserves sont sûres, puis garde, intendance, atelier et cuisine selon les besoins et la capacité active de 60 %. Cette hiérarchie existante est conservée.
- Correction de l'ordre des chantiers dans `startAIConstruction` pour appliquer exactement la hiérarchie documentée : infirmerie si besoin médical réel ; atelier si stock d'outils inférieur à 8 ; tour de guet si sécurité inférieure à 40 ; potager si réserve alimentaire sous le seuil ; maison si logement plein et réserve alimentaire suffisante.
- Un chantier prioritaire non finançable est sauté sans dépense partielle ; le premier besoin suivant finançable est lancé. Les recettes, durées et nombre de bâtisseurs ne sont pas modifiés.
- Tests actualisés dans `ai_building_priority.test.js` et `ai_construction_resource_priority.test.js`.
- Commits : moteur `b015a8c6a1fdb0d9343792847529927f4625397a`, tests `5733d6d1d32f172b516a8f3886f20c7433974b88`, workflow `f0ba9153963faa3f116885a3fdbef3732601dd4a`.
- CI sur le SHA final : workflow #53340747068 **SUCCESS, 450/450** ; suite complète #53340747057 **SUCCESS, 755/755**.

## Progression

- Points 7 et 8 validés par code, tests et CI.
- Aucun pourcentage global modifié : aucune ligne du classeur n'est clôturée sans rapprochement explicite de son identifiant et de sa preuve.
- Aucun changement de règle hors du périmètre documenté, aucune dépense ni activation de facturation.
- Bloc 2 non commencé.
