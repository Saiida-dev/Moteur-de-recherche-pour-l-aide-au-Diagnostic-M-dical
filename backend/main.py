from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from backend.indexer import DiseaseIndexer
import os

app = FastAPI(
    title="medical search engine api",
    description="api for fetching disease information based on symptoms using bert embeddings."
)

# cors configuration for react frontend
origins = [
    "http://localhost:5173",  # vite default port
    "http://localhost:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# global indexer instance
indexer = None


@app.on_event("startup")
async def startup_event():
    """
    initialize the global disease indexer when the api starts
    """
    global indexer
    # build the data path relative to the current working directory
    data_path = os.path.join(os.getcwd(), "data", "diseases.json")
    indexer = DiseaseIndexer(data_path=data_path)


@app.get("/")
def read_root():
    """
    simple health check endpoint for the api
    """
    return {"message": "medical search engine api is running. go to /docs for swagger ui."}


@app.get("/api/search")
def search_diseases(query: str):
    """
    search for diseases based on a free text symptom query
    """
    if not query:
        raise HTTPException(status_code=400, detail="query cannot be empty")

    if not indexer:
        raise HTTPException(status_code=500, detail="indexer not initialized")

    results = indexer.search(query)
    return results


@app.get("/api/diseases/{disease_id}")
def get_disease_details(disease_id: int):
    """
    get detailed information for a specific disease by its id
    """
    if not indexer:
        raise HTTPException(status_code=500, detail="indexer not initialized")

    disease = indexer.get_disease_by_id(disease_id)
    if not disease:
        raise HTTPException(status_code=404, detail="disease not found")
    return disease
