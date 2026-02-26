const API_BASE_URL = 'http://localhost:5000/api';

// Auth API
const authAPI = {
    register: async (userData) => {
        const response = await fetch(`${API_BASE_URL}/users/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(userData)
        });
        return response.json();
    },

    login: async (credentials) => {
        const response = await fetch(`${API_BASE_URL}/users/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(credentials)
        });
        return response.json();
    },

    getProfile: async (token) => {
        const response = await fetch(`${API_BASE_URL}/users/profile`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        return response.json();
    },

    updateProfile: async (token, userData) => {
        const response = await fetch(`${API_BASE_URL}/users/profile`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(userData)
        });
        return response.json();
    },

    changePassword: async (token, passwordData) => {
        const response = await fetch(`${API_BASE_URL}/users/change-password`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(passwordData)
        });
        return response.json();
    }
};

// Stations API
const stationsAPI = {
    getAllStations: async () => {
        const response = await fetch(`${API_BASE_URL}/stations`);
        return response.json();
    },

    getNearbyStations: async (lat, lng, maxDistance = 10000) => {
        const response = await fetch(
            `${API_BASE_URL}/stations/nearby?lat=${lat}&lng=${lng}&maxDistance=${maxDistance}`
        );
        return response.json();
    },

    getStationById: async (id) => {
        const response = await fetch(`${API_BASE_URL}/stations/${id}`);
        return response.json();
    },

    addReview: async (token, stationId, reviewData) => {
        const response = await fetch(`${API_BASE_URL}/stations/${stationId}/reviews`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(reviewData)
        });
        return response.json();
    },

    updateAvailability: async (token, stationId, availability) => {
        const response = await fetch(`${API_BASE_URL}/stations/${stationId}/availability`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ availability })
        });
        return response.json();
    }
};

// Favorites API
const favoritesAPI = {
    getFavorites: async (token) => {
        const response = await fetch(`${API_BASE_URL}/users/favorites`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        return response.json();
    },

    addFavorite: async (token, stationId) => {
        const response = await fetch(`${API_BASE_URL}/users/favorites/${stationId}`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        return response.json();
    },

    removeFavorite: async (token, stationId) => {
        const response = await fetch(`${API_BASE_URL}/users/favorites/${stationId}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        return response.json();
    }
};

// Local Storage Helper
const storage = {
    setToken: (token) => {
        localStorage.setItem('token', token);
    },
    getToken: () => {
        return localStorage.getItem('token');
    },
    removeToken: () => {
        localStorage.removeItem('token');
    }
};

export { authAPI, stationsAPI, favoritesAPI, storage }; 