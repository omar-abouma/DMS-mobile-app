// src/utils/helpers.js

import { Platform } from 'react-native';
import { PERMISSIONS, request } from 'react-native-permissions';

/**
 * Format number with commas and decimal places
 * @param {number} num - Number to format
 * @param {number} decimals - Number of decimal places (default 0)
 * @returns {string} Formatted number
 */
export const formatNumber = (num, decimals = 0) => {
  if (num === null || num === undefined) return '0';
  return num.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
};

/**
 * Delay function for async operations
 * @param {number} ms - Milliseconds to delay
 * @returns {Promise} Promise that resolves after delay
 */
export const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

/**
 * Generate random ID
 * @returns {string} Random ID
 */
export const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

/**
 * Deep clone object
 * @param {Object} obj - Object to clone
 * @returns {Object} Cloned object
 */
export const deepClone = (obj) => {
  return JSON.parse(JSON.stringify(obj));
};

/**
 * Check if object is empty
 * @param {Object} obj - Object to check
 * @returns {boolean} True if empty
 */
export const isEmptyObject = (obj) => {
  return obj && Object.keys(obj).length === 0 && obj.constructor === Object;
};

/**
 * Capitalize first letter of string
 * @param {string} str - String to capitalize
 * @returns {string} Capitalized string
 */
export const capitalizeFirstLetter = (str) => {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

/**
 * Get status color based on status string
 * @param {string} status - Status (paid, pending, overdue, active, suspended, etc.)
 * @returns {string} Color code
 */
export const getStatusColor = (status) => {
  const colors = {
    paid: '#4CAF50',
    completed: '#4CAF50',
    success: '#4CAF50',
    active: '#4CAF50',
    approved: '#4CAF50',
    resolved: '#4CAF50',
    pending: '#FFC107',
    warning: '#FFC107',
    suspended: '#FF9800',
    overdue: '#F44336',
    failed: '#F44336',
    error: '#F44336',
    rejected: '#F44336',
    inactive: '#9E9E9E',
    default: '#757575',
  };
  return colors[status?.toLowerCase()] || colors.default;
};

/**
 * Get status label based on status string
 * @param {string} status - Status string
 * @param {string} language - Language ('en' or 'sw')
 * @returns {string} Status label
 */
export const getStatusLabel = (status, language = 'en') => {
  const labels = {
    en: {
      paid: 'Paid',
      completed: 'Completed',
      active: 'Active',
      approved: 'Approved',
      resolved: 'Resolved',
      pending: 'Pending',
      suspended: 'Suspended',
      overdue: 'Overdue',
      failed: 'Failed',
      rejected: 'Rejected',
      inactive: 'Inactive',
    },
    sw: {
      paid: 'Imelipwa',
      completed: 'Imekamilika',
      active: 'Inafanya Kazi',
      approved: 'Imekubaliwa',
      resolved: 'Imetatuliwa',
      pending: 'Inasubiri',
      suspended: 'Imesimamishwa',
      overdue: 'Imechelewa',
      failed: 'Imeshindikana',
      rejected: 'Imekataliwa',
      inactive: 'Haifanyi Kazi',
    },
  };
  return labels[language]?.[status?.toLowerCase()] || status;
};

/**
 * Get category color
 * @param {string} category - Category (A, B, or C)
 * @returns {string} Color code
 */
export const getCategoryColor = (category) => {
  const colors = {
    A: '#4CAF50', // Green
    B: '#FFC107', // Yellow
    C: '#F44336', // Red
  };
  return colors[category?.toUpperCase()] || '#757575';
};

/**
 * Get category label
 * @param {string} category - Category (A, B, or C)
 * @returns {string} Category label
 */
export const getCategoryLabel = (category) => {
  return `Category ${category?.toUpperCase() || '?'}`;
};

/**
 * Calculate daily levy from monthly levy
 * @param {number} monthlyLevy - Monthly levy amount
 * @param {number} daysInMonth - Days in month (default 30)
 * @returns {number} Daily levy amount
 */
export const calculateDailyLevy = (monthlyLevy, daysInMonth = 30) => {
  return monthlyLevy / daysInMonth;
};

/**
 * Format levy display based on payment mode
 * @param {number} monthlyLevy - Monthly levy amount
 * @param {string} paymentMode - Payment mode ('daily' or 'monthly')
 * @param {number} daysInMonth - Days in month (default 30)
 * @returns {Object} Formatted display
 */
export const formatLevyDisplay = (monthlyLevy, paymentMode, daysInMonth = 30) => {
  if (paymentMode === 'daily') {
    const dailyAmount = calculateDailyLevy(monthlyLevy, daysInMonth);
    return {
      amount: dailyAmount,
      text: `${formatNumber(dailyAmount)} TZS every day`,
      isDaily: true,
    };
  } else {
    return {
      amount: monthlyLevy,
      text: `${formatNumber(monthlyLevy)} TZS`,
      isDaily: false,
    };
  }
};

/**
 * Debounce function to limit rate of calls
 * @param {Function} func - Function to debounce
 * @param {number} waitTime - Delay in milliseconds (changed from 'delay' to avoid shadowing)
 * @returns {Function} Debounced function
 */
export const debounce = (func, waitTime) => {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), waitTime);
  };
};

/**
 * Throttle function to limit rate of calls
 * @param {Function} func - Function to throttle
 * @param {number} limit - Limit in milliseconds
 * @returns {Function} Throttled function
 */
export const throttle = (func, limit) => {
  let inThrottle;
  return (...args) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
};

/**
 * Request camera permission
 * @returns {Promise<boolean>} True if granted
 */
export const requestCameraPermission = async () => {
  if (Platform.OS === 'ios') {
    const result = await request(PERMISSIONS.IOS.CAMERA);
    return result === 'granted';
  } else if (Platform.OS === 'android') {
    const result = await request(PERMISSIONS.ANDROID.CAMERA);
    return result === 'granted';
  }
  return false;
};

/**
 * Request storage permission (Android only)
 * @returns {Promise<boolean>} True if granted
 */
export const requestStoragePermission = async () => {
  if (Platform.OS === 'android') {
    const result = await request(PERMISSIONS.ANDROID.WRITE_EXTERNAL_STORAGE);
    return result === 'granted';
  }
  return true;
};

/**
 * Format error message from API response
 * @param {Object} error - Error object
 * @returns {string} Formatted error message
 */
export const formatApiError = (error) => {
  if (error.response?.data?.error) {
    return error.response.data.error;
  }
  if (error.response?.data?.message) {
    return error.response.data.message;
  }
  if (error.message) {
    return error.message;
  }
  return 'An unexpected error occurred';
};