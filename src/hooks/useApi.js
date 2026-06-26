// src/hooks/useApi.js

import { useState, useCallback } from 'react';
import { get, post, put, del } from '../services/fetchClient';

export const useApi = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const request = useCallback(async (apiCall) => {
    setLoading(true);
    setError(null);
    try {
      const result = await apiCall();
      return result;
    } catch (err) {
      setError(err.data?.error || err.message || 'Something went wrong');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const getRequest = useCallback((url, options) => {
    return request(() => get(url, options));
  }, [request]);

  const postRequest = useCallback((url, body, options) => {
    return request(() => post(url, body, options));
  }, [request]);

  const putRequest = useCallback((url, body, options) => {
    return request(() => put(url, body, options));
  }, [request]);

  const deleteRequest = useCallback((url, options) => {
    return request(() => del(url, options));
  }, [request]);

  return {
    loading,
    error,
    get: getRequest,
    post: postRequest,
    put: putRequest,
    delete: deleteRequest,
  };
};