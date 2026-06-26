import axios from 'axios';
import { API_BASE_URL, STORAGE_KEYS } from './constants';
import AsyncStorage from '@react-native-async-storage/async-storage';

console.log('========== API DEBUG ==========');
console.log('API_BASE_URL:', API_BASE_URL);
console.log('================================');

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// List of endpoints that don't require authentication
const publicEndpoints = [
  '/auth/register/',
  '/auth/login/',
  '/auth/login/verify-otp/',
  '/auth/resend-otp/',
  '/auth/forgot-pin/',
  '/auth/reset-pin/',
  '/auth/token/refresh/',
];

// Check if endpoint is public (no token needed)
const isPublicEndpoint = (url) => {
  return publicEndpoints.some(endpoint => url?.includes(endpoint));
};

// Request interceptor
api.interceptors.request.use(
  async (config) => {
    console.log(`📤 REQUEST: ${config.method?.toUpperCase()} ${config.baseURL}${config.url}`);
    
    // If sending FormData, remove Content-Type to let browser set it
    if (config.data instanceof FormData) {
      delete config.headers['Content-Type'];
      console.log('📤 FormData detected - Content-Type removed');
    }
    
    // Only add token for non-public endpoints
    if (!isPublicEndpoint(config.url)) {
      const token = await AsyncStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);
      if (token) {
        config.headers.Authorization = `Bearer ${JSON.parse(token)}`;
        console.log('🔐 Token added to request');
      }
    } else {
      console.log('🔓 Public endpoint - no token required');
    }
    
    return config;
  },
  (error) => {
    console.error('Request Error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    console.log(`📥 RESPONSE: ${response.status} ${response.config.url}`);
    return response;
  },
  async (error) => {
    console.log('========== ERROR DETAILS ==========');
    console.log('Error Code:', error.code);
    console.log('Error Message:', error.message);
    console.log('Request URL:', error.config?.baseURL + error.config?.url);
    console.log('Status:', error.response?.status);
    console.log('===================================');
    
    // Handle token refresh only for authenticated endpoints
    const originalRequest = error.config;
    if (error.response?.status === 401 && !originalRequest._retry && !isPublicEndpoint(originalRequest.url)) {
      originalRequest._retry = true;
      try {
        const refreshToken = await AsyncStorage.getItem(STORAGE_KEYS.REFRESH_TOKEN);
        if (refreshToken) {
          const response = await axios.post(`${API_BASE_URL}/auth/token/refresh/`, {
            refresh: JSON.parse(refreshToken),
          });
          const { access } = response.data;
          await AsyncStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, JSON.stringify(access));
          originalRequest.headers.Authorization = `Bearer ${access}`;
          return api(originalRequest);
        }
      } catch (err) {
        console.error('Token refresh failed:', err);
        await AsyncStorage.multiRemove([
          STORAGE_KEYS.ACCESS_TOKEN,
          STORAGE_KEYS.REFRESH_TOKEN,
          STORAGE_KEYS.USER_DATA,
        ]);
      }
    }
    return Promise.reject(error);
  }
);

export default api;