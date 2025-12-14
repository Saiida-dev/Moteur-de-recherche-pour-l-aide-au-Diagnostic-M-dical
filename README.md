# Moteur de recherche pour l'aide au Diagnostic Médical (SRI) 🏥

Un moteur de recherche médical intelligent capable d'identifier des maladies à partir de symptômes décrits en langage naturel (anglais). Ce projet utilise **BioBERT** pour la compréhension sémantique et une stratégie de filtrage hybride pour garantir des résultats précis ("ni plus ni moins").

## 🚀 Fonctionnalités Clés

*   **Recherche Sémantique** : Comprend le sens des phrases (ex: "im felling sad" $\rightarrow$ Depression).
*   **Filtrage Dynamique** : Affiche uniquement les résultats pertinents en comparant les scores au meilleur candidat.
*   **Indexation Hybride** : Combine la similarité cosinus (BioBERT) et le recouvrement de mots-clés pour une précision maximale.
*   **Interface Moderne** : Frontend React épuré et réactif.

## 🛠️ Prérequis

*   **Python 3.8+**
*   **Node.js** & **npm**

## 📦 Installation

### 1. Backend (API Python)

Installez les dépendances Python nécessaires :

```bash
cd backend
pip install -r requirements.txt
```

*Note : Le modèle BioBERT (~300Mo) sera téléchargé automatiquement lors du premier lancement.*

### 2. Frontend (Interface React)

Installez les dépendances Node.js :

```bash
cd frontend
npm install
```

## ▶️ Démarrage

### Lancer le Backend

Dans un terminal, depuis le dossier `backend` :

```bash
python -m uvicorn main:app --reload
```
*L'API sera accessible sur `http://localhost:8000`.*

### Lancer le Frontend

Dans un **nouveau** terminal, depuis le dossier `frontend` :

```bash
npm run dev
```
*Le site sera accessible sur `http://localhost:5173` (ou le port indiqué).*

## 🧪 Exemples de Tests

Voici quelques requêtes pour tester la puissance du moteur :

| Requête (à copier) | Résultat Attendu | Pourquoi ? |
| :--- | :--- | :--- |
| `im felling sad` | **Depression** | Détection sémantique pure (faute de frappe tolérée). |
| `i am always having hungry` | **Type 2 Diabetes** | "Hungry" est discriminant pour le diabète ici. |
| `red eyes` | **Conjunctivitis** | Correspondance directe de symptôme. |
| `fever` | *Plusieurs (Flu, Malaria...)* | "Fever" est trop générique pour ule seule maladie. |
| `burning when i pee` | **UTI** | Description naturelle d'un symptôme clinique. |

## 📂 Structure du Projet

*   `backend/` : Code de l'API (FastAPI) et logique de recherche (`indexer.py`).
*   `data/` : Base de connaissances (`diseases.json`).
*   `frontend/` : Code source de l'interface utilisateur (React/Vite).
*   `verify_behavior.py` : Script de test pour valider le modèle.

---
**Date de rendu :** 14 Décembre 2025
