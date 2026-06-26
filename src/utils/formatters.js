// src/utils/formatters.js

/**
 * Format currency in TZS
 * @param {number} amount - Amount to format
 * @returns {string} Formatted amount (e.g., "1,500 TZS")
 */
export const formatCurrency = (amount) => {
  if (amount === undefined || amount === null || isNaN(amount)) {
    return '0 TZS';
  }
  
  if (amount >= 1000000) {
    return `${(amount / 1000000).toFixed(1)}M TZS`;
  }
  
  if (amount >= 1000) {
    return `${(amount / 1000).toFixed(0)}K TZS`;
  }
  
  return `${amount.toLocaleString()} TZS`;
};

/**
 * Format currency without TZS suffix
 * @param {number} amount - Amount to format
 * @returns {string} Formatted amount (e.g., "1,500")
 */
export const formatNumber = (amount) => {
  if (amount === undefined || amount === null || isNaN(amount)) {
    return '0';
  }
  return amount.toLocaleString();
};

/**
 * Format date to readable string
 * @param {string|Date} date - Date to format
 * @param {string} format - Format type ('full', 'date', 'time', 'datetime')
 * @returns {string} Formatted date
 */
export const formatDate = (date, format = 'full') => {
  if (!date) return 'N/A';
  
  const d = new Date(date);
  if (isNaN(d.getTime())) return 'N/A';
  
  const options = {
    full: { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' },
    date: { year: 'numeric', month: 'long', day: 'numeric' },
    time: { hour: '2-digit', minute: '2-digit' },
    datetime: { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' },
  };
  
  return d.toLocaleDateString('en-US', options[format] || options.full);
};

/**
 * Format date for API
 * @param {string|Date} date - Date to format
 * @returns {string} Formatted date (YYYY-MM-DD)
 */
export const formatDateForAPI = (date) => {
  const d = new Date(date);
  return d.toISOString().split('T')[0];
};

/**
 * Format phone number
 * @param {string} phone - Phone number to format
 * @returns {string} Formatted phone number (e.g., "0712 345 678")
 */
export const formatPhoneNumber = (phone) => {
  if (!phone) return '';
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.length === 10) {
    return `${cleaned.slice(0, 4)} ${cleaned.slice(4, 7)} ${cleaned.slice(7, 10)}`;
  }
  return phone;
};

/**
 * Mask phone number (show only last 4 digits)
 * @param {string} phone - Phone number to mask
 * @returns {string} Masked phone number (e.g., "*******5678")
 */
export const maskPhoneNumber = (phone) => {
  if (!phone) return '';
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.length >= 4) {
    return '*'.repeat(cleaned.length - 4) + cleaned.slice(-4);
  }
  return phone;
};

/**
 * Format trader ID
 * @param {string} traderId - Trader ID to format
 * @returns {string} Formatted trader ID
 */
export const formatTraderId = (traderId) => {
  if (!traderId) return '';
  return traderId.toUpperCase();
};

/**
 * Truncate text
 * @param {string} text - Text to truncate
 * @param {number} maxLength - Maximum length
 * @returns {string} Truncated text
 */
export const truncateText = (text, maxLength = 50) => {
  if (!text || text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

/**
 * Get month name from number
 * @param {number} month - Month number (1-12)
 * @returns {string} Month name
 */
export const getMonthName = (month) => {
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  return months[month - 1] || 'Unknown';
};

/**
 * Get short month name
 * @param {number} month - Month number (1-12)
 * @returns {string} Short month name
 */
export const getShortMonthName = (month) => {
  const months = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
  ];
  return months[month - 1] || 'Unknown';
};

/**
 * Format file size
 * @param {number} bytes - Size in bytes
 * @returns {string} Formatted file size
 */
export const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};