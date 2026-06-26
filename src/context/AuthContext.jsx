import React, { createContext, useState, useContext, useEffect } from 'react';
import { storage } from '../services/storage';
import { STORAGE_KEYS } from '../config/constants';
import { authService } from '../services/auth';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const userData = await storage.get(STORAGE_KEYS.USER_DATA);
      const token = await storage.get(STORAGE_KEYS.ACCESS_TOKEN);

      if (userData && token) {
        setUser(userData);
        setIsAuthenticated(true);
      }
    } catch (error) {
      console.error('Load user error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (identifier, pin) => {
    try {
      const data = await authService.login(identifier, pin);
      return data;
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  };

  const verifyOTP = async (userId, otpCode) => {
    try {
      const data = await authService.verifyOTP(userId, otpCode, 'login');

      if (data.access_token) {
        // Store token as string (not JSON stringified)
        await storage.saveAuthData(
          data.access_token,
          data.refresh_token,
          {
            user_id: data.user_id,
            trader_id: data.trader_id,
            full_name: data.full_name,
            category: data.category,
            user_type: data.user_type,
            phone_number: data.phone_number,
            email: data.email,
          }
        );

        setUser({
          user_id: data.user_id,
          trader_id: data.trader_id,
          full_name: data.full_name,
          category: data.category,
          user_type: data.user_type,
          phone_number: data.phone_number,
          email: data.email,
        });
        setIsAuthenticated(true);
      }

      return data;
    } catch (error) {
      console.error('Verify OTP error:', error);
      throw error;
    }
  };

  const resendOTP = async (userId, otpType = 'login') => {
    try {
      const data = await authService.resendOTP(userId, otpType);
      return data;
    } catch (error) {
      console.error('Resend OTP error:', error);
      throw error;
    }
  };

  const register = async (formData) => {
    try {
      console.log('📤 AuthContext: Sending registration request');
      const data = await authService.register(formData);
      console.log('📥 AuthContext: Registration response:', data);
      return data;
    } catch (error) {
      console.error('❌ AuthContext Register error:', error);
      // Preserve error details
      throw error;
    }
  };

  const forgotPin = async (identifier) => {
    try {
      const data = await authService.forgotPin(identifier);
      return data;
    } catch (error) {
      console.error('Forgot PIN error:', error);
      throw error;
    }
  };

  const resetPin = async (userId, otpCode, newPin) => {
    try {
      const data = await authService.resetPin(userId, otpCode, newPin);
      return data;
    } catch (error) {
      console.error('Reset PIN error:', error);
      throw error;
    }
  };

  const logout = async () => {
    try {
      await authService.logout();
    } catch (error) {
      console.error('Logout API error:', error);
    } finally {
      await storage.clearAuthData();
      setUser(null);
      setIsAuthenticated(false);
    }
  };

  const updateUserData = (updates) => {
    const updatedUser = { ...user, ...updates };
    setUser(updatedUser);
    storage.set(STORAGE_KEYS.USER_DATA, updatedUser);
  };

  // Helper to check if user has specific permission
  const hasPermission = (permission) => {
    if (!user) return false;
    return user.permissions?.includes(permission) || false;
  };

  // Helper to get user type
  const getUserType = () => {
    return user?.user_type || null;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated,
        login,
        verifyOTP,
        resendOTP,
        register,
        forgotPin,
        resetPin,
        logout,
        updateUserData,
        hasPermission,
        getUserType,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};