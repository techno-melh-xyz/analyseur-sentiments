# Analyse de sentiments — Laboratoire IA

Application pédagogique statique en français, créée indépendamment du Space Gradio de Sergio Sampayo (dont le code n'a pas pu être récupéré). Elle exploite des poids ONNX publics, téléchargés à la demande depuis Hugging Face, via Transformers.js 3.8.1. Le moteur s'exécute dans un Web Worker, sur CPU (WebAssembly, quantification q8), sans compte ni API d'inférence. Le navigateur doit avoir accès au CDN jsDelivr et à Hugging Face ainsi qu'aux hôtes de téléchargement associés. Aucun poids de modèle n'est inclus dans l'archive.

## Installation GitHub Pages

1. Créer un dépôt, par exemple `analyse-sentiments`.
2. Déposer les cinq fichiers HTML/CSS/JS et ce README à la racine de `main`.
3. Settings → Pages → Deploy from a branch → main → / (root) → Save.
4. Ouvrir la page déployée. Pour un essai local, lancer `python -m http.server 8000` et ouvrir http://localhost:8000 (ne pas ouvrir en file://).

Le modèle Tabularis est sélectionné initialement pour limiter les téléchargements. Ajouter les autres au besoin. Le téléchargement initial peut être lourd pour une classe entière. Les poids sont mis en cache selon les possibilités du navigateur. Le moteur ne nécessite pas de GPU NVIDIA. Les textes sont traités localement ; ne pas saisir de données personnelles. Le bouton Arrêter termine le worker et libère ses modèles en mémoire ; un nouveau calcul les recharge éventuellement du cache.

## Modèles et sources

- DistilBERT SST-2 : [modèle original](https://huggingface.co/distilbert/distilbert-base-uncased-finetuned-sst-2-english), [conversion ONNX Xenova](https://huggingface.co/Xenova/distilbert-base-uncased-finetuned-sst-2-english). Anglais, classification binaire. Licence du modèle original : Apache-2.0.
- NLP Town BERT multilingue : [modèle original](https://huggingface.co/nlptown/bert-base-multilingual-uncased-sentiment), [conversion ONNX Xenova](https://huggingface.co/Xenova/bert-base-multilingual-uncased-sentiment). Six langues, notes de 1 à 5 étoiles. Licence MIT.
- Tabularis AI : [modèle original](https://huggingface.co/tabularisai/multilingual-sentiment-analysis), [conversion ONNX](https://huggingface.co/onnx-community/multilingual-sentiment-analysis-ONNX). 23 langues annoncées par l'auteur, cinq classes, apprentissage sur données synthétiques. Licence CC BY-NC 4.0 : usage non commercial uniquement ; attribution aux auteurs Vadim Borisov, Samuel Gyamfi et Richard H. Schreiber (2025), DOI 10.57967/hf/5968. Ne pas utiliser ce modèle dans une application commerciale sans autorisation. La conversion ONNX peut correspondre à une révision antérieure au modèle actuel.
- [Documentation Transformers.js 3.8.1](https://huggingface.co/docs/transformers.js/v3.8.1/en/pipelines).

Le regroupement des cinq classes en trois polarités est pédagogique et ne rend pas les modèles strictement équivalents. Pour NLP Town, la catégorie médiane est une note intermédiaire, pas nécessairement un sentiment neutre. Un score de softmax ne constitue pas une garantie de fiabilité ni un taux de réussite. Les modèles ne détectent pas les sentiments réels d'une personne. Les tailles de téléchargement sont indicatives. Les versions quantifiées peuvent différer marginalement des modèles d'origine. Les scores ne sont jamais simulés si le moteur échoue.

## Validation

Contrôle de syntaxe des modules et test de l'interprétation des scores. L'inférence réelle avec téléchargement des poids doit être vérifiée dans un navigateur connecté. Les tests de logique utilisent des données fictives uniquement pour vérifier le code ; aucun résultat fictif n'est inclus dans l'application.

## Exemples pédagogiques
Dix phrases proposées par l’enseignant, avec traductions intégrées dans les onze langues de l’interface. Le champ est vide au démarrage. La comparaison multilingue porte sur la phrase choisie et insérée sans modification, et non sur une traduction automatique du texte libre. Les textes libres peuvent toujours être analysés dans leur langue d’origine. Les traductions sont des propositions manuelles, non validées par des locuteurs natifs.
