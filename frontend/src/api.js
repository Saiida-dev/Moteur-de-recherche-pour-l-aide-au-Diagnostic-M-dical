import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:8000/api', // FastAPI URL
});

export const searchDiseases = async (query) => {
    try {
        const response = await api.get('/search', { params: { query } });
        return response.data;
    } catch (error) {
        console.error("Error searching diseases:", error);
        throw error;
    }
};

export const getDiseaseDetails = async (id) => {
    try {
        const response = await api.get(`/diseases/${id}`);
        return response.data;
    } catch (error) {
        console.error("Error fetching disease details:", error);
        throw error;
    }
};
