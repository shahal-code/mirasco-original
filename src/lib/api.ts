import axios from 'axios';

// For the unified Next.js architecture, the API routes are under /api
const BASE_URL = process.env.NEXT_PUBLIC_API_URL || '/api';

const api = axios.create({
  baseURL: BASE_URL,
});

// Simple in-memory cache to make Next.js SPA navigation instantaneous
const cache = new Map();

// Request interceptor for adding the bearer token
api.interceptors.request.use(
  (config) => {
    if (typeof window !== 'undefined') {
      const userInfo = localStorage.getItem('adminInfo');
      if (userInfo) {
        try {
          const { token } = JSON.parse(userInfo);
          if (token) {
            config.headers.Authorization = `Bearer ${token}`;
          }
        } catch (e) {}
      }
    }

    // Return cached data immediately if available
    if (config.method?.toLowerCase() === 'get') {
      const cachedData = cache.get(config.url);
      if (cachedData) {
        return Promise.reject({ isCacheHit: true, data: cachedData, config });
      }
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle token expiry
api.interceptors.response.use(
  (response) => {
    // Cache GET responses
    if (response.config.method?.toLowerCase() === 'get') {
      cache.set(response.config.url, response.data);
    } 
    // Invalidate cache on mutations so Admin changes reflect immediately
    else if (['post', 'put', 'delete', 'patch'].includes(response.config.method?.toLowerCase() || '')) {
      cache.clear();
    }
    return response;
  },
  (error) => {
    // Intercept our custom cache hit rejection and resolve it gracefully
    if (error.isCacheHit) {
      return Promise.resolve({
        data: error.data,
        status: 200,
        statusText: 'OK',
        headers: {},
        config: error.config,
      });
    }

    if (typeof window !== 'undefined' && error.response && error.response.status === 401) {
      localStorage.removeItem('adminInfo');
      window.dispatchEvent(new Event('auth-unauthorized'));
    }
    return Promise.reject(error);
  }
);

export default api;
