# Validation complémentaire Bloc 1 — V237

Date : 23 décembre 2026  
Périmètre : comparaison multi-graines des profils métier dans l'allocation IA. Aucun changement de règle ni de coefficient.

## Protocole

- 12 graines appariées par faction.
- Pour chaque graine : 600 cycles mensuels (50 ans) avec le véritable `allocateAI()` puis `monthly()`.
- Scénario témoin cloné à l'identique ; seule la compétence correspondant au métier est ramenée au niveau 1.
- Mêmes profils, traits, stocks initiaux, population, bâtiments, saisonnalité et météo déterministe.
- Contrôles mensuels : intégrité des affectations, santé, fatigue et stocks non négatifs.

Total : **36 paires de simulations**, soit 72 trajectoires de 50 ans et 43 200 mois-village.

## Résultats moyens sur 12 graines

| Faction | Gain moyen de production | Étendue observée | Mois avec pénurie alimentaire |
|---|---:|---:|---:|
| Bleus | **+1,18 %** | +1,12 à +1,23 % | 0 |
| Schtroumpfs noirs | **+1,73 %** | +1,73 à +1,73 % | 0 |
| Village des filles | **+1,36 %** | +1,28 à +1,44 % | 0 |

La production comparée additionne nourriture, bois, fibres et outils. Les pénuries alimentaires sont nulles dans les deux scénarios pour les 12 graines de chaque faction.

## Conclusion

Le gain observé sur le moteur mensuel isolé (V236) se réduit lorsque l'allocation IA, la rotation de fatigue et les services du village interviennent. Il reste positif pour les trois factions et stable sur les 12 graines testées. Cela confirme l'effet des compétences dans la boucle d'affectation réelle, sans justifier de modifier les coefficients.

Cette validation ne couvre toujours pas les missions, les coûts détaillés de construction et de réparation, ni l'équilibre complet joueur/IA. Ces points restent ouverts.

## Validation

- Test : `ai_specialist_profiles_50_year_12_seed_simulation.test.js`.
- CI Bloc 1 : **154/154 PASS, 0 échec** — [run #51312860436](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51312860436).
- Commit : `ef3e4aa3e2a8f4b0232d8277108787e6af27b47e`.
- Render : LIVE sur le même commit.

## Suivi

Aucune tâche supplémentaire n'est clôturée par cette validation complémentaire. Avancement inchangé : **80,72 %**, V91 conservé. Bloc 1 uniquement ; Bloc 2 non commencé.
