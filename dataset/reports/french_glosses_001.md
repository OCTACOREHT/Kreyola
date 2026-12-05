# Première révision des définitions françaises

Date : 5 décembre 2026. Le responsable a approuvé les traductions françaises proposées pour huit entrées. Elles ont été ajoutées à une nouvelle copie du corpus; les définitions anglaises de la source restent intactes.

| Terme | Définition(s) française(s) approuvée(s) |
|---|---|
| `goche` | gaucher / gauchère |
| `fasil` | facile |
| `ann` | allons… / faisons… selon le contexte |
| `konbyen` | combien |
| `pa` | ne… pas ; pas / étape |
| `sèlman` | seulement |
| `lan` | le / la / les ; lent / lente |
| `yon` | un / une (article indéfini) |

La copie mise à jour est `dataset/data/processed/corpus_after_review_batch_007.json`. Le script `dataset/scripts/apply_french_glosses.py` permet de reproduire cette révision depuis la copie 006.

La projection Flutter est reconstruite avec `dataset/scripts/build_flutter_dictionary_asset.py` vers `assets/data/kreyola_validated_words.json`. Quand toutes les définitions d'une entrée ont une traduction française approuvée, le français est utilisé comme définition principale et l'anglais reste disponible comme traduction de référence. Pour les autres entrées, le gloss source reste visible en anglais.

Les tests d'intégration du dictionnaire hors ligne, des modèles et de la page passent. Le lot français reste partiel : la majorité des entrées n'a pas encore de traduction française.
