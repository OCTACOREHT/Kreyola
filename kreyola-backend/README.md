# KREYOLA Backend

API FastAPI de démarrage pour le contenu pédagogique de KREYOLA.

## Démarrer sous Windows (PowerShell)

Depuis ce dossier, active l’environnement virtuel puis lance le serveur :

```powershell
.\.venv\Scripts\Activate.ps1
fastapi dev main.py
```

Documentation interactive : <http://127.0.0.1:8000/docs>

## Routes disponibles

- `GET /` : message d’accueil
- `GET /api/v1/health` : état de l’API
- `GET /api/v1/lessons` : liste des leçons de démonstration
- `GET /api/v1/lessons/{lesson_id}` : détail d’une leçon
- `POST /api/v1/assistant/welcome` : génère le texte créole de l’accueil
- `POST /api/v1/assistant/welcome/audio` : renvoie un WAV pour lire le texte créole exact

Les leçons sont actuellement des données de démonstration en mémoire. Elles seront ajustées avec l’équipe et pourront ensuite être déplacées dans des fichiers JSON ou une base de données.

## Contrat de réponse du robot

Le schéma `schemas.chat.ChatReply` définit le format à utiliser pour les réponses conversationnelles :

```json
{
  "text_ht": "Bonjou, Ana! Kijan ou ye jodi a?",
  "translation_fr": "Bonjour Ana ! Comment vas-tu aujourd’hui ?",
  "emotion": "happy",
  "gesture": "wave",
  "exercise_ht": null
}
```

Les valeurs de `emotion` et `gesture` sont limitées à des choix prédéfinis pour que Flutter puisse les relier à ses animations. Le modèle conversationnel ne sera pas autorisé à inventer des commandes d’animation.

## Génération de la salutation

La route `POST /api/v1/assistant/welcome` génère le texte en créole avec
`gemini-3.8-flash`. Flutter affiche le champ `text_ht` puis envoie exactement
cette chaîne au modèle vocal `gemini-3.8-flash-lite-tts`. Le backend renvoie
un fichier WAV; aucune clé API n'est exposée dans Flutter.

Avant le premier appel API :

1. Crée une clé Gemini API dans https://aistudio.google.com/apikey.
2. Copie .env.example vers .env et remplace GEMINI_API_KEY par la clé.
3. Garde la clé dans le backend uniquement; ne la colle pas dans Flutter ni dans Git.
   L'offre gratuite a des limites et Google peut utiliser le contenu pour améliorer
   ses produits : n'envoie pas de données personnelles ou privées.

Les tests du contrat et du prompt ne nécessitent pas de clé Google.

Pour tester l’appel depuis Flutter Web, démarre d’abord l’API configurée sur
`http://127.0.0.1:8000`, puis lance Flutter depuis la racine du dépôt :

```powershell
flutter run -d chrome
```

Pour un émulateur Android, utilise l’adresse de l’hôte Android :

```powershell
flutter run --dart-define=KREYOLA_API_BASE_URL=http://10.0.2.2:8000
```

La configuration CORS du backend autorise les origines locales de développement.

## Lecons partagees avec Flutter

Le module `data.lessons` lit maintenant le fichier `../assets/data/lessons.json`, qui contient le catalogue hors ligne Flutter. L'API expose les memes identifiants et les memes 10 lecons. Le rapport d'integration et ses limites figurent dans `../dataset/reports/lesson_catalog_integration_001.md`.
