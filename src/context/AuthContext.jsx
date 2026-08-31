// src/context/AuthContext.jsx
// COMPLETE AUTH CONTEXT WITH LOCATION TRACKING

import React, { createContext, useState, useContext, useEffect, useRef, useCallback } from 'react';
import { storage } from '../services/storage';
import { STORAGE_KEYS } from '../config/constants';
import { authService } from '../services/auth';
import locationService from '../services/locationService';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [sessionExpired, setSessionExpired] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  
  const isLoggingOutRef = useRef(false);
  const checkIntervalRef = useRef(null);

  // ============================================
  // HANDLE SESSION EXPIRED
  // ============================================
  const handleSessionExpired = useCallback(async () => {
    if (isLoggingOutRef.current) return;
    
    isLoggingOutRef.current = true;
    setIsLoggingOut(true);
    
    try {
      console.log('🔴 Session expired - logging out automatically');
      await storage.clearAuthData();
      setUser(null);
      setIsAuthenticated(false);
      setSessionExpired(true);
      
      if (checkIntervalRef.current) {
        clearInterval(checkIntervalRef.current);
        checkIntervalRef.current = null;
      }
    } catch (error) {
      console.error('Session expired error:', error);
    } finally {
      setIsLoggingOut(false);
      isLoggingOutRef.current = false;
    }
  }, []);

  // ============================================
  // LOAD USER ON MOUNT
  // ============================================
  useEffect(() => {
    loadUser();
    return () => {
      if (checkIntervalRef.current) {
        clearInterval(checkIntervalRef.current);
        checkIntervalRef.current = null;
      }
    };
  }, []);

  // ============================================
  // START PERIODIC TOKEN CHECK
  // ============================================
  useEffect(() => {
    if (isAuthenticated) {
      checkIntervalRef.current = setInterval(async () => {
        const token = await storage.get(STORAGE_KEYS.ACCESS_TOKEN);
        if (!token && isAuthenticated && !isLoggingOutRef.current) {
          console.log('🔴 Token missing - session expired');
          await handleSessionExpired();
        }
      }, 15000);
    } else {
      if (checkIntervalRef.current) {
        clearInterval(checkIntervalRef.current);
        checkIntervalRef.current = null;
      }
    }
    
    return () => {
      if (checkIntervalRef.current) {
        clearInterval(checkIntervalRef.current);
        checkIntervalRef.current = null;
      }
    };
  }, [isAuthenticated, handleSessionExpired]);

  // ============================================
  // LOAD USER FROM STORAGE
  // ============================================
  const loadUser = async () => {
    try {
      console.log('📍 [Auth] Loading user...');
      const { accessToken, userData } = await storage.getAuthData();

      if (userData && accessToken) {
        console.log('📍 [Auth] User found:', userData);
        setUser(userData);
        setIsAuthenticated(true);
        setSessionExpired(false);
      } else {
        console.log('📍 [Auth] No user found');
        setUser(null);
        setIsAuthenticated(false);
      }
    } catch (error) {
      console.error('Load user error:', error);
      setUser(null);
      setIsAuthenticated(false);
    } finally {
      setIsLoading(false);
    }
  };

  // ============================================
  // CLEAR SESSION EXPIRED FLAG
  // ============================================
  const clearSessionExpired = useCallback(() => {
    setSessionExpired(false);
  }, []);

  // ============================================
  // LOGIN
  // ============================================
  const login = async (identifier, pin) => {
    try {
      console.log('📍 [Auth] Logging in...');
      const data = await authService.login(identifier, pin);
      console.log('📍 [Auth] Login response:', data);
      return data;
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  };

  // ============================================
  // VERIFY OTP - WITH LOCATION START
  // ============================================
  const verifyOTP = async (userId, otpCode) => {
    try {
      console.log('📍 [Auth] Verifying OTP...');
      const data = await authService.verifyOTP(userId, otpCode, 'login');
      console.log('📍 [Auth] VerifyOTP response:', data);

      if (data.access_token) {
        console.log('📍 [Auth] ✅ Login successful!');
        console.log('📍 [Auth] Saving token...');
        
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
        console.log('📍 [Auth] ✅ Token saved!');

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
        setSessionExpired(false);

        // ✅ START LOCATION TRACKING AFTER LOGIN
        console.log('📍 [Auth] 🚀 Starting location tracking after login...');
        try {
          await locationService.initialize();
          console.log('📍 [Auth] ✅ Location tracking started successfully');
        } catch (error) {
          console.log('📍 [Auth] ❌ Location tracking error:', error);
        }
      }

      return data;
    } catch (error) {
      console.error('Verify OTP error:', error);
      throw error;
    }
  };

  // ============================================
  // RESEND OTP
  // ============================================
  const resendOTP = async (userId, otpType = 'login') => {
    try {
      console.log('📍 [Auth] Resending OTP...');
      const data = await authService.resendOTP(userId, otpType);
      return data;
    } catch (error) {
      console.error('Resend OTP error:', error);
      throw error;
    }
  };

  // ============================================
  // REGISTER
  // ============================================
  const register = async (formData) => {
    try {
      console.log('📤 AuthContext: Sending registration request');
      const data = await authService.register(formData);
      console.log('📥 AuthContext: Registration response:', data);
      return data;
    } catch (error) {
      console.error('❌ AuthContext Register error:', error);
      throw error;
    }
  };

  // ============================================
  // FORGOT PIN
  // ============================================
  const forgotPin = async (identifier) => {
    try {
      console.log('📍 [Auth] Forgot PIN...');
      const data = await authService.forgotPin(identifier);
      return data;
    } catch (error) {
      console.error('Forgot PIN error:', error);
      throw error;
    }
  };

  // ============================================
  // RESET PIN
  // ============================================
  const resetPin = async (userId, otpCode, newPin) => {
    try {
      console.log('📍 [Auth] Resetting PIN...');
      const data = await authService.resetPin(userId, otpCode, newPin);
      return data;
    } catch (error) {
      console.error('Reset PIN error:', error);
      throw error;
    }
  };

  // ============================================
  // LOGOUT
  // ============================================
  const logout = async () => {
    if (isLoggingOutRef.current) return;
    
    console.log('📍 [Auth] Logging out...');
    isLoggingOutRef.current = true;
    setIsLoggingOut(true);
    
    try {
      try {
        await authService.logout();
      } catch (error) {
        console.error('Logout API error:', error);
      }
      
      await storage.clearAuthData();
      setUser(null);
      setIsAuthenticated(false);
      setSessionExpired(false);
      
      if (checkIntervalRef.current) {
        clearInterval(checkIntervalRef.current);
        checkIntervalRef.current = null;
      }
      
      console.log('📍 [Auth] ✅ Logged out');
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      setIsLoggingOut(false);
      isLoggingOutRef.current = false;
    }
  };

  // ============================================
  // UPDATE USER DATA
  // ============================================
  const updateUserData = (updates) => {
    const updatedUser = { ...user, ...updates };
    setUser(updatedUser);
    storage.set(STORAGE_KEYS.USER_DATA, updatedUser);
  };

  // ============================================
  // CHECK SESSION
  // ============================================
  const checkSession = async () => {
    try {
      const token = await storage.get(STORAGE_KEYS.ACCESS_TOKEN);
      if (!token && isAuthenticated) {
        await handleSessionExpired();
        return false;
      }
      return !!token;
    } catch (error) {
      await handleSessionExpired();
      return false;
    }
  };

  // ============================================
  // HELPERS
  // ============================================
  const hasPermission = (permission) => {
    if (!user) return false;
    return user.permissions?.includes(permission) || false;
  };

  const getUserType = () => {
    return user?.user_type || null;
  };

  // ============================================
  // CONTEXT VALUE
  // ============================================
  const value = {
    user,
    isLoading,
    isAuthenticated,
    sessionExpired,
    isLoggingOut,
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
    checkSession,
    clearSessionExpired,
    handleSessionExpired,
  };

  return (
    <AuthContext.Provider value={value}>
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