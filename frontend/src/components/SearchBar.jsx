import React, { useState } from 'react';
import { Search } from 'lucide-react';

const SearchBar = ({ onSearch, isLoading }) => {
    const [query, setQuery] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        onSearch(query);
    };

    return (
        <form onSubmit={handleSubmit} className="search-container">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"
                style={{ position: 'absolute', left: '1.2rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-light)' }}
                size={24} />
            <input
                type="text"
                className="search-input"
                placeholder="Describe your symptoms (e.g., fever, cough, fatigue)..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                disabled={isLoading}
            />
            {isLoading && (
                <div style={{ position: 'absolute', right: '1.5rem', top: '50%', transform: 'translateY(-50%)' }}>
                    <div className="spinner" style={{
                        width: '20px', height: '20px',
                        border: '3px solid #f3f3f3', borderTop: '3px solid var(--primary-color)',
                        borderRadius: '50%', animation: 'spin 1s linear infinite'
                    }}></div>
                    <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
                </div>
            )}
        </form>
    );
};

export default SearchBar;
