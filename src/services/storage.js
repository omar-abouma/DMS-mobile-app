import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '../config/constants';

class StorageService {
  // Helper to validate keys
  _validateKey(key) {
    if (!key || typeof key !== 'string' || key.trim() === '') {
      console.warn('⚠️ Storage: Invalid key:', key);
      return false;
    }
    return true;
  }

  // Helper to validate keys array
  _validateKeys(keys) {
    if (!keys || !Array.isArray(keys) || keys.length === 0) {
      console.warn('⚠️ Storage: Invalid keys array:', keys);
      return false;
    }
    const validKeys = keys.filter(k => k && typeof k === 'string' && k.trim() !== '');
    if (validKeys.length === 0) {
      console.warn('⚠️ Storage: No valid keys in array:', keys);
      return false;
    }
    return validKeys;
  }

  async set(key, value) {
    // ✅ Validate key
    if (!this._validateKey(key)) {
      return false;
    }

    // ✅ Validate value
    if (value === null || value === undefined) {
      console.warn('⚠️ Storage: Attempted to set null/undefined value for key:', key);
      return false;
    }

    try {
      const jsonValue = JSON.stringify(value);
      await AsyncStorage.setItem(key, jsonValue);
      return true;
    } catch (error) {
      console.error('Storage save error:', error);
      return false;
    }
  }

  async get(key) {
    // ✅ Validate key
    if (!this._validateKey(key)) {
      return null;
    }

    try {
      const jsonValue = await AsyncStorage.getItem(key);
      return jsonValue != null ? JSON.parse(jsonValue) : null;
    } catch (error) {
      console.error('Storage get error for key:', key, error);
      return null;
    }
  }

  async remove(key) {
    // ✅ Validate key
    if (!this._validateKey(key)) {
      return false;
    }

    try {
      await AsyncStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error('Storage remove error:', error);
      return false;
    }
  }

  async clear() {
    try {
      await AsyncStorage.clear();
      return true;
    } catch (error) {
      console.error('Storage clear error:', error);
      return false;
    }
  }

  async multiGet(keys) {
    // ✅ Validate keys
    const validKeys = this._validateKeys(keys);
    if (!validKeys) {
      return [];
    }

    try {
      return await AsyncStorage.multiGet(validKeys);
    } catch (error) {
      console.error('Storage multiGet error:', error);
      return [];
    }
  }

  async multiSet(keyValuePairs) {
    // ✅ Validate key-value pairs
    if (!keyValuePairs || !Array.isArray(keyValuePairs) || keyValuePairs.length === 0) {
      console.warn('⚠️ Storage: Invalid keyValuePairs:', keyValuePairs);
      return false;
    }

    // Filter out invalid pairs
    const validPairs = keyValuePairs.filter(([key, value]) => {
      if (!key || typeof key !== 'string' || key.trim() === '') {
        console.warn('⚠️ Storage: Invalid key in multiSet:', key);
        return false;
      }
      if (value === null || value === undefined) {
        console.warn('⚠️ Storage: Null/undefined value for key:', key);
        return false;
      }
      return true;
    });

    if (validPairs.length === 0) {
      console.warn('⚠️ Storage: No valid pairs to set');
      return false;
    }

    try {
      await AsyncStorage.multiSet(validPairs);
      return true;
    } catch (error) {
      console.error('Storage multiSet error:', error);
      return false;
    }
  }

  async multiRemove(keys) {
    // ✅ Validate keys
    const validKeys = this._validateKeys(keys);
    if (!validKeys) {
      return false;
    }

    try {
      await AsyncStorage.multiRemove(validKeys);
      return true;
    } catch (error) {
      console.error('Storage multiRemove error:', error);
      return false;
    }
  }

  async saveAuthData(accessToken, refreshToken, userData) {
    // ✅ Validate tokens
    if (!accessToken) {
      console.warn('⚠️ Storage: Attempted to save auth data with null accessToken');
      return false;
    }

    try {
      // Build valid pairs only
      const pairs = [];
      
      if (accessToken) {
        pairs.push([STORAGE_KEYS.ACCESS_TOKEN, JSON.stringify(accessToken)]);
      }
      
      if (refreshToken) {
        pairs.push([STORAGE_KEYS.REFRESH_TOKEN, JSON.stringify(refreshToken)]);
      }
      
      if (userData) {
        pairs.push([STORAGE_KEYS.USER_DATA, JSON.stringify(userData)]);
      }

      if (pairs.length === 0) {
        console.warn('⚠️ Storage: No valid data to save');
        return false;
      }

      return await this.multiSet(pairs);
    } catch (error) {
      console.error('Save auth data error:', error);
      return false;
    }
  }

  async getAuthData() {
    try {
      // ✅ Validate keys exist
      const keys = [
        STORAGE_KEYS.ACCESS_TOKEN,
        STORAGE_KEYS.REFRESH_TOKEN,
        STORAGE_KEYS.USER_DATA,
      ].filter(key => key && typeof key === 'string');

      if (keys.length === 0) {
        console.warn('⚠️ Storage: No valid auth keys found');
        return { accessToken: null, refreshToken: null, userData: null };
      }

      const result = await this.multiGet(keys);
      
      // Parse results safely
      let accessToken = null;
      let refreshToken = null;
      let userData = null;

      result.forEach(([key, value]) => {
        if (key === STORAGE_KEYS.ACCESS_TOKEN && value) {
          try { accessToken = JSON.parse(value); } catch (e) { console.error('Parse accessToken error:', e); }
        } else if (key === STORAGE_KEYS.REFRESH_TOKEN && value) {
          try { refreshToken = JSON.parse(value); } catch (e) { console.error('Parse refreshToken error:', e); }
        } else if (key === STORAGE_KEYS.USER_DATA && value) {
          try { userData = JSON.parse(value); } catch (e) { console.error('Parse userData error:', e); }
        }
      });

      return { accessToken, refreshToken, userData };
    } catch (error) {
      console.error('Get auth data error:', error);
      return { accessToken: null, refreshToken: null, userData: null };
    }
  }

  async clearAuthData() {
    try {
      // ✅ Validate keys exist
      const keys = [
        STORAGE_KEYS.ACCESS_TOKEN,
        STORAGE_KEYS.REFRESH_TOKEN,
        STORAGE_KEYS.USER_DATA,
      ].filter(key => key && typeof key === 'string');

      if (keys.length === 0) {
        console.warn('⚠️ Storage: No valid auth keys to clear');
        return true;
      }

      return await this.multiRemove(keys);
    } catch (error) {
      console.error('Clear auth data error:', error);
      return false;
    }
  }

  async isLoggedIn() {
    const token = await this.get(STORAGE_KEYS.ACCESS_TOKEN);
    return !!token;
  }

  // Debug method to check all storage keys
  async debugPrintAllKeys() {
    try {
      const allKeys = await AsyncStorage.getAllKeys();
      console.log('📦 All storage keys:', allKeys);
      
      for (const key of allKeys) {
        const value = await AsyncStorage.getItem(key);
        console.log(`  ${key}:`, value ? value.substring(0, 100) : 'null');
      }
    } catch (error) {
      console.error('Debug error:', error);
    }
  }

  // Emergency clear for debugging
  async emergencyClear() {
    try {
      await AsyncStorage.clear();
      console.log('✅ Storage cleared');
      return true;
    } catch (error) {
      console.error('Emergency clear error:', error);
      return false;
    }
  }
}

export const storage = new StorageService();