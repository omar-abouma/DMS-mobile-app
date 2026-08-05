// src/context/AuthContext.jsx - FIXED ESLINT ERROR

import React, { createContext, useState, useContext, useEffect, useRef, useCallback } from 'react';
import { storage } from '../services/storage';
import { STORAGE_KEYS } from '../config/constants';
import { authService } from '../services/auth';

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
  // HANDLE SESSION EXPIRED - Defined first
  // ============================================
  const handleSessionExpired = useCallback(async () => {
    // Prevent multiple simultaneous logout calls
    if (isLoggingOutRef.current) return;
    
    isLoggingOutRef.current = true;
    setIsLoggingOut(true);
    
    try {
      console.log('🔴 Session expired - logging out automatically');
      
      // Clear storage
      await storage.clearAuthData();
      
      // Reset state
      setUser(null);
      setIsAuthenticated(false);
      setSessionExpired(true);
      
      // Clear interval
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
  }, []); // Empty dependency array - no external dependencies

  // ============================================
  // LOAD USER ON MOUNT
  // ============================================
  useEffect(() => {
    loadUser();
    return () => {
      // Cleanup interval on unmount
      if (checkIntervalRef.current) {
        clearInterval(checkIntervalRef.current);
        checkIntervalRef.current = null;
      }
    };
  }, []);

  // ============================================
  // START PERIODIC TOKEN CHECK WHEN AUTHENTICATED
  // ============================================
  useEffect(() => {
    if (isAuthenticated) {
      // Check token every 15 seconds
      checkIntervalRef.current = setInterval(async () => {
        const token = await storage.get(STORAGE_KEYS.ACCESS_TOKEN);
        if (!token && isAuthenticated && !isLoggingOutRef.current) {
          // Token was cleared - session expired
          console.log('🔴 Token missing - session expired');
          await handleSessionExpired();
        }
      }, 15000); // Check every 15 seconds
    } else {
      // Clear interval when not authenticated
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
  }, [isAuthenticated, handleSessionExpired]); // ✅ Fixed: Added handleSessionExpired

  // ============================================
  // LOAD USER FROM STORAGE
  // ============================================
  const loadUser = async () => {
    try {
      const userData = await storage.get(STORAGE_KEYS.USER_DATA);
      const token = await storage.get(STORAGE_KEYS.ACCESS_TOKEN);

      if (userData && token) {
        setUser(userData);
        setIsAuthenticated(true);
        setSessionExpired(false);
      } else {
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
      const data = await authService.login(identifier, pin);
      return data;
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  };

  // ============================================
  // VERIFY OTP
  // ============================================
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
        setSessionExpired(false);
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
      const data = await authService.resetPin(userId, otpCode, newPin);
      return data;
    } catch (error) {
      console.error('Reset PIN error:', error);
      throw error;
    }
  };

  // ============================================
  // LOGOUT - Manual logout
  // ============================================
  const logout = async () => {
    if (isLoggingOutRef.current) return;
    
    isLoggingOutRef.current = true;
    setIsLoggingOut(true);
    
    try {
      // Try to call logout API
      try {
        await authService.logout();
      } catch (error) {
        console.error('Logout API error:', error);
      }
      
      // Clear storage
      await storage.clearAuthData();
      
      // Reset state
      setUser(null);
      setIsAuthenticated(false);
      setSessionExpired(false);
      
      // Clear interval
      if (checkIntervalRef.current) {
        clearInterval(checkIntervalRef.current);
        checkIntervalRef.current = null;
      }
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
  // CHECK SESSION - Validate token is still present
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
  // HELPER: Check if user has specific permission
  // ============================================
  const hasPermission = (permission) => {
    if (!user) return false;
    return user.permissions?.includes(permission) || false;
  };

  // ============================================
  // HELPER: Get user type
  // ============================================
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