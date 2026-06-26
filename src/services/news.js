// src/services/news.js

import { get, post } from './fetchClient';

export const newsService = {
  // Get all published news
  getList: async () => {
    return await get('/news/');
  },
  
  // Get single news details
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
};