import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '../config/constants';

class StorageService {
  async set(key, value) {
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
    try {
      const jsonValue = await AsyncStorage.getItem(key);
      return jsonValue != null ? JSON.parse(jsonValue) : null;
    } catch (error) {
      console.error('Storage get error:', error);
      return null;
    }
  }

  async remove(key) {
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
    try {
      return await AsyncStorage.multiGet(keys);
    } catch (error) {
      console.error('Storage multiGet error:', error);
      return [];
    }
  }

  async multiSet(keyValuePairs) {
    try {
      await AsyncStorage.multiSet(keyValuePairs);
      return true;
    } catch (error) {
      console.error('Storage multiSet error:', error);
      return false;
    }
  }

  async multiRemove(keys) {
    try {
      await AsyncStorage.multiRemove(keys);
      return true;
    } catch (error) {
      console.error('Storage multiRemove error:', error);
      return false;
    }
  }

  async saveAuthData(accessToken, refreshToken, userData) {
    try {
      await this.multiSet([
        [STORAGE_KEYS.ACCESS_TOKEN, JSON.stringify(accessToken)],
        [STORAGE_KEYS.REFRESH_TOKEN, JSON.stringify(refreshToken)],
        [STORAGE_KEYS.USER_DATA, JSON.stringify(userData)],
      ]);
      return true;
    } catch (error) {
      console.error('Save auth data error:', error);
      return false;
    }
  }

  async getAuthData() {
    try {
      const result = await this.multiGet([
        STORAGE_KEYS.ACCESS_TOKEN,
        STORAGE_KEYS.REFRESH_TOKEN,
        STORAGE_KEYS.USER_DATA,
      ]);
      return {
        accessToken: result[0][1] ? JSON.parse(result[0][1]) : null,
        refreshToken: result[1][1] ? JSON.parse(result[1][1]) : null,
        userData: result[2][1] ? JSON.parse(result[2][1]) : null,
      };
    } catch (error) {
      console.error('Get auth data error:', error);
      return { accessToken: null, refreshToken: null, userData: null };
    }
  }

  async clearAuthData() {
    try {
      await this.multiRemove([
        STORAGE_KEYS.ACCESS_TOKEN,
        STORAGE_KEYS.REFRESH_TOKEN,
        STORAGE_KEYS.USER_DATA,
      ]);
      return true;
    } catch (error) {
      console.error('Clear auth data error:', error);
      return false;
    }
  }

  async isLoggedIn() {
    const token = await this.get(STORAGE_KEYS.ACCESS_TOKEN);
    return !!token;
  }
}

export const storage = new StorageService();