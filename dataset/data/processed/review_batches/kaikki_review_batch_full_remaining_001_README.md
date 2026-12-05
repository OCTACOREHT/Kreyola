# Lot de revue complet — état final

Le fichier `kaikki_review_batch_full_remaining_001.csv` contient les 2 031 fiches qui étaient encore `REVIEW_REQUIRED` dans la copie 005. Le responsable a confirmé leur approbation globale le 2026-12-05. Les 2 031 décisions sont enregistrées comme `VALIDATED` dans la copie 006.

- 2 031 fiches approuvées dans ce lot; 157 comportent un exemple source et 1 746 ont une IPA source.
- Les contrôles exemple et prononciation sont `not_checked` pour les fiches sans contenu correspondant; ils sont `pass` lorsque le contenu est présent, conformément à l'approbation globale.
- Les décisions conservent le réviseur, la date et une note indiquant qu'il s'agit d'une approbation globale.
- La copie vierge d'origine du CSV est conservée dans `kaikki_review_batch_full_remaining_001_blank_template.csv`.
- Le fichier de revue contient les citations, URL et licences disponibles pour chaque entrée. La source est Kaikki/Wiktionary; les données indiquent CC BY-SA et GFDL. Vérifier les conditions avant toute redistribution.

## Résultat

La copie finale est `dataset/data/processed/corpus_after_review_batch_006.json` : 2 039 entrées `VALIDATED`, 7 `REJECTED`, et aucune `REVIEW_REQUIRED`. Le brouillon d'origine reste inchangé avec ses 2 046 entrées `REVIEW_REQUIRED`. La validation structurelle du corpus et les deux tests de l'importeur ont réussi.

## Réappliquer une revue modifiée

Pour préparer une nouvelle copie après modification d'une décision, partir de la copie 006 et utiliser la copie vierge ou un CSV édité :

```powershell
python dataset/scripts/apply_review_batch.py --draft dataset/data/processed/corpus_after_review_batch_006.json --batch dataset/data/processed/review_batches/kaikki_review_batch_full_remaining_001.csv --output dataset/data/processed/corpus_after_review_batch_007.json --check-only
```

Après vérification, relancer sans `--check-only`. Ne pas remplacer `corpus_draft.json`.
