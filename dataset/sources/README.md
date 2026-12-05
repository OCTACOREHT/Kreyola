# Registre des sources KREYOLA

Le registre `source_registry.json` décrit les ressources, leur coût d'accès, leur licence déclarée, les conditions de réutilisation et leur état de validation linguistique.

## Règles d'intégration

- `free` ou `free_to_consult` décrit l'accès au site ou au fichier; cela ne signifie pas automatiquement que le contenu peut être redistribué.
- Ne pas importer une ressource avec `permission_required`, `permission_unverified` ou `reference_only_*` sans clarification des droits.
- Garder pour chaque extrait sa source précise, son URL ou identifiant stable, sa licence, son auteur lorsque requis, la date de collecte et le statut de validation.
- Les ressources `needs_linguistic_review`, `draft_needs_native_review` et `experimental` ne doivent pas être présentées comme des formes normatives validées.
- Pour l'entraînement vocal, ne pas mélanger transcription et audio si leurs licences diffèrent. La petite collection Common Voice haïtienne référencée ici est indiquée comme ASR, pas comme corpus TTS validé.

Le JSON local du dictionnaire n'est pas modifié par l'ajout de ce registre. Les sources enregistrées dans le dictionnaire sont conservées par l'application afin de rendre la provenance visible.

## Premier jeu de candidats

Le fichier Kaikki a été téléchargé dans `dataset/data/raw/kaikki_haitian_creole.jsonl`. Pour le transformer à nouveau en candidats séparés du contenu de l'application :

```powershell
python dataset/scripts/import_kaikki_candidates.py
```

La sortie est `dataset/data/processed/kaikki_ht_candidates.json`. L'importeur fusionne les lignes du même mot, conserve les identifiants de sens, les étiquettes, les exemples, la licence, les URLs et les numéros de ligne source. Le champ `review_status` reste `needs_human_validation` : cette sortie est destinée à la validation humaine, pas directement à l'application ou à l'entraînement.
