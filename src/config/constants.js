// src/config/constants.js - COMPLETE WITH BUSINESS SUPPORT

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

  // ============================================
  // NEW: BUSINESS ENDPOINTS
  // ============================================
  BUSINESS_LIST: '/trader/businesses/',
  BUSINESS_DETAIL: '/trader/businesses/',
  BUSINESS_PAYMENT_SUMMARY: '/trader/businesses/payment-summary/',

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
  // NEW: Business storage keys
  SELECTED_BUSINESS_IDS: 'dms_selected_business_ids',
  BUSINESSES_CACHE: 'dms_businesses_cache',
};

// OTP Configuration
export const OTP_EXPIRY_SECONDS = 60;
export const OTP_LENGTH = 6;
export const PIN_LENGTH = 4;

// ============================================
// NEW: BUSINESS TYPES - SMALL TRADERS ONLY
// ============================================
export const BUSINESS_TYPES = [
  { value: 'vegetable_vendor', label: 'Vegetable Seller (Nyanya, Vitunguu, Pilipili)' },
  { value: 'fruit_vendor', label: 'Fruit Seller (Matunda)' },
  { value: 'food_vendor', label: 'Small Food Seller (Maandazi, Vitumbua, Chips)' },
  { value: 'snack_vendor', label: 'Snacks Seller (Karanga, Biskuti, Pipi)' },
  { value: 'egg_vendor', label: 'Egg Seller (Mayai)' },
  { value: 'fish_vendor', label: 'Small Fish Seller' },
  { value: 'machiga', label: 'Machiga / Mobile Street Seller' },
  { value: 'second_hand_clothes', label: 'Second-Hand Clothes Seller (Mitumba)' },
  { value: 'shoes_vendor', label: 'Shoes / Sandals Seller' },
  { value: 'drinks_vendor', label: 'Drinks / Juice / Water Seller' },
  { value: 'charcoal_vendor', label: 'Charcoal / Firewood Seller' },
  { value: 'other', label: 'Other Small Business' },
];

// ============================================
// UPDATED: Physical Setup Types
// ============================================
export const PHYSICAL_SETUP_TYPES = [
  { value: 'makeshift', label: 'Makeshift / Street Side' },
  { value: 'market_stall', label: 'Market Stall (Shared)' },
  { value: 'permanent', label: 'Permanent Small Shop' },
  { value: 'home_based', label: 'Home Based Business' },
  { value: 'mobile', label: 'Mobile / Moving Vendor' },
  { value: 'tent', label: 'Tent / Canopy (Open Air)' },
];

// ============================================
// NEW: CATEGORIES WITH LEVY AMOUNTS
// ============================================
export const CATEGORIES = [
  { value: 'A', label: 'Category A', dailyLevy: 500, monthlyLevy: 15000 },
  { value: 'B', label: 'Category B', dailyLevy: 1000, monthlyLevy: 30000 },
  { value: 'C', label: 'Category C', dailyLevy: 2000, monthlyLevy: 60000 },
];

export const CATEGORY_LABELS = {
  A: 'Category A (500 TZS/day) - Very Small Traders',
  B: 'Category B (1000 TZS/day) - Small Traders',
  C: 'Category C (2000 TZS/day) - Medium Small Traders',
};

export const CATEGORY_DAILY_LEVY = {
  A: 500,
  B: 1000,
  C: 2000,
};

export const CATEGORY_MONTHLY_LEVY = {
  A: 15000,
  B: 30000,
  C: 60000,
};

// ============================================
// NEW: BUSINESS STATUS
// ============================================
export const BUSINESS_STATUS = {
  ACTIVE: 'active',
  SUSPENDED: 'suspended',
  INACTIVE: 'inactive',
};

export const BUSINESS_STATUS_LABELS = {
  active: 'Active - Operating',
  suspended: 'Suspended - Temporarily Closed',
  inactive: 'Inactive - Permanently Closed',
};

export const BUSINESS_STATUS_COLORS = {
  active: '#10B981',
  suspended: '#F59E0B',
  inactive: '#EF4444',
};

// ============================================
// NEW: PAYMENT SCOPE
// ============================================
export const PAYMENT_SCOPES = {
  SINGLE: 'single',
  MULTIPLE: 'multiple',
  ALL: 'all',
};

export const PAYMENT_SCOPE_LABELS = {
  single: 'Single Business',
  multiple: 'Multiple Businesses',
  all: 'All Businesses',
};

// ============================================
// NEW: BUSINESS PAYMENT STATUS
// ============================================
export const BUSINESS_PAYMENT_STATUS = {
  PAID: 'paid',
  EXCUSED: 'excused',
  PENDING: 'pending',
};

export const BUSINESS_PAYMENT_STATUS_LABELS = {
  paid: 'Paid ✅',
  excused: 'Excused',
  pending: 'Not Paid ❌',
};

export const BUSINESS_PAYMENT_STATUS_COLORS = {
  paid: '#10B981',
  excused: '#F59E0B',
  pending: '#EF4444',
};

// ============================================
// Appeal Types (UPDATED with business support)
// ============================================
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

// ============================================
// Excuse Types
// ============================================
export const EXCUSE_TYPES = [
  { value: 'sickness', label: 'Sickness' },
  { value: 'family_emergency', label: 'Family Emergency' },
  { value: 'travel', label: 'Travel' },
  { value: 'holiday', label: 'Public Holiday' },
  { value: 'bereavement', label: 'Bereavement' },
  { value: 'other', label: 'Other' },
];

// ============================================
// Appeal Status
// ============================================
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

// ============================================
// Escalation Levels
// ============================================
export const ESCALATION_LEVELS = {
  0: { label: 'Staff Level', color: '#6B7280' },
  1: { label: 'Supervisor Level', color: '#F59E0B' },
  2: { label: 'Admin Level', color: '#EF4444' },
};

// ============================================
// File Upload
// ============================================
export const FILE_UPLOAD = {
  MAX_SIZE: 5 * 1024 * 1024, // 5MB
  ALLOWED_TYPES: ['image/jpeg', 'image/png', 'image/gif', 'application/pdf', 'image/jpg'],
  ALLOWED_EXTENSIONS: ['.jpg', '.jpeg', '.png', '.gif', '.pdf'],
};

// ============================================
// Payment Methods
// ============================================
export const PAYMENT_METHODS = [
  { id: 'levypesa', name: 'Levypesa' },
  { id: 'airtel', name: 'Airtel Money' },
  { id: 'mpesa', name: 'M-Pesa' },
];

// ============================================
// Notification Types
// ============================================
export const NOTIFICATION_TYPES = {
  INFO: 'info',
  SUCCESS: 'success',
  WARNING: 'warning',
  ERROR: 'error',
};

// ============================================
// Notification Channels
// ============================================
export const NOTIFICATION_CHANNELS = {
  SMS: 'sms',
  EMAIL: 'email',
  IN_APP: 'in_app',
  PUSH: 'push',
};

// ============================================
// AI Configuration
// ============================================
export const AI_CONFIG = {
  MAX_MESSAGE_LENGTH: 500,
};

// ============================================
// NEW: Helper Functions
// ============================================

// Get category label by value
export const getCategoryLabel = (value) => {
  return CATEGORY_LABELS[value] || value;
};

// Get category daily levy by value
export const getCategoryDailyLevy = (value) => {
  return CATEGORY_DAILY_LEVY[value] || 0;
};

// Get category monthly levy by value
export const getCategoryMonthlyLevy = (value) => {
  return CATEGORY_MONTHLY_LEVY[value] || 0;
};

// Get business type label by value
export const getBusinessTypeLabel = (value) => {
  const found = BUSINESS_TYPES.find(t => t.value === value);
  return found ? found.label : value;
};

// Get physical setup label by value
export const getPhysicalSetupLabel = (value) => {
  const found = PHYSICAL_SETUP_TYPES.find(t => t.value === value);
  return found ? found.label : value;
};

// Get business status label by value
export const getBusinessStatusLabel = (value) => {
  return BUSINESS_STATUS_LABELS[value] || value;
};

// Get business status color by value
export const getBusinessStatusColor = (value) => {
  return BUSINESS_STATUS_COLORS[value] || '#6B7280';
};

// Format currency
export const formatCurrency = (amount) => {
  return `${amount.toLocaleString()} TZS`;
};

// Format daily levy
export const formatDailyLevy = (amount) => {
  return `${amount.toLocaleString()} TZS/day`;
};

// Format monthly levy
export const formatMonthlyLevy = (amount) => {
  return `${amount.toLocaleString()} TZS/month`;
};