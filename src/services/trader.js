// src/services/trader.js - UPDATED WITH BUSINESS SUPPORT

import { get, put, post, del } from './fetchClient';

export const traderService = {
  // ============================================
  // DASHBOARD & PROFILE
  // ============================================
  
  // Get trader dashboard data
  getDashboard: async () => {
    return await get('/trader/dashboard/');
  },
  
  // Get trader profile
  getProfile: async () => {
    return await get('/trader/profile/');
  },
  
  // Update trader profile
  updateProfile: async (data) => {
    return await put('/trader/profile/', data);
  },
  
  // Get trader ID card
  getIdCard: async () => {
    return await get('/trader/id-card/');
  },
  
  // Generate ID card
  generateIdCard: async () => {
    return await post('/trader/id-card/generate/');
  },
  
  // Change PIN
  changePin: async (currentPin, newPin) => {
    return await put('/trader/change-pin/', {
      current_pin: currentPin,
      new_pin: newPin,
      confirm_pin: newPin,
    });
  },
  
  // Get trader category info
  getCategoryInfo: async () => {
    return await get('/trader/category/');
  },
  
  // ============================================
  // BUSINESS (READ ONLY)
  // ============================================
  
  // Get all businesses for logged-in trader
  getBusinesses: async (status = null) => {
    let url = '/trader/businesses/';
    if (status) url += `?status=${status}`;
    return await get(url);
  },
  
  // Get a specific business by ID
  getBusiness: async (businessId) => {
    return await get(`/trader/businesses/${businessId}/`);
  },
  
  // Get payment summary for selected businesses
  getBusinessPaymentSummary: async (businessIds = null, date = null) => {
    let url = '/trader/businesses/payment-summary/';
    const params = [];
    if (businessIds && businessIds.length > 0) {
      params.push(`business_ids=${businessIds.join(',')}`);
    }
    if (date) {
      params.push(`date=${date}`);
    }
    if (params.length > 0) {
      url += `?${params.join('&')}`;
    }
    return await get(url);
  },
  
  // ============================================
  // TRADER NOTIFICATIONS
  // ============================================
  
  // Get all notifications with pagination
  getNotifications: async (page = 1, pageSize = 20, channel = null, type = null) => {
    let url = `/trader/notifications/?page=${page}&page_size=${pageSize}`;
    if (channel) url += `&channel=${channel}`;
    if (type) url += `&type=${type}`;
    return await get(url);
  },
  
  // Get single notification details (marks as read automatically)
  getNotificationDetail: async (notificationId) => {
    return await get(`/trader/notifications/${notificationId}/`);
  },
  
  // Mark a single notification as read
  markNotificationRead: async (notificationId) => {
    return await put(`/trader/notifications/${notificationId}/read/`);
  },
  
  // Mark all notifications as read
  markAllNotificationsRead: async () => {
    return await put('/trader/notifications/mark-all-read/');
  },
  
  // Get unread notification count (for badge)
  getUnreadNotificationCount: async () => {
    return await get('/trader/notifications/unread/');
  },
  
  // Delete all read notifications
  deleteReadNotifications: async () => {
    return await del('/trader/notifications/delete-read/');
  },
  
  // ============================================
  // LOCATION TRACKING
  // ============================================
  
  // Update trader location (real-time)
  updateLocation: async (latitude, longitude, accuracy = 0) => {
    return await post('/trader/location/update/', {
      latitude,
      longitude,
      accuracy,
    });
  },
};