import sys
import os

sys.path.append(os.getcwd())

from backend.indexer import DiseaseIndexer

def test_critical_queries():
    
    indexer = DiseaseIndexer(data_path="data/diseases.json")
    
    queries = [
        "im felling sad", 
        "i am always having hungry",
        "red eyes",
        "fever"
    ]
    
    print("-" * 50)
    for q in queries:
        print(f"Query: '{q}'")
        
        results = indexer.search(q, top_k=5, threshold=0.1) 
        for res in results:
            print(f"  - {res['disease']['name']} (Score: {res['score']:.4f}) [Cosine: {res.get('cosine_score', 0):.4f}, Overlap: {res.get('overlap', 0):.4f}]")
        print("-" * 50)

if __name__ == "__main__":
    test_critical_queries()
