import React, { useState } from 'react';
import SearchBar from '../components/SearchBar';
import DiseaseCard from '../components/DiseaseCard';
import { searchDiseases } from '../api';
import { Activity } from 'lucide-react';

const Home = () => {
    const [results, setResults] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [hasSearched, setHasSearched] = useState(false);

    const handleSearch = async (query) => {
        if (!query.trim()) return;

        setIsLoading(true);
        setHasSearched(true);
        try {
            const data = await searchDiseases(query);
            setResults(data);
        } catch (error) {
            console.error("Search failed", error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="container fade-in">
            <header className="header">
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
                    <div style={{ background: 'var(--primary-light)', padding: '1rem', borderRadius: '50%' }}>
                        <Activity size={48} color="var(--primary-color)" />
                    </div>
                </div>
                <h1 className="title">Diagnostic Assistant</h1>
                <p className="subtitle">Describe your symptoms to get AI-powered medical suggestions.</p>
            </header>

            <SearchBar onSearch={handleSearch} isLoading={isLoading} />

            <div className="results-section">
                {isLoading ? (
                    <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-light)' }}>
                        Analyzing symptoms...
                    </div>
                ) : (
                    <>
                        {hasSearched && results.length === 0 && (
                            <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-light)' }}>
                                No results found. Try describing your symptoms differently.
                            </div>
                        )}
                        <div style={{ display: 'grid', gap: '1rem' }}>
                            {results.map((result, index) => (
                                <DiseaseCard
                                    key={result.disease.id}
                                    disease={result.disease}
                                    score={result.score}
                                />
                            ))}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default Home;
