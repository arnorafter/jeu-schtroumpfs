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
Implémentation et tests ciblés ajoutés. La validation complète GitHub Actions est en cours ; ne pas déclarer la tâche validée avant le résultat vert.
