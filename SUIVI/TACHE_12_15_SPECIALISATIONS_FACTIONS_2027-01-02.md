# Tâche 12/15 — Spécialisations des trois factions

Date : 2027-01-02  
Branche : `develop/bloc1-v136`

## Périmètre
Vérifier que les compétences individuelles donnent un avantage réel sans bonus caché de faction, et que les trois civilisations restent comparables sur des graines identiques.

## Travail et preuve
Le contrat existant `ai_specialist_profiles_50_year_12_seed_simulation.test.js` exécute 12 graines appariées pour chacune des trois factions, compare les profils spécialisés à leurs profils neutralisés et vérifie l'intégrité de la main-d'œuvre, les stocks, les soins et les pénuries sur 600 mois.

## Validation
Inclus dans la suite complète validée sur `3aaf4aa4dde40381421d55021ac7f5af077eb961` : 721 tests réussis, 0 échec. Aucun coefficient ni avantage caché n'a été ajouté. Tâche clôturée par audit et preuve automatisée.
