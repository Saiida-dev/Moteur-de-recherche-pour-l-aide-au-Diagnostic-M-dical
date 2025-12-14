import json
import os
import re
from typing import List, Dict, Any

import numpy as np
from sentence_transformers import SentenceTransformer
from sklearn.metrics.pairwise import cosine_similarity


class DiseaseIndexer:
    def __init__(
        self,
        data_path: str = None,
        model_name: str = "pritamdeka/BioBERT-mnli-snli-scinli-scitail-mednli-stsb",
    ):
        """
        disease indexer based on biobert embeddings trained on medical data
        """
        print(f"Loading model: {model_name}...")
        self.model = SentenceTransformer(model_name)

        # simple stopwords list to keep only informative tokens
        self.stopwords = {
            "i", "me", "my", "you", "your", "he", "she", "it", "we", "they",
            "a", "an", "the", "and", "or", "but", "so", "because",
            "have", "has", "had", "am", "is", "are", "was", "were", "be",
            "feel", "feels", "felt",
            "very", "really", "extremely", "always", "often", "sometimes",
            "since", "yesterday", "today", "lately", "recently",
            "lot", "little", "bit",
        }

        # handle path robustly: if not provided, resolve it relative to this file
        if data_path is None:
            base_dir = os.path.dirname(os.path.abspath(__file__))
            # assuming structure: root/backend/indexer.py and root/data/diseases.json
            self.data_path = os.path.join(base_dir, "..", "data", "diseases.json")
        else:
            self.data_path = data_path

        self.diseases: List[Dict[str, Any]] = []
        self.embeddings: np.ndarray | None = None

        self.load_data()
        self.index_data()
        print("Indexer initialized successfully with BioBERT.")

    def _tokenize(self, text: str) -> set:
        # basic tokenization: lowercase, remove stopwords and very short tokens
        words = re.findall(r"\w+", text.lower())
        return {
            w
            for w in words
            if w not in self.stopwords and len(w) > 3
        }

    def load_data(self) -> None:
        # load diseases from json file
        if not os.path.exists(self.data_path):
            raise FileNotFoundError(f"Data file not found at {self.data_path}")

        with open(self.data_path, "r", encoding="utf-8") as f:
            self.diseases = json.load(f)

        if not isinstance(self.diseases, list):
            raise ValueError("The diseases JSON file must contain a list of diseases.")
        print(f"Loaded {len(self.diseases)} diseases from {self.data_path}.")

    def index_data(self) -> None:
        # build the corpus by concatenating name, symptoms and description
        corpus: List[str] = []
        for d in self.diseases:
            name = d.get("name", "")
            symptoms = d.get("symptoms", "")
            # include description to give more medical context to the embedding
            description = d.get("description", "")

            if isinstance(symptoms, list):
                symptoms = ", ".join(symptoms)

            text = f"{name} {symptoms} {description}".lower()
            corpus.append(text)

        print("Encoding database with BioBERT embeddings...")
        self.embeddings = self.model.encode(corpus)
        print("Encoding completed.")

    def search(
        self,
        query: str,
        top_k: int = 3,
        threshold: float = 0.15,
        alpha: float = 0.75,
    ) -> List[Dict[str, Any]]:
        """
        search diseases using a hybrid score: cosine similarity + symptom overlap,
        then apply absolute and relative filtering
        """
        if self.embeddings is None or len(self.embeddings) == 0:
            raise ValueError("Embeddings are not initialized. Call index_data() first.")

        query_text = query.lower()
        query_embedding = self.model.encode([query_text])
        cosine_scores = cosine_similarity(query_embedding, self.embeddings)[0]

        query_tokens = self._tokenize(query_text)

        scored: List[Dict[str, Any]] = []

        for idx, base_score in enumerate(cosine_scores):
            disease = self.diseases[idx]
            symptoms = disease.get("symptoms", "")
            if isinstance(symptoms, list):
                symptoms = ", ".join(symptoms)

            symptom_tokens = self._tokenize(symptoms)

            if symptom_tokens:
                overlap = len(query_tokens & symptom_tokens) / len(symptom_tokens)
            else:
                overlap = 0.0

            final_score = alpha * float(base_score) + (1 - alpha) * overlap

            scored.append(
                {
                    "disease": disease,
                    "score": final_score,
                }
            )

        # sort by score descending
        scored.sort(key=lambda x: x["score"], reverse=True)

        results: List[Dict[str, Any]] = []
        top_score = 0.0

        for item in scored:
            score = item["score"]

            # store best score
            if top_score == 0.0:
                top_score = score

            # absolute threshold filter
            if score < threshold:
                break

            # relative threshold: keep only results close to the best one
            # drop results that are less than 80% of the top score
            if top_score > 0 and score < (top_score * 0.8):
                break

            results.append(item)

            if len(results) >= top_k:
                break

        return results

    def get_disease_by_id(self, disease_id: int) -> Dict[str, Any] | None:
        """
        return a disease by its id or none if not found
        """
        for d in self.diseases:
            if d.get("id") == disease_id:
                return d
        return None
