# Tâche 8/15 — Priorités de production et de construction

Date : 2027-01-02
Branche : develop/bloc1-v136

## Règles vérifiées et appliquées

### Production
L'allocation IA conserve une hiérarchie simple : soins urgents, production alimentaire (jardin puis cueillette), construction lorsque les réserves de bois l'exigent, recherche lorsque les réserves sont sûres, puis garde, intendance, atelier et cuisine selon les besoins et la capacité active de 60 %.

### Construction
Lorsqu'aucun chantier n'est en cours, l'IA examine les besoins dans cet ordre dynamique (priorités déjà présentes dans le moteur, désormais explicitées et testées) :
1. Infirmerie si un besoin médical réel est constaté.
2. Atelier si le stock d'outils est inférieur à 8.
3. Tour de guet si la sécurité est inférieure à 40.
4. Potager si la réserve alimentaire est sous le seuil de sécurité (population et consommation des animaux).
5. Maison si le logement est plein et que la réserve alimentaire permet l'investissement.

Un besoin prioritaire non finançable est sauté ; le premier besoin suivant qui peut être payé est lancé. Les coûts et durées restent issus de BUILDING_RECIPES, communs au joueur et à l'IA. Un chantier déjà actif n'est jamais remplacé.

## Tests ajoutés
- La nourriture passe avant la production d'outils quand la réserve est insuffisante.
- Le soin médical urgent passe avant logement et atelier.
- Le logement plein passe avant l'atelier lorsque les réserves alimentaires sont sûres.
- Un chantier prioritaire non finançable est sauté au profit du besoin suivant finançable.

## Statut
**Tâche validée.** L'ordre de construction est appliqué et couvert par les tests : infirmerie (besoin médical réel), atelier (outils < 8), tour de guet (sécurité < 40), potager (réserve alimentaire sous le seuil), maison (logement plein et réserve sûre). Un besoin prioritaire non finançable est sauté sans débit partiel au profit du besoin suivant finançable. La priorité de production existante a été vérifiée et conservée : soins urgents, nourriture, construction si réserve de bois insuffisante, recherche si les réserves sont sûres, puis garde/intendance/atelier/cuisine selon les besoins et la capacité de 60 %.

## Validation CI
- Régressions ciblées sur le SHA final `f0ba9153963faa3f116885a3fdbef3732601dd4a` : workflow #53340747068 **SUCCESS, 450/450**.
- Suite complète sur le même SHA final : workflow #53340747057 **SUCCESS, 755/755**, zéro échec.
- Le checkout exact de la branche `develop/bloc1-v136` est confirmé dans les journaux.
