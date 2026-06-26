// src/utils/validators.js

/**
 * Validate email address
 * @param {string} email - Email to validate
 * @returns {boolean} True if valid
 */
export const isValidEmail = (email) => {
  if (!email) return true; // Email is optional
  const emailRegex = /^[^\s@]+@([^\s@.,]+\.)+[^\s@.,]{2,}$/;
  return emailRegex.test(email);
};

/**
 * Validate phone number (Tanzania format)
 * @param {string} phone - Phone number to validate
 * @returns {boolean} True if valid
 */
export const isValidPhone = (phone) => {
  if (!phone) return false;
  const cleaned = phone.replace(/\D/g, '');
  // Tanzanian numbers: 10 digits, start with 07, 06, or 01
  return cleaned.length === 10 && /^(07|06|01)/.test(cleaned);
};

/**
 * Validate PIN (4 digits)
 * @param {string} pin - PIN to validate
 * @returns {boolean} True if valid
 */
export const isValidPin = (pin) => {
  if (!pin) return false;
  return /^\d{4}$/.test(pin);
};

/**
 * Validate OTP (6 digits)
 * @param {string} otp - OTP to validate
 * @returns {boolean} True if valid
 */
export const isValidOtp = (otp) => {
  if (!otp) return false;
  return /^\d{6}$/.test(otp);
};

/**
 * Validate required field
 * @param {string} value - Value to check
 * @returns {boolean} True if not empty
 */
export const isRequired = (value) => {
  if (value === undefined || value === null) return false;
  if (typeof value === 'string') return value.trim().length > 0;
  return true;
};

/**
 * Validate minimum length
 * @param {string} value - Value to check
 * @param {number} min - Minimum length
 * @returns {boolean} True if valid
 */
export const minLength = (value, min) => {
  if (!value) return false;
  return value.length >= min;
};

/**
 * Validate maximum length
 * @param {string} value - Value to check
 * @param {number} max - Maximum length
 * @returns {boolean} True if valid
 */
export const maxLength = (value, max) => {
  if (!value) return true;
  return value.length <= max;
};

/**
 * Validate number range
 * @param {number} value - Number to check
 * @param {number} min - Minimum value
 * @param {number} max - Maximum value
 * @returns {boolean} True if within range
 */
export const isInRange = (value, min, max) => {
  if (value === undefined || value === null) return false;
  const num = parseFloat(value);
  if (isNaN(num)) return false;
  return num >= min && num <= max;
};

/**
 * Validate positive number
 * @param {number} value - Number to check
 * @returns {boolean} True if positive
 */
export const isPositiveNumber = (value) => {
  if (value === undefined || value === null) return false;
  const num = parseFloat(value);
  if (isNaN(num)) return false;
  return num > 0;
};

/**
 * Validate amount (positive number, max 1 billion)
 * @param {number} amount - Amount to validate
 * @returns {boolean} True if valid
 */
export const isValidAmount = (amount) => {
  return isPositiveNumber(amount) && amount <= 1000000000;
};

/**
 * Validate business type
 * @param {string} type - Business type to validate
 * @returns {boolean} True if valid
 */
export const isValidBusinessType = (type) => {
  const validTypes = ['machiga', 'market_stall', 'food_vendor', 'other'];
  return validTypes.includes(type);
};

/**
 * Validate physical setup
 * @param {string} setup - Physical setup to validate
 * @returns {boolean} True if valid
 */
export const isValidPhysicalSetup = (setup) => {
  const validSetups = ['makeshift', 'market_stall', 'permanent'];
  return validSetups.includes(setup);
};

/**
 * Validate full name
 * @param {string} name - Name to validate
 * @returns {boolean} True if valid
 */
export const isValidFullName = (name) => {
  if (!name) return false;
  const trimmed = name.trim();
  return trimmed.length >= 3 && trimmed.length <= 100;
};

/**
 * Validate location
 * @param {string} location - Location to validate
 * @returns {boolean} True if valid
 */
export const isValidLocation = (location) => {
  if (!location) return false;
  return location.trim().length >= 2 && location.trim().length <= 200;
};

/**
 * Get validation error message
 * @param {string} field - Field name
 * @param {string} rule - Rule that failed
 * @returns {string} Error message
 */
export const getValidationMessage = (field, rule) => {
  const messages = {
    required: `${field} is required`,
    email: 'Please enter a valid email address',
    phone: 'Please enter a valid phone number (10 digits starting with 07, 06, or 01)',
    pin: 'PIN must be 4 digits',
    otp: 'Verification code must be 6 digits',
    minLength: `${field} must be at least {min} characters`,
    maxLength: `${field} must be at most {max} characters`,
    range: `${field} must be between {min} and {max}`,
    positive: `${field} must be a positive number`,
    amount: 'Amount must be a positive number less than 1 billion',
    businessType: 'Please select a valid business type',
    physicalSetup: 'Please select a valid physical setup',
    fullName: 'Full name must be between 3 and 100 characters',
    location: 'Location must be between 2 and 200 characters',
  };
  
  return messages[rule] || 'Invalid value';
};