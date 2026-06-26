// src/services/auth.js

import { post } from './fetchClient';

export const authService = {
  // Trader registration
  register: async (formData) => {
    // fetchClient automatically handles FormData - no need to set Content-Type
    return await post('/auth/register/', formData);
  },
  
  // Trader login (PIN)
  login: async (identifier, pin) => {
    return await post('/auth/login/', { identifier, pin });
  },
  
  // Verify OTP
  verifyOTP: async (userId, otpCode, otpType = 'login') => {
    return await post('/auth/login/verify-otp/', {
      user_id: userId,
      otp_code: otpCode,
      otp_type: otpType,
    });
  },
  
  // Resend OTP
  resendOTP: async (userId, otpType = 'login') => {
    return await post('/auth/resend-otp/', {
      user_id: userId,
      otp_type: otpType,
    });
  },
  
  // Forgot PIN - Request OTP
  forgotPin: async (identifier) => {
    return await post('/auth/forgot-pin/', { identifier });
  },
  
  // Reset PIN with OTP
  resetPin: async (userId, otpCode, newPin) => {
    return await post('/auth/reset-pin/', {
      user_id: userId,
      otp_code: otpCode,
      new_pin: newPin,
      confirm_pin: newPin,
    });
  },
  
  // Logout
  logout: async () => {
    return await post('/auth/logout/');
  },
};