# KREYOLA — Audit des ressources existantes

**Phase :** 1 — Audit uniquement  
**Date :** 6 décembre 2026  
**Périmètre :** données linguistiques, ressources pédagogiques, exports RAG/offline, audio, provenance, dépendances et chemins d’utilisation Flutter/backend.  
**Méthode :** inventaire statique et lecture des fichiers locaux; comptage JSON/JSONL/CSV et inspection SQLite en lecture seule. Aucun contenu source n’a été modifié ni supprimé. Aucun test applicatif ou jugement linguistique par locuteur natif n’a été réalisé dans cet audit.

## 1. Résumé

KREYOLA dispose déjà d’un corpus conséquent : un lexique Kaikki/Wiktionary de **2 039 entrées marquées `VALIDATED`**, **10 leçons**, **10 dialogues**, un index SQLite FTS5 de **2 059 documents**, une base SQLite offline et des packs versionnés. L’application contient aussi un dictionnaire historique de **500 mots**, **25 proverbes** et **19 règles grammaticales**.

Les volumes donnent une bonne base de consultation, mais ne garantissent pas encore une réponse pédagogique fiable :

- Les 2 039 entrées du lexique portent un statut de validation, mais la validation enregistrée est une approbation générale du responsable du projet. Les notes indiquent que les traductions françaises proviennent d’une traduction automatique et ne sont pas relues linguistiquement. Les champs de contrôle montrent que la grammaire n’a pas été vérifiée pour ces entrées et que **1 879 entrées sur 2 039 n’ont pas d’exemple**.
- Le corpus canonique récent a `grammar: []` et `expressions: []`. Les **19 règles** et **25 proverbes** existent dans l’ancien corpus LangKreyolla, mais ne sont pas exportés comme documents spécialisés dans l’index RAG actuel.
- La recherche RAG est lexicale : elle transforme jusqu’à 12 mots en requête SQLite FTS5 reliée par `OR`, sans seuil de pertinence ni classification préalable de l’intention. Une question longue peut donc remonter un mot accessoire plutôt que la réponse demandée.
- Les réponses hors ligne du backend consultent d’abord un cache de **7 réponses générées en ligne**, sans statut de validation; le fallback Flutter, lui, utilise des règles limitées. L’historique est transmis à Gemini, mais n’est pas exploité par le générateur de réponse RAG hors ligne.
- Le manifeste et les packs SQLite sont présents et servis par des routes FastAPI, mais aucune consommation de ces packs par le client Flutter n’a été trouvée. Leur existence ne signifie donc pas que le chat Flutter les utilise sans réseau.
- La provenance est développée dans le corpus récent, mais les licences de plusieurs sources restent inconnues ou nécessitent une autorisation. Les exports historiques ne portent pas tous les mêmes champs de provenance.

## 2. Inventaire des ressources

### 2.1 Corpus brut, exports historiques et corpus révisé

| Ressource | Format / volume constaté | Structure et observations |
|---|---|---|
| `dataset/data/raw/kaikki_haitian_creole.jsonl` | JSONL, **2 260 lignes**, 2 694 003 octets | Export brut Kaikki; champs d’entrée comme `word`, `lang_code`, `pos`, `forms`, `senses`. Source lexicale en anglais et créole. |
| `dataset/data/processed/kaikki_ht_candidates.json` | JSON, **2 046 candidats**, 1 551 541 octets | Conserve source, URL, lignes sources, licence et statut de revue. |
| `dataset/data/processed/french_translation_candidates_001.csv` | CSV, **2 521 lignes** | Traductions françaises candidates; indique le modèle de traduction, la révision, la source et la licence. Le statut candidat ne vaut pas validation linguistique. |
| `dataset/data/processed/review_batches/french_translation_review_all.csv` | CSV, **2 521 lignes** | Colonnes de décision et de notes de réviseur présentes. La présence de colonnes de revue ne signifie pas que les traductions sont toutes relues. |
| `dataset/data/processed/corpus_draft.json` | JSON, 3 059 839 octets, **2 046 lexèmes** | Métadonnées décrivant un brouillon qui exige une revue humaine. |
| `dataset/data/processed/corpus_after_review_batch_001.json` à `...009.json` | JSON, **9 instantanés** de 3,06 à 5,06 Mo | Versions successives du lexique. À conserver comme historique tant qu’une source de vérité et une stratégie de génération n’ont pas été choisies. |
| `dataset/data/processed/corpus_after_audio_phase5_010.json` | JSON, **2 046 lexèmes**, 7 fiches audio | `grammar` et `expressions` sont vides. |
| `dataset/data/processed/corpus_after_pedagogy_phase6_011.json` | JSON, 5 088 093 octets | Version la plus récente observée : 2 046 lexèmes, 10 conversations, 7 fiches audio, aucune règle grammaticale ni expression dans les collections canoniques. |

Dans la version pédagogique, les statuts lexicaux sont **2 039 `VALIDATED` et 7 `REJECTED`**. Les 2 039 entrées acceptées sont toutes associées à la source `kaikki_wiktionary_ht`; leur provenance conserve URL, localisateur, licence déclarée et date de consultation. La validation renseignée est celle de Piton Rodjensky; ce n’est pas une validation indépendante par un linguiste ou un locuteur natif.

Les contrôles enregistrés sur les entrées `VALIDATED` indiquent :

- orthographe, sens, catégorie grammaticale, provenance et licence : `pass` pour les 2 039;
- vérification grammaticale : `not_checked` pour les 2 039;
- qualité d’exemple : `not_checked` pour 1 879; `pass` pour 160;
- prononciation : `not_checked` pour 286.

Les notes de validation précisent explicitement que les brouillons français ont été produits par Helsinki-NLP/OPUS-MT et ne sont pas revus linguistiquement. Les définitions conservées dans `definitions` sont essentiellement anglaises; les propositions françaises sont dans `translations`. Il y a **2 531 objets de traduction française** pour 2 039 entrées. Seules **160 entrées** ont au moins un exemple; aucun exemple français structuré n’a été trouvé dans les exemples du corpus.

Une normalisation qui retire les accents et la ponctuation produit **39 groupes de collisions** dans le lexique embarqué de 2 039 mots (2 000 formes normalisées distinctes). Exemples : `te` / `tè`, `angle` / `anglè`, `se` / `sè`, `l` / `l'`. Ce sont des collisions de normalisation, pas la preuve que les mots sont des doublons : ne pas les fusionner sans examen linguistique.

### 2.2 Ancien corpus LangKreyolla et dictionnaire Flutter

| Fichier | Quantité | Notes |
|---|---:|---|
| `dataset/data/langkreyolla_corpus_words.json` | 828 mots | Termes extraits de pages, occurrences et URL sources. |
| `dataset/data/langkreyolla_corpus_words_enriched.json` | 828 mots | 500 ont une définition récupérée; 328 n’en ont pas, selon les métadonnées historiques. |
| `dataset/data/langkreyolla_dataset.json` | 500 mots, 25 proverbes, 19 règles | Export historique combiné. |
| `dataset/data/langkreyolla_words.json` et `langkreyolla_words_with_definitions.json` | 500 mots chacun | Identiques octet pour octet. |
| `assets/data/langkreyolla_dataset.json`, `langkreyolla_words_with_definitions.json`, `langkreyolla_proverbs.json`, `langkreyolla_grammar_rules.json` | Copies embarquées | Chacune comparée est identique à sa version correspondante dans `dataset/data/`. |
| `assets/data/kreyola_validated_words.json` | 2 039 mots | Export du lexique révisé; fusionné en priorité par Flutter avant le corpus historique. |
| `assets/data/french_to_kreyol_overrides.json` | 1 traduction | Fichier de corrections explicites récent : `allumer/alime` → `limen`, avec exemple et source. |

Les exports historiques comportent des champs de provenance différents (`source_urls`, définitions hétérogènes). Le schéma `sources` plus complet du corpus récent n’est pas uniformément présent dans toutes ces copies.

La comparaison des termes normalisés trouve **303 termes en commun** entre les 500 termes historiques et le lexique récent; **187 termes historiques** ne figurent pas dans le lexique récent. Le dépôt Flutter fusionne les collections en utilisant l’identité du terme; la façon dont il traite toutes les collisions orthographiques n’a pas été évaluée ici.

### 2.3 Grammaire, proverbes, leçons et dialogues

- `dataset/data/langkreyolla_grammar_rules.json` : **19 règles**, toutes avec titre, contenu et URL; aucun champ média rempli. Ces règles proviennent de LangKreyolla et n’ont pas de licence de réutilisation établie dans le registre.
- `dataset/data/langkreyolla_proverbs.json` : **25 proverbes**, tous avec formulation et URL; seulement **1** a un champ `content` non vide; 24 fiches n’ont pas d’explication. Les médias sont des références, pas des fichiers embarqués.
- `assets/data/lessons.json` : **10 leçons**, 44 éléments de vocabulaire, 21 répliques, 13 questions de quiz et 10 objets de jeu. Les étiquettes du fichier sont `beginner` (5), `intermediate` (3) et `advanced` (2), alors que le plan directeur limite les niveaux officiels à `Debitan`, `Inetermedyè`, `Avanse`. Le mapping pédagogique reste à clarifier; les noms A1/A2/B1 existent dans les exports de cours.
- `dataset/lessons/pedagogical_lessons_001.json` : **10 leçons** reliées par les mêmes identifiants, 44 entrées de vocabulaire, 13 quiz et 10 exercices selon le rapport de génération. Toutes les leçons et conversations du RAG sont `REVIEW_REQUIRED`.
- `dataset/conversations/lesson_dialogues_001.json` : **10 dialogues / 21 tours**, issus du catalogue de leçons et à faire revoir linguistiquement.
- `assets/data/ui_ht.json` : traductions de libellés d’interface; aucune référence d’utilisation directe n’a été trouvée par recherche dans `lib/`.
- `kreyola-backend/data/evaluation.json` : **8 scénarios** de contrôle du chat, marqués `evaluation_only` et `needs_native_speaker_review`; le fichier indique qu’il ne faut pas s’en servir comme données d’entraînement.

### 2.4 Index RAG et mode offline

`dataset/exports/ai/rag_index.sqlite` (1 990 656 octets) contient une table `rag_documents` et un index FTS5 `rag_fts` :

| Type | Nombre | Niveau | Statut |
|---|---:|---|---|
| Lexique | 2 039 | `unassigned` | `VALIDATED` |
| Leçons | 10 | A1/A2/B1 | `REVIEW_REQUIRED` |
| Dialogues | 10 | A1/A2/B1 | `REVIEW_REQUIRED` |
| **Total** | **2 059** | 2 039 sans niveau | 2 039 `VALIDATED`, 20 `REVIEW_REQUIRED` |

Chaque document de l’index possède une liste `sources`; aucune ligne n’a `sources_json=[]`. En revanche, aucune collection `grammar` ni `expressions` n’est indexée. Le statut `VALIDATED` dans l’index reflète le statut du corpus; il ne transforme pas les traductions automatiques en validation native.

Le code `kreyola-backend/services/rag.py` construit la recherche FTS5 à partir des mots de l’utilisateur liés par `OR` et classe avec `bm25`. Il n’applique pas de seuil minimal de pertinence. La requête de chat n’active pas par défaut `verified_only`. La réponse offline du backend utilise parfois le premier résultat lexical comme réponse ou définition. Cela explique structurellement les réponses hors sujet observées.

`kreyola-backend/data/kreyola_learned_cache.sqlite` existe et contient **7 interactions** apprises depuis des réponses Gemini. Elles sont stockées comme brouillons `api_learned_draft` sans validation éditoriale; la recherche offline peut les restituer si la formulation est proche. Il s’agit d’un cache de réponses générées, pas d’un modèle entraîné.

Le backend est **FastAPI**, pas Django (`kreyola-backend/main.py`, `requirements.txt`). Le client envoie l’historique à Gemini. Le générateur `_build_offline_rag_reply` ne s’en sert pas pour interpréter les tours précédents. Si le backend n’est pas accessible, le fallback Flutter est un ensemble de règles et le dictionnaire embarqué, pas un modèle de langue local. Aucun fichier de poids de modèle local n’a été identifié dans le périmètre.

Des packs offline structurés existent (`dataset/exports/offline/`) : base SQLite de 2 736 128 octets, 2 039 lexèmes, 10 leçons, 10 conversations et 7 fiches audio, plus un manifeste de 5 packs avec tailles et SHA-256. Les routes du backend servent le manifeste et les packs. Aucune intégration de téléchargement/lecture de ces packs par `lib/` n’a été trouvée; les packs ne sont donc pas encore le magasin offline du chat Flutter.

### 2.5 Ressources audio et ASR

Inventaire des médias audio sous `assets/` et `dataset/audio/` : **56 fichiers**, **6 860 978 octets** au total : 26 WAV et 30 MP3.

- `assets/audio/` : **13 WAV**, 3 477 580 octets. Sept sont les prompts d’accueil/rappels du corpus, générés par Gemini TTS et marqués `REVIEW_REQUIRED`; six sont des effets d’interface. Les WAV vocaux sont mono, 24 kHz, d’environ 4,78 à 23,68 secondes. Les effets sonores sont mono, 44,1 kHz.
- `dataset/data/processed/audio_recording_plan.csv` : **116 lignes**; 109 `to_record_native`, 7 `tts_draft_needs_native_check`; 7 références `current_asset` renseignées.
- `dataset/data/processed/corpus_after_pedagogy_phase6_011.json` : 7 `audio_records`, tous pointant vers un fichier présent dans `assets/audio/`. Ils sont tous encore `REVIEW_REQUIRED` pour la prononciation.
- Les leçons structurées contiennent **44 identifiants de cible audio distincts**; aucun ne correspond aux 7 enregistrements livrés. Il manque donc les 44 audios de vocabulaire référencés par les leçons.
- `dataset/audio/asr_eval/` : 30 MP3 issus de Common Voice, plus 8 WAV de développement et 5 WAV de test (13 WAV d’évaluation). Les CSV ont 8 entrées `dev` et 5 `test`. `cv27_transcript_review.csv` a 13 lignes, avec sorties Whisper et Oswald, mais les 13 champs `reference_ok` sont vides : la revue de référence n’est pas terminée.
- `recording_prompts.csv` contient 30 prompts, tous à contrôler via leur champ `human_review_status`. Le gabarit de manifeste d’évaluation est vide par conception.
- Les fichiers vocaux d’évaluation ne sont pas des ressources pédagogiques distribuées dans l’application. Leur rôle est de mesurer l’ASR; ils ne fournissent pas de TTS validé.

Le projet utilise les packages Flutter `audioplayers`, `record`, `path_provider` et `http`. Le backend dépend de FastAPI, `faster-whisper`, `google-genai`, `python-dotenv` et `python-multipart`. `kreyola-backend/ASR.md` documente les prototypes Whisper et Oswald. Aucune conclusion de qualité ASR n’est tirée de cet audit, puisque le lot est petit et la revue des références encore vide.

## 3. Provenance et licences

`dataset/sources/source_registry.json` contient **12 sources**. Huit ont un champ `license` renseigné et quatre n’en ont pas : Akademi Kreyòl Ayisyen, Kreyo Lingo, Haiti-Référence et LangKreyolla. Les statuts de réutilisation comprennent notamment `permission_unverified`, `permission_required`, `per_item_license_required`, `allowed_noncommercial`, `allowed_with_share_alike` et `cc0`.

Points de vigilance relevés dans les métadonnées locales :

- Le lexique récent déclare `CC BY-SA and GFDL (upstream; version not specified on source page)`. La version exacte et la stratégie d’attribution/partage à appliquer doivent être clarifiées avant une redistribution de l’application ou de ses données.
- Les 500 mots historiques comprennent des données attribuées à plusieurs dictionnaires externes, mais les fichiers d’export ne portent pas tous une licence exploitable par entrée.
- Les références institutionnelles gratuites à consulter ne sont pas nécessairement des licences de copie ou de redistribution.
- Les contenus de cours internes et le TTS interne nécessitent encore la revue linguistique indiquée dans leurs notes de source.

Le registre est une bonne base de traçabilité, mais ses déclarations doivent être validées par ressource et par élément avant diffusion. Cet audit n’effectue pas de recherche juridique externe et ne donne pas d’avis légal.

## 4. Utilisation constatée dans le code

- `lib/dictionary_repository.dart` charge `assets/data/kreyola_validated_words.json`, puis le dictionnaire historique, ses suppléments de proverbes et de grammaire. Les données sont embarquées dans Flutter.
- `lib/chat_page.dart` possède un fallback local par règles et cherche dans le dictionnaire/leçons embarqués. Il n’utilise pas l’index SQLite FTS5 du backend lorsque le backend est inaccessible.
- `kreyola-backend/services/rag.py` ouvre `dataset/exports/ai/rag_index.sqlite` en lecture seule pour la recherche locale côté serveur.
- `kreyola-backend/services/offline_sync.py` lit le manifeste et les fichiers de packs; les routes correspondantes sont dans `kreyola-backend/main.py`.
- `kreyola-backend/data/lessons.py` lit le même `assets/data/lessons.json` que Flutter. Ce dépôt utilise donc FastAPI, contrairement à la mention Django dans la mission.
- Les six modules prévus restent les consommateurs fonctionnels du corpus : Vokabilè, Konvèsasyon, Dyalòg & Vwa, Kwiz & Òtograf, Diksyonè et KREYOLA IA. Cet audit ne modifie ni leurs écrans ni leurs flux.

## 5. Principaux problèmes et recommandations pour la suite

1. **Clarifier le sens des statuts.** Séparer approbation interne, validation native/experte, validation de traduction, licence et contrôle orthographique; ne pas considérer `VALIDATED` comme une certification de tous les champs.
2. **Établir une source de vérité et une génération reproductible.** Plusieurs exports et copies sont identiques. Les conserver pour l’instant; décider ensuite lequel est canonique et comment les assets Flutter sont générés.
3. **Revoir le lexique français.** Les traductions machine non relues, les 1 879 entrées sans exemple et les collisions de normalisation sont les priorités linguistiques.
4. **Compléter les ressources pédagogiques du RAG.** Les 19 règles, proverbes, expressions et dialogues doivent avoir une structure et une provenance adaptées avant d’être indexés comme faits pédagogiques.
5. **Rendre la recherche plus intentionnelle.** Distinguer traduction, définition, grammaire, exemple, correction et conversation; ne pas formuler une réponse depuis un résultat FTS faible ou un cache Gemini non validé.
6. **Clarifier l’architecture offline.** Décider si le chat offline doit d’abord être un tuteur déterministe fondé sur des réponses validées, ou si une inférence locale est aussi visée. Les packs backend doivent être reliés explicitement au client s’ils sont censés alimenter l’app.
7. **Terminer la validation ASR/audio.** Faire relire les références des 13 clips, mesurer sur davantage de voix et valider les 7 prompts TTS par un locuteur compétent; produire les audios manquants seulement avec droits et validation.
8. **Compléter les licences.** Mettre en attente toute nouvelle intégration dont l’autorisation de redistribution, de modification et d’usage hors ligne n’est pas claire.

## 6. Fichiers inspectés et changements

Les principaux fichiers examinés sont `dataset/data/**`, `dataset/exports/**`, `dataset/sources/source_registry.json`, `dataset/lessons/**`, `dataset/conversations/**`, `dataset/audio/**`, `assets/data/**`, `assets/audio/**`, `dataset/scripts/**`, `lib/dictionary_repository.dart`, `lib/chat_page.dart`, `lib/assistant_api.dart`, `kreyola-backend/services/rag.py`, `assistant.py`, `offline_sync.py`, `main.py`, ainsi que les manifestes et dépendances Flutter/backend.

**Changement effectué dans cette phase :** création de `docs/audit_ressources.md`, ce rapport uniquement.  
**Données et code source modifiés/supprimés :** aucun.  
**Tests :** aucun test applicatif lancé; les chiffres proviennent de lectures et de comptages statiques.  
**Limites :** pas de validation par locuteur natif, pas de vérification juridique externe, pas de mesure qualitative complète des réponses ni d’essai de synchronisation Flutter.

## 7. Décisions attendues avant la phase 2

Avant la recherche documentaire approfondie de la phase 2, il faudra décider :

1. Si le rapport d’audit est accepté comme base de travail.
2. Si les sources à licence inconnue restent uniquement des références, sans nouvelle copie ni redistribution.
3. Si l’objectif offline prioritaire est un tuteur déterministe vérifiable, un petit modèle local à évaluer, ou une combinaison des deux.
4. Si les trois niveaux de l’application restent exactement `Debitan`, `Inetermedyè`, `Avanse` et comment les niveaux `beginner/intermediate/advanced` et A1/A2/B1 sont mappés.
5. Si la phase 2 peut commencer en consultation documentaire seulement, sans téléchargement ni intégration de ressources protégées.

**La phase 2 n’a pas commencé.** Aucune ressource nouvelle n’a été intégrée.
