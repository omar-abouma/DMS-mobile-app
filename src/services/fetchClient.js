// src/services/fetchClient.js

import { API_BASE_URL, STORAGE_KEYS } from '../config/constants';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Public endpoints that don't require authentication
const publicEndpoints = [
  '/auth/register/',
  '/auth/login/',
  '/auth/login/verify-otp/',
  '/auth/resend-otp/',
  '/auth/forgot-pin/',
  '/auth/reset-pin/',
];

const isPublicEndpoint = (url) => {
  return publicEndpoints.some(endpoint => url.includes(endpoint));
};

// ============================================
// getHeaders - UPDATED with skipAuth
// ============================================
const getHeaders = async (customHeaders = {}, url = '', isFormData = false, skipAuth = false) => {
  const headers = {
    'Accept': 'application/json',
    ...customHeaders,
  };
  
  if (!isFormData && !headers['Content-Type']) {
    headers['Content-Type'] = 'application/json';
  }
  
  if (!isPublicEndpoint(url) && !skipAuth) {
    const tokenString = await AsyncStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);
    if (tokenString) {
      try {
        const token = tokenString.startsWith('"') ? JSON.parse(tokenString) : tokenString;
        headers.Authorization = `Bearer ${token}`;
      } catch (e) {
        headers.Authorization = `Bearer ${tokenString}`;
      }
    }
  }
  
  return headers;
};

// ============================================
// handleResponse - Helper to process responses
// ============================================
const handleResponse = async (response) => {
  let data = {};
  let responseText = '';
  
  try {
    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
      data = await response.json();
    } else {
      responseText = await response.text();
      if (responseText) {
        try {
          data = JSON.parse(responseText);
        } catch (e) {
          data = { message: responseText };
        }
      }
    }
  } catch (e) {
    // If we can't parse the response, use an empty object
    data = {};
  }
  
  if (!response.ok) {
    // Create a proper error object
    const errorMessage = data.error || data.message || `Request failed with status ${response.status}`;
    const error = new Error(errorMessage);
    error.status = response.status;
    error.data = data;
    error.errors = data.errors;
    error.response = data; // Alias for compatibility
    
    // Log for debugging
    console.error('API Error:', {
      status: response.status,
      url: response.url,
      data: data,
      message: errorMessage
    });
    
    throw error;
  }
  
  return data;
};

// ============================================
// GET - UPDATED with skipAuth and error handling
// ============================================
export const get = async (url, options = {}) => {
  try {
    const skipAuth = options.skipAuth || false;
    const headers = await getHeaders(options.headers, url, false, skipAuth);
    
    const response = await fetch(`${API_BASE_URL}${url}`, {
      method: 'GET',
      headers,
      ...options,
    });
    
    return await handleResponse(response);
  } catch (error) {
    // Handle network errors
    if (error.message === 'Failed to fetch' || 
        error.message === 'Network request failed' ||
        error.name === 'TypeError' ||
        error.message?.toLowerCase().includes('network') ||
        error.message?.toLowerCase().includes('connection')) {
      const networkError = new Error('Network Error');
      networkError.code = 'ERR_NETWORK';
      networkError.isNetworkError = true;
      throw networkError;
    }
    throw error;
  }
};

// ============================================
// GET BLOB - For PDF downloads
// ============================================
export const getBlob = async (url, options = {}) => {
  console.log(`[getBlob] Requesting: ${url}`);
  
  try {
    const tokenString = await AsyncStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);
    let token = null;
    if (tokenString) {
      try {
        token = tokenString.startsWith('"') ? JSON.parse(tokenString) : tokenString;
      } catch (e) {
        token = tokenString;
      }
    }
    
    if (!token) {
      throw new Error('No authentication token found. Please login again.');
    }
    
    const fullUrl = `${API_BASE_URL}${url}`;
    
    const headers = {
      'Authorization': `Bearer ${token}`,
      'Accept': 'application/pdf',
      ...options.headers,
    };
    
    console.log(`[getBlob] URL: ${fullUrl}`);
    
    const response = await fetch(fullUrl, {
      method: 'GET',
      headers: headers,
      ...options,
    });
    
    if (response.status === 401) {
      await AsyncStorage.multiRemove([
        STORAGE_KEYS.ACCESS_TOKEN,
        STORAGE_KEYS.REFRESH_TOKEN,
        STORAGE_KEYS.USER_DATA,
      ]);
      throw new Error('Session expired. Please login again.');
    }
    
    if (response.status === 406) {
      console.error('[getBlob] 406 Error - Server cannot provide requested format');
      let errorDetail = '';
      try {
        errorDetail = await response.text();
      } catch (e) {}
      throw new Error(`Server cannot generate PDF (406). ${errorDetail}`);
    }
    
    if (!response.ok) {
      let errorMessage = `Request failed with status ${response.status}`;
      try {
        const errorData = await response.json();
        errorMessage = errorData.error || errorData.message || errorMessage;
      } catch (e) {}
      const error = new Error(errorMessage);
      error.status = response.status;
      throw error;
    }
    
    const blob = await response.blob();
    console.log(`[getBlob] Blob size: ${blob.size} bytes`);
    
    if (blob.size === 0) {
      throw new Error('Received empty PDF file');
    }
    
    return blob;
  } catch (error) {
    // Handle network errors
    if (error.message === 'Failed to fetch' || 
        error.message === 'Network request failed' ||
        error.name === 'TypeError' ||
        error.message?.toLowerCase().includes('network') ||
        error.message?.toLowerCase().includes('connection')) {
      const networkError = new Error('Network Error');
      networkError.code = 'ERR_NETWORK';
      networkError.isNetworkError = true;
      throw networkError;
    }
    console.error('[getBlob] Error:', error);
    throw error;
  }
};

// ============================================
// POST - UPDATED with proper error handling
// ============================================
export const post = async (url, body, options = {}) => {
  try {
    const skipAuth = options.skipAuth || false;
    const isFormData = body instanceof FormData;
    const headers = await getHeaders(options.headers, url, isFormData, skipAuth);
    
    const fetchOptions = {
      method: 'POST',
      headers,
      ...options,
    };
    
    if (isFormData) {
      fetchOptions.body = body;
    } else {
      fetchOptions.body = JSON.stringify(body);
    }
    
    console.log(`[POST] ${url} - Request sent`);
    
    const response = await fetch(`${API_BASE_URL}${url}`, fetchOptions);
    
    console.log(`[POST] ${url} - Response status: ${response.status}`);
    
    return await handleResponse(response);
  } catch (error) {
    console.error(`[POST] ${url} - Error:`, error);
    
    // Handle network errors
    if (error.message === 'Failed to fetch' || 
        error.message === 'Network request failed' ||
        error.name === 'TypeError' ||
        error.message?.toLowerCase().includes('network') ||
        error.message?.toLowerCase().includes('connection') ||
        error.message?.toLowerCase().includes('timeout')) {
      const networkError = new Error('Network Error');
      networkError.code = 'ERR_NETWORK';
      networkError.isNetworkError = true;
      throw networkError;
    }
    
    // Re-throw other errors (like API errors from handleResponse)
    throw error;
  }
};

// ============================================
// PUT - UPDATED with proper error handling
// ============================================
export const put = async (url, body, options = {}) => {
  try {
    const skipAuth = options.skipAuth || false;
    const isFormData = body instanceof FormData;
    const headers = await getHeaders(options.headers, url, isFormData, skipAuth);
    
    const fetchOptions = {
      method: 'PUT',
      headers,
      ...options,
    };
    
    if (isFormData) {
      fetchOptions.body = body;
    } else {
      fetchOptions.body = JSON.stringify(body);
    }
    
    const response = await fetch(`${API_BASE_URL}${url}`, fetchOptions);
    
    return await handleResponse(response);
  } catch (error) {
    if (error.message === 'Failed to fetch' || 
        error.message === 'Network request failed' ||
        error.name === 'TypeError' ||
        error.message?.toLowerCase().includes('network') ||
        error.message?.toLowerCase().includes('connection')) {
      const networkError = new Error('Network Error');
      networkError.code = 'ERR_NETWORK';
      networkError.isNetworkError = true;
      throw networkError;
    }
    throw error;
  }
};

// ============================================
// PATCH - UPDATED with proper error handling
// ============================================
export const patch = async (url, body, options = {}) => {
  try {
    const skipAuth = options.skipAuth || false;
    const isFormData = body instanceof FormData;
    const headers = await getHeaders(options.headers, url, isFormData, skipAuth);
    
    const fetchOptions = {
      method: 'PATCH',
      headers,
      ...options,
    };
    
    if (isFormData) {
      fetchOptions.body = body;
    } else {
      fetchOptions.body = JSON.stringify(body);
    }
    
    const response = await fetch(`${API_BASE_URL}${url}`, fetchOptions);
    
    return await handleResponse(response);
  } catch (error) {
    if (error.message === 'Failed to fetch' || 
        error.message === 'Network request failed' ||
        error.name === 'TypeError' ||
        error.message?.toLowerCase().includes('network') ||
        error.message?.toLowerCase().includes('connection')) {
      const networkError = new Error('Network Error');
      networkError.code = 'ERR_NETWORK';
      networkError.isNetworkError = true;
      throw networkError;
    }
    throw error;
  }
};

// ============================================
// DELETE - UPDATED with proper error handling
// ============================================
export const del = async (url, options = {}) => {
  try {
    const skipAuth = options.skipAuth || false;
    const headers = await getHeaders(options.headers, url, false, skipAuth);
    
    const response = await fetch(`${API_BASE_URL}${url}`, {
      method: 'DELETE',
      headers,
      ...options,
    });
    
    return await handleResponse(response);
  } catch (error) {
    if (error.message === 'Failed to fetch' || 
        error.message === 'Network request failed' ||
        error.name === 'TypeError' ||
        error.message?.toLowerCase().includes('network') ||
        error.message?.toLowerCase().includes('connection')) {
      const networkError = new Error('Network Error');
      networkError.code = 'ERR_NETWORK';
      networkError.isNetworkError = true;
      throw networkError;
    }
    throw error;
  }
};

// ============================================
// HELPERS
// ============================================
export const isAuthenticated = async () => {
  const token = await AsyncStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);
  return !!token;
};

export const getUserType = async () => {
  const userDataString = await AsyncStorage.getItem(STORAGE_KEYS.USER_DATA);
  if (!userDataString) return null;
  try {
    const userData = JSON.parse(userDataString);
    return userData.user_type || null;
  } catch {
    return null;
  }
};

export const getAuthToken = async () => {
  const tokenString = await AsyncStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);
  if (!tokenString) return null;
  try {
    const token = tokenString.startsWith('"') ? JSON.parse(tokenString) : tokenString;
    return token;
  } catch (e) {
    return tokenString;
  }
};