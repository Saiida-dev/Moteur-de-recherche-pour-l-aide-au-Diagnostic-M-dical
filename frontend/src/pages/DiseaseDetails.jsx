import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getDiseaseDetails } from '../api';
import { ArrowLeft, Thermometer, Activity, Pill } from 'lucide-react';
import { motion } from 'framer-motion';

const DiseaseDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [disease, setDisease] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDetails = async () => {
            try {
                const data = await getDiseaseDetails(id);
                setDisease(data);
            } catch (error) {
                console.error("Failed to load disease details", error);
            } finally {
                setLoading(false);
            }
        };
        fetchDetails();
    }, [id]);

    if (loading) return <div className="container" style={{ textAlign: 'center', paddingTop: '4rem' }}>Loading...</div>;
    if (!disease) return <div className="container" style={{ textAlign: 'center', paddingTop: '4rem' }}>Disease not found.</div>;

    return (
        <div className="container fade-in">
            <button
                onClick={() => navigate('/')}
                className="btn"
                style={{ background: 'transparent', color: 'var(--text-light)', padding: '0.5rem 0', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem' }}
            >
                <ArrowLeft size={20} /> Back to Search
            </button>

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{ background: 'white', borderRadius: 'var(--radius)', padding: '2rem', boxShadow: 'var(--shadow-lg)' }}
            >
                <h1 style={{ fontSize: '2.5rem', color: 'var(--primary-color)', marginBottom: '1.5rem', borderBottom: '2px solid var(--primary-light)', paddingBottom: '1rem' }}>
                    {disease.name}
                </h1>

                <div style={{ display: 'grid', gap: '2rem' }}>
                    <section>
                        <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--secondary-color)' }}>
                            <Activity /> Description
                        </h2>
                        <p style={{ fontSize: '1.1rem', color: 'var(--text-dark)' }}>
                            {disease.description}
                        </p>
                    </section>

                    <section style={{ background: 'var(--primary-light)', padding: '1.5rem', borderRadius: 'var(--radius)' }}>
                        <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--secondary-color)' }}>
                            <Thermometer /> Symptoms
                        </h2>
                        <ul style={{ listStyle: 'none', padding: 0 }}>
                            {disease.symptoms.split(',').map((symptom, i) => (
                                <li key={i} style={{ marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--accent-color)', display: 'inline-block' }}></span>
                                    {symptom.trim()}
                                </li>
                            ))}
                        </ul>
                    </section>

                    <section>
                        <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--secondary-color)' }}>
                            <Pill /> Recommended Treatment
                        </h2>
                        <p style={{ fontSize: '1.1rem', color: 'var(--text-dark)' }}>
                            {disease.treatment}
                        </p>
                    </section>
                </div>
            </motion.div>
        </div>
    );
};

export default DiseaseDetails;
