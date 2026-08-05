// src/services/news.js - COMPLETE UPDATED FILE

import { get, post } from './fetchClient';

export const newsService = {
  // ============================================
  // TRADER NEWS
  // ============================================
  
  // Get all published news
  getList: async (page = 1, pageSize = 10) => {
    return await get(`/news/?page=${page}&page_size=${pageSize}`);
  },
  
  // Get single news details (marks as read)
  getDetail: async (newsId) => {
    return await get(`/news/${newsId}/`);
  },
  
  // Mark news as read
  markAsRead: async (newsId) => {
    return await post(`/news/${newsId}/read/`);
  },
  
  // Get unread news count
  getUnreadCount: async () => {
    return await get('/news/unread/count/');
  },
  
  // Get news categories
  getCategories: async () => {
    return await get('/news/categories/');
  },
};