import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Activity } from 'lucide-react';
import { motion } from 'framer-motion';

const DiseaseCard = ({ disease, score }) => {
    const navigate = useNavigate();

    // Determine confidence level color
    const getConfidenceColor = (score) => {
        if (score > 0.7) return 'text-green-600';
        if (score > 0.5) return 'text-yellow-600';
        return 'text-gray-500';
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="card"
            style={{ marginBottom: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}
        >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: 'var(--text-dark)' }}>
                    {disease.name}
                </h3>
                <span style={{ fontSize: '0.875rem', fontWeight: '500' }} className={getConfidenceColor(score)}>
                    Matching: {Math.round(score * 100)}%
                </span>
            </div>

            <p style={{ color: 'var(--text-light)', fontSize: '0.95rem', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                {disease.description}
            </p>

            <div style={{ marginTop: 'auto', paddingTop: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', color: 'var(--primary-color)' }}>
                    <Activity size={16} />
                    <span>Matched Symptoms</span>
                </div>
                <button
                    onClick={() => navigate(`/disease/${disease.id}`)}
                    className="btn"
                    style={{ padding: '0.5rem 1rem', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                >
                    View Details <ArrowRight size={16} />
                </button>
            </div>
        </motion.div>
    );
};

export default DiseaseCard;
