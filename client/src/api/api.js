import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json'
    }
});

// Attach JWT token to every request if available
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// ==================== AUTH API ==================== //
export const authAPI = {
    register: (userData) => api.post('/auth/register', userData),
    login: (credentials) => api.post('/auth/login', credentials),
    getProfile: () => api.get('/auth/profile')
};

// ==================== PROPERTIES API ==================== //
export const propertiesAPI = {
    getAll: (params) => api.get('/properties', { params }),
    getOne: (id) => api.get(`/properties/${id}`),
    create: (propertyData) => api.post('/properties', propertyData),
    delete: (id) => api.delete(`/properties/${id}`)
};

// ==================== FAVORITES API ==================== //
export const favoritesAPI = {
    getAll: () => api.get('/properties/user/favorites'),
    toggle: (propertyId) => api.put(`/properties/user/favorites/${propertyId}`)
};

export default api;
