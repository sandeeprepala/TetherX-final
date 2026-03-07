import axios from 'axios';

const api = axios.create({
    baseURL: 'https://tetherx-final.onrender.com/api', // Update in production or env
    withCredentials: true,
    headers: {
        'Content-Type': 'application/json'
    }
});

// Request Interceptor
api.interceptors.request.use(
    (config) => {
        // We expect cookie to be handled by withCredentials. 
        // If backend requires Authorization header (e.g. Bearer token from localStorage for other cases)
        const token = localStorage.getItem('token');
        if (token) {
            config.headers['Authorization'] = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response Interceptor
api.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        // Optionally handle generic 401 unauth redirect
        if (error.response && error.response.status === 401) {
            // localStorage.removeItem('token');
            // window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

export default api;
