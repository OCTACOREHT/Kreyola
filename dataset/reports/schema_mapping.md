# Comparaison des ressources existantes au schéma unifié

Date de génération : 5 décembre 2026. Comparaison en lecture seule; aucun JSON source n'a été modifié.

## Inventaire observé

- `dataset/data` contient 10 JSON racine : `langkreyolla_corpus_words.json`, `langkreyolla_corpus_words_enriched.json`, `langkreyolla_dataset.json`, `langkreyolla_dataset_clean.json`, `langkreyolla_dataset_full.json`, `langkreyolla_grammar_rules.json`, `langkreyolla_proverbs.json`, `langkreyolla_words.json`, `langkreyolla_words_with_definitions.json`, `scrape_report.json`.
- Corpus combiné : 500 mots avec définitions, 500 avec URL de collecte; 769 objets de définition.
- Corpus source : 828 termes; dans l'export enrichi, 500 ont au moins une définition et 328 n'en ont pas.
- Sources inscrites sur les objets de définition : 769/769 ont à la fois `source` et `source_url`.
- Couverture inégale des champs sur les définitions : `glosses` 534/769; `english` 235/769; `french` 222/769; `part_of_speech` 534/769; `example` 165/769; `source_word` 366/769; `tags` 366/769; `updated_at` 235/769.
- Candidats Kaikki préparés à part : 2046; ils ne font pas partie du dictionnaire chargé par Flutter.
- Proverbes : 25, dont 1 avec contenu explicatif non vide; 25 avec URL.
- Grammaire : 19, dont 19 avec contenu non vide; 19 avec URL.
- Leçons Flutter séparées : 10 leçons, 44 items de vocabulaire, 21 tours de dialogue, 13 questions de quiz. Aucune leçon ne porte de référence `sources`.
- `assets/audio/` contient 13 fichiers audio, mais les datasets `dataset/data/*.json` n'ont pas de collection d'enregistrements audio ni de liens vers ces fichiers.
- 2 groupe(s) de JSON ont un contenu égal après décodage et tri des clés : `langkreyolla_dataset.json`, `langkreyolla_dataset_clean.json`, `langkreyolla_dataset_full.json`; `langkreyolla_words.json`, `langkreyolla_words_with_definitions.json`

### Origines des définitions déjà présentes

| Source déclarée | Définitions |
|---|---:|
| Kaikki/Wiktionary | 366 |
| Haiti-Référence | 235 |
| Kreyo Lingo | 168 |

## Correspondance avec `dataset/schemas/corpus_schema.json`

| Collection cible | Données actuelles | Réutilisable | À transformer ou absent |
|---|---|---|---|
| `lexicon` | `langkreyolla_dataset.json:words`; aussi `langkreyolla_corpus_words*.json` et Kaikki candidates | `term`, définitions/glosses, traductions FR/EN, POS lorsqu'elles existent, exemples, URLs et noms de sources | Créer un ID stable; ramener les champs hétérogènes dans `translations`/`definitions`; attribuer langue de chaque texte; thèmes absents; niveau souvent absent; licence par élément absente des anciens objets; statut existant non compatible; prononciation absente. Les candidats Kaikki ont licence et revue nécessaire, mais leur `needs_human_validation` doit être mappé vers `REVIEW_REQUIRED`. |
| `grammar` | `langkreyolla_dataset.json:grammar_rules` | `id`, `title`, `content`, `source_url` | Renommer en `title_ht`; séparer l'explication et les exemples actuellement inclus dans du texte libre; ajouter références de licence et statut de validation. |
| `expressions` | `langkreyolla_dataset.json:proverbs` | `id`, `proverb`, `content`, `source_url` | Séparer sens littéral/contextuel, traduction, exemple et contexte culturel; 24/25 explications sont vides; ajouter statut et provenance/licence exploitable. |
| `conversations` | `assets/data/lessons.json` contient des dialogues de leçons; le backend possède aussi des leçons distinctes | `speaker`, `text_ht`, `text_fr` sont proches des tours du schéma | Aucune collection de conversation autonome; contexte/situation, références/licence, liens stables aux mots et validation manquent. Les niveaux `beginner`/`debutant` ne doivent pas être convertis automatiquement en CEFR. |
| `audio_records` | Aucun index audio de corpus | Les fichiers sous `assets/audio/` existent comme assets de l'application | Pas de métadonnées corpus associées : identifiant, transcription liée, locuteur, durée, format normalisé, qualité, licence/source. Ne pas supposer que les WAV d'interface sont des enregistrements linguistiques d'entraînement. |

## Décision de migration proposée

1. Garder les fichiers existants comme sources immuables et choisir un export combiné comme entrée de migration après comparaison des copies.
2. Transformer d'abord en copie de travail; attribuer des IDs déterministes à partir du terme/identifiant source, tout en gardant l'URL et l'identifiant original.
3. Mettre les niveaux pédagogiques à `unassigned` et les statuts non examinés à `REVIEW_REQUIRED`; ne pas déduire une validation à partir du simple fait qu'une définition existe.
4. Ne pas transférer de texte provenant d'une source dont la licence est absente ou non autorisée dans l'export redistribuable; conserver cette référence dans l'audit seulement.
5. Construire séparément un registre d'audio; distinguer les audios d'interface, les voix TTS générées et les enregistrements de locuteurs.

## Limites de cette étape

Cette comparaison ne nettoie, ne normalise, n'approuve et ne migre aucun contenu. Les leçons Flutter et les leçons backend sont signalées comme ressources connexes; leurs contenus n'ont pas été fusionnés. Le contrôle de conformité complet du schéma requiert encore un validateur Draft 2020-12.


## Mise a jour apres integration du catalogue de lecons

Le backend ne maintient plus un jeu de lecons Python distinct. kreyola-backend/data/lessons.py lit maintenant le JSON partage ssets/data/lessons.json. Voir dataset/reports/lesson_catalog_integration_001.md pour les statistiques, tests et limites de provenance.
