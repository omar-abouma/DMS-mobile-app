// src/services/trader.js

import { get, put, del } from './fetchClient';

export const traderService = {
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
  
  // Change PIN
  changePin: async (currentPin, newPin) => {
    return await put('/trader/change-pin/', {
      current_pin: currentPin,
      new_pin: newPin,
      confirm_pin: newPin,
    });
  },
  
  // Get all notifications
  getNotifications: async () => {
    return await get('/trader/notifications/');
  },
  
  // Mark notification as read
  markNotificationRead: async (notificationId) => {
    return await put(`/trader/notifications/${notificationId}/read/`);
  },
  
  // Mark all notifications as read
  markAllNotificationsRead: async () => {
    return await put('/trader/notifications/mark-all-read/');
  },
  
  // Delete all read notifications
  deleteReadNotifications: async () => {
    return await del('/trader/notifications/delete-read/');
  },
  
  // Get unread notifications count
  getUnreadNotificationCount: async () => {
    return await get('/trader/notifications/unread/');
  },
  
  // Get trader category info
  getCategoryInfo: async () => {
    return await get('/trader/category/');
  },
};