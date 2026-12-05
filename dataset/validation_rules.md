# Règles de validation linguistique KREYOLA

Ces règles s'appliquent aux copies de travail et aux lots de revue. Elles ne donnent pas automatiquement le statut `VALIDATED` à une entrée.

## Statuts

- `RAW` : contenu collecté, non traité.
- `CLEANED` : mise en forme normalisée sans correction de sens ni validation linguistique.
- `REVIEW_REQUIRED` : contrôle humain incomplet ou décision non résolue. C'est le statut initial de toutes les entrées Kaikki importées.
- `VALIDATED` : contrôles pertinents réussis et preuve de la revue conservée (identifiant du réviseur, date, critères, notes/corrections).
- `REJECTED` : entrée inexacte, hors sujet, inadaptée au corpus ou non réutilisable; consigner le motif sans effacer la source brute.

## Contrôles par entrée

1. **Orthographe** : vérifier la graphie en créole haïtien et noter les variantes sans les fusionner automatiquement.
2. **Sens** : confirmer que le gloss anglais correspond au mot créole; ajouter une définition créole ou traduction française seulement si le réviseur peut la garantir.
3. **Catégorie grammaticale** : vérifier la catégorie et la distinguer des étiquettes de flexion, de registre ou d'usage.
4. **Exemples** : vérifier que la phrase est réellement en créole haïtien, naturelle, compréhensible et cohérente avec le sens cité. Une phrase source inconnue reste à vérifier.
5. **Prononciation** : examiner l'IPA comme une proposition à contrôler, pas comme un enregistrement ni une prononciation native garantie.
6. **Provenance et droits** : garder l'identifiant de sens, l'URL, la source et la licence. Un échec ou une incertitude sur les droits interdit l'export redistribuable jusqu'à résolution.

## Décision

- Utiliser `pass`, `fail` ou `not_checked` pour chaque contrôle pertinent.
- Garder `REVIEW_REQUIRED` si un contrôle est `not_checked`, si des réviseurs divergent ou si une correction attend une adjudication.
- N'utiliser `VALIDATED` qu'après réussite des contrôles pertinents et consignation du réviseur et de la date.
- Utiliser `REJECTED` avec un motif documenté; ne pas supprimer l'enregistrement brut.
- Les lots d'échantillonnage servent à éprouver la méthode. Ils ne sont pas un échantillon statistique et ne valident pas les autres entrées.

## Revue humaine et traçabilité

- Faire examiner les formes par un locuteur compétent en créole haïtien; faire intervenir un spécialiste pour les ambiguïtés grammaticales ou orthographiques. Les désaccords doivent rester visibles jusqu'à décision éditoriale.
- Consigner les décisions dans les colonnes de revue du CSV ou dans un fichier de résultats séparé. Ne jamais écrire les décisions de revue dans le JSON source ou écraser le brouillon généré.
- Toute correction doit garder la forme source, la proposition corrigée, le motif, le réviseur et la date.
- Le lot initial est surreprésenté en exemples afin d'évaluer leur qualité; ses proportions ne représentent pas celles du corpus entier.
