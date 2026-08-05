// src/config/constants.js - VERIFIED WORKING

// ⚠️ IMPORTANT: Change this to your computer's IP address
// Run 'ipconfig' (Windows) or 'ifconfig' (Mac/Linux) to find your IP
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
  CATEGORY: '/trader/category/',

  // Notifications
  NOTIFICATIONS: '/trader/notifications/',
  NOTIFICATIONS_UNREAD: '/trader/notifications/unread/',
  NOTIFICATIONS_MARK_READ: '/trader/notifications/mark-read/',
  NOTIFICATIONS_MARK_ALL_READ: '/trader/notifications/mark-all-read/',
  NOTIFICATIONS_DELETE_READ: '/trader/notifications/delete-read/',

  // Location Tracking
  LOCATION_UPDATE: '/trader/location/update/',

  // Payment
  PAYMENT_INITIATE: '/payment/initiate/',
  PAYMENT_CONFIRM: '/payment/confirm/',
  PAYMENT_HISTORY: '/payment/history/',
  PAYMENT_TODAY_STATUS: '/payment/today-status/',
  PAYMENT_MONTHLY_STATUS: '/payment/monthly-status/',
  PAYMENT_STATUS: '/payment/status/',
  RECEIPT: '/receipt/',
  RECEIPT_PDF: '/pdf/',

  // Appeals
  APPEAL_SUBMIT: '/appeal/submit/',
  APPEAL_LIST: '/appeal/list/',
  APPEAL_DETAIL: '/appeal/',
  APPEAL_EVIDENCE: '/evidence/',
  APPEAL_CANCEL: '/cancel/',

  // News
  NEWS_LIST: '/news/',
  NEWS_DETAIL: '/news/',
  NEWS_READ: '/read/',
  NEWS_UNREAD_COUNT: '/news/unread/count/',
  NEWS_CATEGORIES: '/news/categories/',

  // AI Assistant
  AI_CHAT: '/ai/chat/',
  AI_HELP: '/ai/help/',
  AI_STATUS: '/ai/status/',
  AI_CLEAR_MEMORY: '/ai/clear-memory/',
  AI_FEEDBACK: '/ai/feedback/',
};

// Storage Keys
export const STORAGE_KEYS = {
  ACCESS_TOKEN: 'access_token',
  REFRESH_TOKEN: 'refresh_token',
  USER_DATA: 'user_data',
  HAS_SEEN_ONBOARDING: 'has_seen_onboarding',
  LANGUAGE: 'app_language',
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
  { value: 'excuse_request', label: 'Excuse Request' },
  { value: 'wrong_levy', label: 'Wrong Levy Amount' },
  { value: 'wrong_penalty', label: 'Wrong Penalty' },
  { value: 'payment_not_recorded', label: 'Payment Not Recorded' },
  { value: 'duplicate_payment', label: 'Duplicate Payment' },
  { value: 'wrong_category', label: 'Wrong Category' },
  { value: 'harassment', label: 'Harassment Complaint' },
  { value: 'other', label: 'Other' },
];

// Excuse Types
export const EXCUSE_TYPES = [
  { value: 'sickness', label: 'Sickness' },
  { value: 'family_emergency', label: 'Family Emergency' },
  { value: 'travel', label: 'Travel' },
  { value: 'holiday', label: 'Public Holiday' },
  { value: 'bereavement', label: 'Bereavement' },
  { value: 'other', label: 'Other' },
];

// Appeal Status
export const APPEAL_STATUS = {
  PENDING: 'pending',
  UNDER_REVIEW: 'under_review',
  APPROVED: 'approved',
  REJECTED: 'rejected',
  RESOLVED: 'resolved',
  AUTO_RESOLVED: 'auto_resolved',
};

export const APPEAL_STATUS_LABELS = {
  pending: 'Pending',
  under_review: 'Under Review',
  approved: 'Approved',
  rejected: 'Rejected',
  resolved: 'Resolved',
  auto_resolved: 'Auto-Resolved',
};

export const APPEAL_STATUS_COLORS = {
  pending: '#F59E0B',
  under_review: '#F97316',
  approved: '#10B981',
  rejected: '#EF4444',
  resolved: '#6B7280',
  auto_resolved: '#3B82F6',
};

// Escalation Levels
export const ESCALATION_LEVELS = {
  0: { label: 'Staff Level', color: '#6B7280' },
  1: { label: 'Supervisor Level', color: '#F59E0B' },
  2: { label: 'Admin Level', color: '#EF4444' },
};

// File Upload
export const FILE_UPLOAD = {
  MAX_SIZE: 5 * 1024 * 1024, // 5MB
  ALLOWED_TYPES: ['image/jpeg', 'image/png', 'image/gif', 'application/pdf', 'image/jpg'],
  ALLOWED_EXTENSIONS: ['.jpg', '.jpeg', '.png', '.gif', '.pdf'],
};

// Payment Methods
export const PAYMENT_METHODS = [
  { id: 'levypesa', name: 'Levypesa' },
  { id: 'airtel', name: 'Airtel Money' },
  { id: 'mpesa', name: 'M-Pesa' },
];

// Notification Types
export const NOTIFICATION_TYPES = {
  INFO: 'info',
  SUCCESS: 'success',
  WARNING: 'warning',
  ERROR: 'error',
};

// Notification Channels
export const NOTIFICATION_CHANNELS = {
  SMS: 'sms',
  EMAIL: 'email',
  IN_APP: 'in_app',
  PUSH: 'push',
};

// AI Configuration
export const AI_CONFIG = {
  MAX_MESSAGE_LENGTH: 500,
};