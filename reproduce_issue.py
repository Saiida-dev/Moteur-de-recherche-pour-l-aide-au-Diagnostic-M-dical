from backend.indexer import DiseaseIndexer
import json

class SymptomIndexer(DiseaseIndexer): 
    def index_data(self):

        corpus = [f"{d['name']} {d['symptoms']}" for d in self.diseases]
        
        print("Encoding database (Name + Symptoms only)...")
        self.embeddings = self.model.encode(corpus)

def test_queries():
    print("Initializing Symptom-Only Indexer...")
    indexer = SymptomIndexer()
    
    queries = [
        "im felling sad",
        "i am always having hungry"
    ]
    
    print("-" * 50)
    for q in queries:
        print(f"Query: '{q}'")
        results = indexer.search(q, top_k=5, threshold=0.0) 
        for res in results:
            print(f"  - {res['disease']['name']} (Score: {res['score']:.4f})")
        print("-" * 50)

if __name__ == "__main__":
    test_queries()
