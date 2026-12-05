# KREYOLA — Rapport d’audit initial du corpus

**Date de l’audit :** 5 décembre 2026
**Périmètre :** les 9 fichiers JSON de `dataset/data/`, les ressources JSON de `assets/data/`, les données du backend, ainsi que leurs références dans le code.
**Phase exécutée :** Phase 1 uniquement. Les fichiers sources n’ont été ni déplacés, ni supprimés, ni modifiés.

## Résumé

Les fichiers contiennent un lexique de 828 mots extraits de 44 pages de règles et de proverbes, 25 proverbes et 19 règles grammaticales. Parmi les 828 mots, 500 ont au moins une définition récupérée dans trois dictionnaires externes; 328 n’en ont pas. Le projet contient aussi 10 leçons Flutter structurées et une ancienne collection backend de 3 leçons. Le rapport de collecte précise que le site source ne publiait pas d’index complet de dictionnaire : les 828 mots constituent donc du vocabulaire relevé dans des pages publiques, pas un dictionnaire exhaustif.

Plusieurs fichiers sont des copies de mêmes collections. L’application Flutter lit des copies identiques dans `assets/data/`; son dépôt fusionne les fichiers complémentaires en dédoublonnant les éléments. Une divergence fonctionnelle existe entre les leçons Flutter et celles servies par l’API FastAPI : leurs identifiants et leurs schémas sont différents.

La provenance de chaque mot est généralement indiquée, mais aucune licence n’est enregistrée dans les métadonnées locales. C’est un point à résoudre avant redistribution : les définitions Kaikki proviennent de Wiktionary; les conditions de Kreyo Lingo interdisent la redistribution sans consentement écrit. La licence des éléments Haiti-Référence et LangKreyolla n’est pas établie dans les fichiers examinés.

## Inventaire des fichiers

| Fichier | Taille | Structure et quantité | Notes d’audit |
|---|---:|---|---|
| `langkreyolla_corpus_words.json` | 335 781 octets | `metadata`, `items`; 828 mots | Champs : `term`, `occurrences`, `source_urls`. 828 termes uniques; URLs présentes pour chaque terme. |
| `langkreyolla_corpus_words_enriched.json` | 563 830 octets | `metadata`, `items`; 828 mots | Ajoute `definitions` et `definition_status`. 500 mots ont une définition, 328 ont le statut `not_found_in_external_dictionary`. |
| `langkreyolla_dataset.json` | 951 652 octets | `metadata`, `words`, `proverbs`, `grammar_rules`; 500, 25 et 19 | Export combiné utilisé comme source principale par Flutter. Les mots sans définition externe en sont exclus. |
| `langkreyolla_dataset_clean.json` | 951 652 octets | Même contenu que l’export combiné | Identique octet pour octet à `langkreyolla_dataset.json`. |
| `langkreyolla_dataset_full.json` | 951 654 octets | Même contenu JSON que l’export combiné | Objet JSON identique après décodage; les deux octets de différence ne correspondent pas à des entrées supplémentaires. Le nom « full » ne décrit donc pas un contenu plus complet. |
| `langkreyolla_words.json` | 913 086 octets | `metadata`, `items`; 500 mots | Contenu identique à `langkreyolla_words_with_definitions.json`. |
| `langkreyolla_words_with_definitions.json` | 913 086 octets | `metadata`, `items`; 500 mots | Copie exacte de `langkreyolla_words.json`; utilisée par Flutter comme complément. |
| `langkreyolla_proverbs.json` | 15 654 octets | `metadata`, `items`; 25 proverbes | Les 25 proverbes ont un champ `proverb` et une source URL. 24 champs `content` sont vides. |
| `langkreyolla_grammar_rules.json` | 21 781 octets | `metadata`, `items`; 19 règles | Les 19 règles ont un titre, un contenu et une URL de source. Les champs `media` sont vides. |
| `scrape_report.json` | 1 911 octets | Rapport de collecte | 44 pages de source, 61 URL de sitemap, aucune erreur inscrite; indique 25 proverbes, 19 règles, 828 mots extraits et 500 mots avec définitions. |

Les métadonnées indiquent `language: "ht"` et `schema_version: "1.0.0"`. Aucun fichier ne contient de champ de licence ou de registre de validation linguistique.

## Structure et qualité observées

### Lexique

- `term`, `occurrences` et `source_urls` sont présents sur les 828 lignes du corpus; il n’y a pas de doublon exact de `term` après normalisation en minuscules et retrait des espaces extérieurs.
- Le nombre d’occurrences est 1 pour 478 mots; les autres apparaissent plusieurs fois dans les pages analysées.
- Les définitions totalisent 769 objets pour les 500 mots enrichis. 356 mots ont un objet de définition, les autres mots définis ont plusieurs sens ou sources.
- Les objets proviennent de **Kaikki/Wiktionary (366)**, **Haiti-Référence (235)** et **Kreyo Lingo (168)**.
- Les champs varient selon la source. Kaikki fournit notamment `glosses`, `part_of_speech` et `tags`; Haiti-Référence fournit `english`, `french`, `headword`, `example` et `updated_at`. Les objets Kreyo Lingo ne partagent pas tous les champs des autres sources.
- Parmi les objets Haiti-Référence, 235 ont le champ `english`, 222 ont un champ `french` non vide et 165 ont un exemple non vide. Les exemples ne sont pas systématiquement accompagnés de traduction.
- La métadonnée globale `definitions_language: "en"` ne décrit pas tous les champs : les objets Haiti-Référence contiennent également des traductions françaises. La langue doit être portée au niveau de chaque gloss/traduction dans un schéma futur.
- `definition_status` décrit le résultat du rapprochement avec un dictionnaire externe. Il ne signifie pas que le contenu a été relu ou validé par un locuteur natif.
- Le vocabulaire porte des URLs de pages source LangKreyolla, mais pas d’identifiant stable propre à chaque entrée, de statut `RAW/CLEANED/VALIDATED`, ni de date de validation.

### Proverbes et grammaire

- Les 25 proverbes ont des identifiants uniques, une formulation `proverb`, une URL et le type `proverb_explanation`. Les 24 contenus vides ne fournissent pas d’explication contextuelle dans le JSON. Un proverbe a une liste `media` vide; les autres références média sont des liens externes.
- Les 19 règles grammaticales ont des identifiants et titres uniques, un contenu de 281 à 1 546 caractères et une URL source. Aucune collection d’exemples pédagogiques normalisés n’est présente; le texte de règle contient parfois ses propres exemples.
- Aucun caractère de remplacement Unicode `U+FFFD` n’a été détecté dans les neuf JSON.

## Doublons et relations entre fichiers

1. `langkreyolla_dataset.json` et `langkreyolla_dataset_clean.json` sont identiques octet pour octet.
2. `langkreyolla_dataset_full.json` contient les mêmes données après décodage JSON que ces deux fichiers.
3. `langkreyolla_words.json` et `langkreyolla_words_with_definitions.json` sont identiques octet pour octet.
4. Les collections `words`, `proverbs` et `grammar_rules` de l’export combiné sont égales aux listes `items` des fichiers spécialisés correspondants.
5. Dans `assets/data/`, les quatre fichiers de données utilisés par Flutter sont identiques octet pour octet à leurs versions de `dataset/data/`.

Ces copies sont conservées en l’état. Il faudra choisir une source de vérité et une procédure de génération avant toute normalisation ou suppression.

## Provenance et licences

`scrape_report.json` cite `https://langkreyolla.com/` comme source des pages de grammaire et de proverbes. Il indique qu’aucun index de mots ni export de proverbes n’était publié; les requêtes de vérification `moun`, `dlo`, `kay` et un proverbe ont toutes renvoyé `no_result`. Les 828 termes ont plutôt été extraits des pages de règles et de proverbes.

Le rapport liste trois sources externes de définitions : Kaikki, Kreyo Lingo et Haiti-Référence. Leur présence dans les données n’est pas accompagnée d’un champ de licence par entrée.

- Kaikki indique que ses données extraites de Wiktionary sont distribuées sous les mêmes licences que Wiktionary, notamment CC BY-SA et GFDL. Les attributions, liens de source et obligations applicables doivent être préservés. [Kaikki — licence et données](https://kaikki.org/dictionary/)
- Les conditions de Kreyo Lingo déclarent que le contenu de sa plateforme appartient à Kreyo Lingo LLC et interdisent sa copie ou redistribution sans consentement écrit. Les 168 objets attribués à cette source doivent être mis en attente de redistribution tant que l’autorisation n’est pas clarifiée. [Conditions de service Kreyo Lingo](https://kreyolingo.com/terms-of-service/)
- Pour Haiti-Référence, les fichiers ne donnent pas de licence; les conditions de réutilisation des 235 objets restent à confirmer auprès de la source. [Haiti-Référence](https://www.haiti-reference.info/pages/creole/diction/)
- Les fichiers n’indiquent pas de licence pour le contenu extrait de LangKreyolla. Lors de la consultation externe de l’audit, la page d’accueil à l’URL enregistrée affichait un contenu sans rapport avec l’apprentissage du créole. La continuité et la provenance des pages collectées doivent être vérifiées avant de poursuivre l’extraction. [URL LangKreyolla enregistrée](https://langkreyolla.com/)

Le rapport de scraping et les métadonnées n’enregistrent pas les licences, les versions de dumps, les révisions source, les dates de consultation propres à chaque dictionnaire, ni les modifications apportées aux définitions.

## Dépendances du projet

- `lib/dictionary_repository.dart` lit `assets/data/langkreyolla_dataset.json` comme collection principale et charge également les fichiers spécialisés `words_with_definitions`, `proverbs` et `grammar_rules`.
- `DictionaryCatalog.fromCollections` fusionne les collections sur leurs clés d’identité afin de ne pas afficher deux fois les mêmes mots, proverbes et règles.
- `pubspec.yaml` inclut le dossier `assets/data/` comme ressources Flutter. `dataset/data/` lui-même n’est pas déclaré comme ressource applicative.
- Le backend du dépôt utilise FastAPI. `kreyola-backend/main.py` importe `LESSONS` depuis `kreyola-backend/data/lessons.py` et expose cette liste par `/api/v1/lessons` et `/api/v1/lessons/{lesson_id}`. Il ne lit pas `dataset/data/` ni `assets/data/` pour ces routes.
- `kreyola-backend/data/evaluation.json` est utilisé par `scripts/validate_evaluation.py`. Ce fichier déclare explicitement `purpose: evaluation_only`, interdit son usage comme données d’entraînement et indique `review_status: needs_native_speaker_review`.
- Le validateur a été exécuté pendant l’audit : il accepte les 8 cas, leurs IDs et leurs références vers `assets/data/lessons.json`. Il ne compare pas ces références à la liste `LESSONS` de l’API.

## Autres ressources pédagogiques pertinentes

### Leçons Flutter : `assets/data/lessons.json`

- Fichier de 21 045 octets; racine : `version`, `language`, `lessons`; version `1.0.0`, langue `ht`.
- 10 leçons, ordonnées de 1 à 10 : 5 `beginner`, 3 `intermediate`, 2 `advanced`. Ces étiquettes ne sont pas explicitement reliées aux niveaux CECR A1–B2.
- Contenu total : 44 entrées de vocabulaire, 21 répliques de dialogue, 13 questions de quiz et 10 objets de jeu.
- Les 44 entrées de vocabulaire ont `word`, `translation_fr`, `example_ht` et `example_fr`; les 21 dialogues ont un locuteur et du texte HT/FR; les 13 quiz ont question, options, index de correction et explication. Les index de correction sont tous dans les limites des choix.
- Les identifiants et numéros d’ordre sont uniques; aucun mot de vocabulaire n’est répété dans les 44 entrées.
- Le fichier ne consigne pas les sources, la licence, les auteurs/relecteurs, un statut de validation linguistique ni les dates de validation.
- Flutter lit ce fichier localement depuis `lib/main.dart`, ce qui permet un usage hors ligne.

### Leçons de l’API : `kreyola-backend/data/lessons.py`

- Collection Python codée en dur de 3 leçons, toutes de niveau `debutant`, avec 12 mots, 6 exemples et 3 quiz; aucun dialogue n’est défini.
- Schéma plus ancien : `creole`/`french`, `examples`, puis quiz `question`/`choices`/`answer`. Il ne comporte pas les champs `title_ht`, `title_fr`, `order`, `activity_type` ou `xp_reward` utilisés par Flutter.
- IDs API : `salitasyon`, `prezantasyon`, `chif`. IDs Flutter : `lesson_01_salitasyon`, `lesson_02_prezantasyon`, etc. Aucun ID n’est commun aux deux listes.
- Les IDs des cas d’évaluation ciblent les nouvelles leçons Flutter. L’API `/api/v1/lessons` renvoie encore l’ancienne liste; le validateur actuel ne détecte pas ce décalage.
- Aucune provenance, licence ou validation linguistique n’est documentée pour cette collection Python.

### Fallback de l’application : `lib/main.dart`

`HomeShell` embarque une leçon de secours pour `lesson_01_salitasyon` avec 2 entrées de vocabulaire, 2 répliques de dialogue et 1 quiz. Elle ne sert que si le chargement du fichier Flutter échoue ou laisse la liste vide. C’est une quatrième copie partielle du contenu de salutation à garder en tête lors du choix d’une source de vérité.

### Interface localisée : `assets/data/ui_ht.json`

Fichier de 3 013 octets et 71 chaînes réparties dans 10 groupes (accueil, onboarding, navigation, guide, chat, apprentissage, feedback, profil, etc.). Il n’a pas de champs de version, provenance, licence ou validation. La recherche dans le code n’a trouvé aucun lecteur de `ui_ht.json`; il est déclaré via l’inclusion de tout `assets/data/` dans `pubspec.yaml`, mais semble actuellement inutilisé à l’exécution.

### Jeu d’évaluation backend : `kreyola-backend/data/evaluation.json`

Fichier de 3 824 octets, version `0.1.0`, 8 cas uniques portant sur 5 IDs distincts de leçons Flutter. Tous les cas possèdent les champs attendus et pointent vers un ID présent dans le JSON Flutter. Le statut impose encore une relecture par un locuteur natif; les faits attendus sont écrits en anglais alors que les messages utilisateur sont en créole haïtien. Le fichier demande explicitement de rester séparé des données d’entraînement.

## Décisions à prendre avant la phase 2

1. Choisir si le corpus extrait des pages d’apprentissage est conservé séparément du lexique issu de dictionnaires externes.
2. Obtenir ou documenter les droits de redistribution pour Kreyo Lingo et Haiti-Référence; conserver les obligations applicables aux entrées Wiktionary/Kaikki.
3. Vérifier le domaine LangKreyolla et les conditions du contenu source, compte tenu de l’écart entre le rapport de collecte et la page actuellement observée.
4. Décider si les 24 proverbes sans explication peuvent être affichés uniquement comme proverbes, ou s’ils doivent attendre un enrichissement validé.
5. Déterminer quelle copie est la source de vérité entre `dataset/data/` et `assets/data/`; ne rien déplacer ni supprimer avant cette décision.
6. Choisir si les routes de leçons de FastAPI doivent être alignées sur le jeu de 10 leçons Flutter, ou si ces deux catalogues ont des usages distincts; décider comment traiter la leçon fallback et le fichier `ui_ht.json` inutilisé.
7. Faire relire les contenus pédagogiques et les cas d’évaluation par un locuteur natif avant de leur attribuer le statut `VALIDATED`.

## Bilan de cette phase

- **Travail effectué :** inventaire des neuf JSON du corpus et des ressources pédagogiques pertinentes, analyse de structures, volumes, champs, répétitions, provenance et dépendances de code; comparaison des jeux de leçons Flutter, backend, fallback et évaluation.
- **Fichier créé :** `dataset/reports/audit_report.md`.
- **Fichiers sources modifiés ou supprimés :** aucun.
- **Entrées comptées :** 828 mots extraits, 500 mots avec définitions externes, 25 proverbes, 19 règles, 10 leçons Flutter, 3 leçons API et 8 cas d’évaluation.
- **À valider :** droits de redistribution, statut actuel du domaine LangKreyolla, qualité linguistique des définitions et des proverbes.
- **Prochaine étape proposée :** attendre les décisions listées ci-dessus. La Phase 2 ne commence pas dans le cadre de cet audit.
