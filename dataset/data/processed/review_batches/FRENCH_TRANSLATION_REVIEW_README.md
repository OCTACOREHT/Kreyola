# Revue humaine des traductions françaises

Le lot `french_translation_review_batch_001.csv` contient 50 propositions triées par terme créole. Chaque ligne correspond à un sens source et comprend le gloss anglais et son contexte grammatical.

Pour chaque ligne, remplis `review_decision` avec l'une de ces valeurs :

- `approved` : la proposition française convient telle quelle.
- `corrected` : tu as corrigé la proposition; écris la version finale dans `reviewed_french_gloss`.
- `rejected` : la proposition est inutilisable et ne doit pas être affichée comme définition française.

`reviewer_note` est facultatif. Ne modifie pas `candidate_id`, `source_sense_id`, le gloss anglais ou les champs de provenance. Une traduction ne sera marquée `reviewed` dans le corpus qu'après application explicite de tes décisions.

Le lot suivant peut être créé après celui-ci avec :

```powershell
python dataset/scripts/create_french_translation_review_batch.py --batch-number 2
```

La taille par défaut est de 50 sens. Pour changer la taille, ajoute par exemple `--batch-size 100`.

## Revue de toutes les propositions

Pour examiner toutes les traductions automatiques en une seule feuille, utilise `french_translation_review_all.csv`. Elle contient les 2 521 propositions, triées par terme créole, gloss anglais et identifiant de sens. La feuille a été remplie avec la décision `approved` à la suite de l'approbation explicite du responsable. Cette décision est consignée dans `dataset/reports/french_translation_review_002.md`.
