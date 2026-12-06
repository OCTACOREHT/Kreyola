# KREYOLA — Audit initial du système audio

Date : 5 décembre 2026  
Périmètre : application Flutter, backend, ressources audio et corpus linguistique. Audit effectué avant les changements audio de cette étape.

## Résumé

- Le backend du dépôt est **FastAPI**, pas Django (`kreyola-backend/main.py`, `requirements.txt`). Il existe une route `POST /api/v1/assistant/welcome/audio` qui appelle le TTS Gemini et renvoie du WAV. Cette génération dépend d’Internet et d’une clé API.
- Flutter dépend déjà de `audioplayers` (résolu dans le lockfile en 6.7.1). Les sons d’interface et l’accueil peuvent être lus. La page Dictionnaire utilise aussi le TTS serveur pour les proverbes. Il n’existe pas encore de service partagé couvrant les fichiers de cours, la lecture répétée, le volume et la vitesse.
- Aucun package d’enregistrement vocal n’est déclaré. Le bouton micro du chat ne capture pas le son : il ne fait qu’activer un état visuel et affiche un message.
- Android ne déclare pas `RECORD_AUDIO`; iOS ne déclare pas `NSMicrophoneUsageDescription`.
- `assets/audio/` contient 13 WAV, totalisant 3 477 580 octets (environ 3,32 Mio). Aucun MP3 ou OGG n’y est présent. Sept clips de consignes d’accueil sont documentés dans le pack hors ligne; ils sont générés par IA et gardent `REVIEW_REQUIRED` / `unreviewed`. Les six autres fichiers servent aux effets d’interface.
- La copie de corpus `corpus_after_pedagogy_phase6_011.json` contient 2 046 entrées lexicales, 10 conversations et 7 `audio_records`. Les 88 références `audio_target_id` présentes dans les leçons ne correspondent à aucun de ces 7 enregistrements. Aucun audio de mot ou de dialogue pédagogique n’est donc réellement livré par ces références.

## Architecture proposée

1. **Flutter `AudioPlaybackService`** au-dessus d’`audioplayers` : sources asset/local/URL, lecture/pause/arrêt, progression, volume, vitesse et répétition. Le manifeste du corpus garde le lien entre identifiant pédagogique, texte, fichier, locuteur et validation.
2. **Flutter `VoiceRecordingService`** au-dessus de `record` : permission au moment de l’usage, capture mono 24 kHz WAV pour prototype, arrêt, écoute, nouvelle prise et suppression locale. Sur le Web, la prise reste un Blob en mémoire et doit être révoquée à la fermeture.
3. **FastAPI, derrière une interface ASR remplaçable** : endpoint d’envoi audio séparé de l’interface Flutter. Aucune transcription ou note de prononciation n’est affichée avant qu’un moteur réel n’ait été choisi et évalué.
4. **Packs hors ligne** : manifeste JSON versionné, médias dans le système de fichiers, empreinte SHA-256, taille, format, langue, locuteur, licence et statut de revue. Les médias ne sont pas stockés comme blobs SQLite.
5. **Enregistrements natifs** : conserver à part les voix de locuteurs consentants et validées; les voix TTS actuelles restent identifiées comme synthétiques et non validées.

## Options évaluées

### Lecture et capture Flutter

- **Lecture : conserver `audioplayers`**. Il est déjà installé et utilisé, couvre les plateformes ciblées et expose les commandes de lecture. Les codecs disponibles dépendent du système et du navigateur; valider MP3/OGG sur les cibles KREYOLA. MP3 est le format de distribution le plus sûr pour un premier pack multiplateforme. Garder la source WAV et offrir une variante MP3/Opus après tests de compatibilité.
- **Capture : package `record`** (BSD-3-Clause), qui prend en charge Android, iOS, Windows, Linux, macOS et Web avec enregistrement fichier/flux et contrôles de permission. Les formats ne sont pas identiques sur toutes les plateformes; utiliser WAV/PCM pour le prototype, puis mesurer taille et latence avant de fixer le format des envois ASR.

### ASR créole

- **Whisper** reconnaît le code de langue `ht`, ce qui permet de le tester comme ligne de base. La présence d’un code de langue ne garantit pas une qualité pédagogique suffisante; comparer sur un jeu local tenu à l’écart, avec différents accents, bruits et âges.
- **Oswald-ASR-0.6-V2** est spécialisé en créole haïtien (Apache-2.0). Son auteur rapporte WER 9,1 sur 1 316 extraits et WER 5,2 sur une évaluation de téléphones avec dix locuteurs nouveaux. Ce sont des mesures de l’auteur, pas des résultats reproduits par KREYOLA; ses limites publiées incluent notamment des erreurs sur des extraits YouTube et des répétitions de texte. Le modèle n’est pas proposé par un fournisseur d’inférence et nécessite une évaluation/hébergement propre.
- **Choix de conception** : interface `SpeechRecognizer` derrière FastAPI; évaluer Whisper et Oswald en parallèle, sans rendre l’un d’eux obligatoire à l’app. Comparer les mots après normalisation prudente et présenter les incertitudes comme telles. Ne pas calculer de score phonétique à partir d’une simple transcription.

### TTS créole

- **Gemini Flash-Lite TTS existant** : prototype distant déjà branché. Il ne fonctionne pas hors ligne et la qualité de prononciation en créole doit être vérifiée par des locuteurs haïtiens. Tarification API publiée : gratuit selon les quotas du niveau gratuit; au niveau payant, l’audio coûte actuellement 6 USD par million de tokens audio (environ 0,0015 USD/10 s selon Google) jusqu’au 31 décembre 2026, puis 12 USD/million à partir du 1er janvier 2027; le texte est facturé séparément. Les conditions Google indiquent que les entrées du niveau gratuit peuvent être utilisées pour améliorer leurs produits, contrairement au niveau payant. Vérifier conditions, quotas et budget avant un déploiement public.
- **Fatiman-TTS-v2** est une piste locale spécialisée en créole (CC-BY-4.0), basée sur Pocket TTS, modèle 0,3 milliard de paramètres et environ 1,34 Go de poids indiqués sur sa page. Il permet de produire une voix à partir d’un extrait de référence; les voix publiées ont un consentement indiqué, et tout clonage exige le consentement du locuteur. Tester fluidité, accents, durée de démarrage, mémoire et prononciation avant de retenir un usage dans l’app.
- **TTS de secours** : enregistrements de locuteurs natifs avec consentement, texte relu et validation par locuteurs compétents. C’est la voie la plus sûre pour une prononciation pédagogique stable et un fonctionnement hors ligne.

## Priorités de livraison

1. Lecture réutilisable et contrôles; enregistrement, écoute, nouvelle prise et gestion des permissions/erreurs.
2. Relier un petit lot d’audios de locuteurs natifs aux mots et phrases, réparer les 88 cibles sans fichier, valider l’index et les licences.
3. Packs hors ligne versionnés avec contrôle d’intégrité, téléchargement et espace requis.
4. Prototype ASR comparatif Whisper / Oswald, puis API remplaçable et retour pédagogique prudent.
5. Évaluation TTS Gemini / Fatiman / voix humaines, sans prétendre qu’une voix non validée est correcte.
6. Intégrer progressivement Vokabilè, Konvèsasyon, Dyalòg & Vwa, Kwiz & Òtograf, Diksyonè et KREYOLA IA.

## Limites de cet audit

Les durées et tailles des fichiers sont vérifiées dans les fichiers locaux. Les qualités de prononciation et de naturel ne sont pas évaluées à l’oreille ici. Les statistiques ASR et spécifications des modèles sont celles publiées par leurs auteurs et doivent être reproduites sur un jeu d’évaluation KREYOLA avant usage pédagogique.
