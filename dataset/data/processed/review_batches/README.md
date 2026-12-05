# Lot de revue Kaikki 001

Fichier : `kaikki_review_batch_001.csv` (UTF-8 avec BOM pour une ouverture plus simple dans un tableur Windows).

- 43 entrées distinctes, choisies de façon reproductible depuis `corpus_draft.json`.
- Couverture des 18 catégories grammaticales présentes; jusqu'à deux entrées par catégorie lorsque la source en fournit assez.
- 10 entrées supplémentaires avec exemples ont été ajoutées pour contrôler plus directement ces exemples. Le lot contient 13 entrées avec exemple au total.
- Ce lot ciblé n'est pas un échantillon statistiquement représentatif du corpus.
- Les colonnes `*_review`, `decision`, `reviewer_id`, `review_date` et `review_notes` sont laissées vides. `validation_before` indique le statut actuel, pas une décision.

## Comment le remplir

1. Pour chaque contrôle pertinent, écrire exactement `pass`, `fail` ou `not_checked` dans la colonne correspondante.
2. Utiliser `corrected_term_ht`, `definition_ht` et `translation_fr` pour proposer une correction, sans écraser les champs source.
3. Choisir `VALIDATED`, `REVIEW_REQUIRED` ou `REJECTED` dans `decision` conformément à `dataset/validation_rules.md`; ajouter l'identifiant du réviseur, la date ISO (`AAAA-MM-JJ`) et une justification.
4. Laisser `REVIEW_REQUIRED` en cas de doute ou de désaccord. Les décisions ne seront réinjectées dans le brouillon qu'après examen et adjudication par le responsable linguistique.

Le générateur `dataset/scripts/create_review_batch.py` peut recréer ce lot à l'identique. Il ne modifie pas les statuts du corpus.

Quand un réviseur a rempli le CSV, vérifier d'abord les décisions sans rien écrire :

```powershell
python dataset/scripts/apply_review_batch.py --check-only
```

Après correction des erreurs éventuelles, appliquer les décisions dans une nouvelle copie :

```powershell
python dataset/scripts/apply_review_batch.py
```

L'importeur refuse une décision `VALIDATED` si les contrôles requis ne sont pas `pass`, ou si le réviseur/la date manquent. Il ne modifie jamais `corpus_draft.json`.
