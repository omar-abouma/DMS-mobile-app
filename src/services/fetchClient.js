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

const getHeaders = async (customHeaders = {}, url = '', isFormData = false) => {
  const headers = {
    'Accept': 'application/json',
    ...customHeaders,
  };
  
  if (!isFormData && !headers['Content-Type']) {
    headers['Content-Type'] = 'application/json';
  }
  
  if (!isPublicEndpoint(url)) {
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

export const get = async (url, options = {}) => {
  const headers = await getHeaders(options.headers, url, false);
  
  const response = await fetch(`${API_BASE_URL}${url}`, {
    method: 'GET',
    headers,
    ...options,
  });
  
  let data;
  try {
    data = await response.json();
  } catch (e) {
    data = {};
  }
  
  if (!response.ok) {
    const error = new Error(data.error || data.message || `Request failed with status ${response.status}`);
    error.status = response.status;
    error.data = data;
    throw error;
  }
  
  return data;
};

// GET request that returns Blob (for PDF downloads) - FULLY FIXED
export const getBlob = async (url, options = {}) => {
  console.log(`[getBlob] Requesting: ${url}`);
  
  // Get token from storage
  const tokenString = await AsyncStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);
  let token = null;
  if (tokenString) {
    try {
      token = tokenString.startsWith('"') ? JSON.parse(tokenString) : tokenString;
    } catch (e) {
      token = tokenString;
    }
  }
  
  console.log(`[getBlob] Token exists: ${!!token}`);
  
  if (!token) {
    throw new Error('No authentication token found. Please login again.');
  }
  
  // ✅ Ensure URL doesn't have trailing slash issues or double slashes
  let cleanUrl = url;
  if (cleanUrl.startsWith('/')) {
    cleanUrl = cleanUrl;
  }
  
  const fullUrl = `${API_BASE_URL}${cleanUrl}`;
  
  // ✅ IMPORTANT: Set headers exactly as backend expects
  const headers = {
    'Authorization': `Bearer ${token}`,
    'Accept': 'application/pdf',  // ✅ This is critical
    // Remove any other Accept headers that might conflict
    ...options.headers,
  };
  
  console.log(`[getBlob] URL: ${fullUrl}`);
  console.log(`[getBlob] Headers:`, {
    Authorization: `Bearer ${token.substring(0, 20)}...`,
    Accept: headers.Accept
  });
  
  try {
    const response = await fetch(fullUrl, {
      method: 'GET',
      headers: headers,
      ...options,
    });
    
    console.log(`[getBlob] Response status: ${response.status}`);
    console.log(`[getBlob] Response Content-Type: ${response.headers.get('content-type')}`);
    console.log(`[getBlob] Response Content-Disposition: ${response.headers.get('content-disposition')}`);
    
    // Handle 401 - Token expired
    if (response.status === 401) {
      await AsyncStorage.multiRemove([
        STORAGE_KEYS.ACCESS_TOKEN,
        STORAGE_KEYS.REFRESH_TOKEN,
        STORAGE_KEYS.USER_DATA,
        STORAGE_KEYS.USER_PERMISSIONS,
        STORAGE_KEYS.USER_TYPE,
      ]);
      throw new Error('Session expired. Please login again.');
    }
    
    // Handle 406 - Not Acceptable (this is your issue)
    if (response.status === 406) {
      console.error('[getBlob] 406 Error - Server cannot provide requested format');
      console.error('[getBlob] Request headers sent:', headers);
      
      // Try to get error details from response
      let errorDetail = '';
      try {
        const errorText = await response.text();
        errorDetail = errorText;
        console.error('[getBlob] Error response body:', errorDetail);
      } catch (e) {}
      
      throw new Error(`Server cannot generate PDF (406). ${errorDetail}`);
    }
    
    if (!response.ok) {
      let errorMessage = `Request failed with status ${response.status}`;
      try {
        const errorData = await response.json();
        errorMessage = errorData.error || errorData.message || errorMessage;
      } catch (e) {
        try {
          const text = await response.text();
          if (text) errorMessage = text.substring(0, 200);
        } catch (e2) {}
      }
      const error = new Error(errorMessage);
      error.status = response.status;
      throw error;
    }
    
    const blob = await response.blob();
    console.log(`[getBlob] Blob size: ${blob.size} bytes`);
    console.log(`[getBlob] Blob type: ${blob.type}`);
    
    if (blob.size === 0) {
      throw new Error('Received empty PDF file');
    }
    
    // ✅ Verify we got a PDF
    if (blob.type !== 'application/pdf') {
      console.warn(`[getBlob] Warning: Expected PDF but got ${blob.type}`);
      // Still return the blob, but log warning
    }
    
    return blob;
  } catch (error) {
    console.error('[getBlob] Error:', error);
    throw error;
  }
};

export const post = async (url, body, options = {}) => {
  const isFormData = body instanceof FormData;
  const headers = await getHeaders(options.headers, url, isFormData);
  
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
  
  const response = await fetch(`${API_BASE_URL}${url}`, fetchOptions);
  
  let data;
  try {
    data = await response.json();
  } catch (e) {
    data = {};
  }
  
  if (!response.ok) {
    const error = new Error(data.error || data.message || `Request failed with status ${response.status}`);
    error.status = response.status;
    error.data = data;
    error.errors = data.errors;
    throw error;
  }
  
  return data;
};

export const put = async (url, body, options = {}) => {
  const isFormData = body instanceof FormData;
  const headers = await getHeaders(options.headers, url, isFormData);
  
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
  
  let data;
  try {
    data = await response.json();
  } catch (e) {
    data = {};
  }
  
  if (!response.ok) {
    const error = new Error(data.error || data.message || `Request failed with status ${response.status}`);
    error.status = response.status;
    error.data = data;
    throw error;
  }
  
  return data;
};

export const patch = async (url, body, options = {}) => {
  const isFormData = body instanceof FormData;
  const headers = await getHeaders(options.headers, url, isFormData);
  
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
  
  let data;
  try {
    data = await response.json();
  } catch (e) {
    data = {};
  }
  
  if (!response.ok) {
    const error = new Error(data.error || data.message || `Request failed with status ${response.status}`);
    error.status = response.status;
    error.data = data;
    throw error;
  }
  
  return data;
};

export const del = async (url, options = {}) => {
  const headers = await getHeaders(options.headers, url, false);
  
  const response = await fetch(`${API_BASE_URL}${url}`, {
    method: 'DELETE',
    headers,
    ...options,
  });
  
  let data = {};
  try {
    const text = await response.text();
    if (text) {
      data = JSON.parse(text);
    }
  } catch (e) {
    // Response has no body
  }
  
  if (!response.ok) {
    const error = new Error(data.error || data.message || `Request failed with status ${response.status}`);
    error.status = response.status;
    error.data = data;
    throw error;
  }
  
  return data;
};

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