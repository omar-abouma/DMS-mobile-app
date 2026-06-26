// src/config/constants.js

// API Base URL - Change this to your backend IP
export const API_BASE_URL = 'http://192.168.1.216:8001/api/v1';

// API Endpoints
export const API_ENDPOINTS = {
  // Auth
  LOGIN: '/auth/login/',
  REGISTER: '/auth/register/',
  VERIFY_OTP: '/auth/login/verify-otp/',
  RESEND_OTP: '/auth/resend-otp/',
  FORGOT_PIN: '/auth/forgot-pin/',
  RESET_PIN: '/auth/reset-pin/',
  LOGOUT: '/auth/logout/',
  
  // Trader
  DASHBOARD: '/trader/dashboard/',
  PROFILE: '/trader/profile/',
  CHANGE_PIN: '/trader/change-pin/',
  ID_CARD: '/trader/id-card/',
  NOTIFICATIONS: '/trader/notifications/',
  
  // ============================================
  // LOCATION TRACKING - ADD THIS
  // ============================================
  LOCATION_UPDATE: '/trader/location/update/',
  
  // Declaration
  DECLARATION_SUBMIT: '/declaration/submit/',
  DECLARATION_HISTORY: '/declaration/history/',
  DECLARATION_CURRENT: '/declaration/current/',
  
  // Payment
  PAYMENT_INITIATE: '/payment/initiate/',
  PAYMENT_CONFIRM: '/payment/confirm/',
  PAYMENT_HISTORY: '/payment/history/',
  RECEIPT: '/receipt/',
  
  // Appeal
  APPEAL_SUBMIT: '/appeal/submit/',
  APPEAL_LIST: '/appeal/list/',
  APPEAL_DETAIL: '/appeal/',
  APPEAL_EVIDENCE: '/evidence/',
  
  // News
  NEWS_LIST: '/news/',
  NEWS_DETAIL: '/news/',
  NEWS_READ: '/read/',
  NEWS_UNREAD_COUNT: '/news/unread/count/',
  
  // Location QR
  QR_SCAN: '/location-qr/scan/',
  QR_REGISTER: '/location-qr/register/',
  
  // AI Assistant
  AI_CHAT: '/ai/chat/',
  AI_HELP: '/ai/help/',
  AI_STATUS: '/ai/status/',
  AI_CLEAR_MEMORY: '/ai/clear-memory/',
};

// App Constants
export const APP_NAME = 'DMS';
export const APP_VERSION = '1.0.0';

// Storage Keys
export const STORAGE_KEYS = {
  ACCESS_TOKEN: 'access_token',
  REFRESH_TOKEN: 'refresh_token',
  USER_DATA: 'user_data',
  HAS_SEEN_ONBOARDING: 'has_seen_onboarding',
  LANGUAGE: 'app_language',
  
  // AI Storage
  AI_MESSAGES: 'ai_messages',
  
  // ============================================
  // LOCATION TRACKING KEYS - ADD THESE
  // ============================================
  CACHED_LOCATIONS: 'dms_cached_locations',
  LAST_LOCATION: 'dms_last_location',
  IS_TRACKING: 'dms_is_tracking',
};

// OTP Configuration
export const OTP_EXPIRY_SECONDS = 60;
export const OTP_LENGTH = 6;
export const PIN_LENGTH = 4;

// Business Types
export const BUSINESS_TYPES = [
  { value: 'machiga', label: 'Machiga (Mobile Vendor)' },
  { value: 'market_stall', label: 'Market Stall' },
  { value: 'food_vendor', label: 'Food Vendor' },
  { value: 'other', label: 'Other' },
];

// Physical Setup Types
export const PHYSICAL_SETUP_TYPES = [
  { value: 'makeshift', label: 'Makeshift/Street' },
  { value: 'market_stall', label: 'Market Stall' },
  { value: 'permanent', label: 'Permanent Shop' },
];

// Appeal Types
export const APPEAL_TYPES = [
  { value: 'wrong_levy', label: 'Wrong Levy Amount' },
  { value: 'wrong_penalty', label: 'Wrong Penalty' },
  { value: 'payment_not_recorded', label: 'Payment Not Recorded' },
  { value: 'duplicate_payment', label: 'Duplicate Payment' },
  { value: 'wrong_category', label: 'Wrong Category' },
  { value: 'harassment', label: 'Harassment Complaint' },
  { value: 'other', label: 'Other' },
];

// Payment Methods - Fixed image names to match your actual files
export const PAYMENT_METHODS = [
  { id: 'levypesa', name: 'Levypesa', logo: require('../assets/images/Levypesa.png') },
  { id: 'airtel', name: 'Airtel Money', logo: require('../assets/images/Airtelmoney.png') },
  { id: 'mpesa', name: 'M-Pesa', logo: require('../assets/images/MPesa.png') },
];

// AI Configuration
export const AI_CONFIG = {
  MAX_MESSAGE_LENGTH: 500,
  SUGGESTED_QUESTIONS: [
    { text: 'How to pay my levy?', context: 'payment' },
    { text: 'How to declare monthly sales?', context: 'declaration' },
    { text: 'How to get my ID card?', context: 'id_card' },
    { text: 'How to reset my PIN?', context: 'pin_reset' },
    { text: 'How to submit an appeal?', context: 'appeal' },
  ],
};