import React, { createContext, useState, useContext, useCallback } from 'react';
import { useAuth } from './AuthContext';
import { traderService } from '../services/trader';
import { paymentService } from '../services/payment';
import { appealService } from '../services/appeal';
import { newsService } from '../services/news';

const TraderContext = createContext();

export const TraderProvider = ({ children }) => {
  const { isAuthenticated } = useAuth();
  
  // State variables
  const [dashboardData, setDashboardData] = useState(null);
  const [payments, setPayments] = useState([]);
  const [appeals, setAppeals] = useState([]);
  const [news, setNews] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [profile, setProfile] = useState(null);
  const [idCard, setIdCard] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  
  // Payment status
  const [hasPaidToday, setHasPaidToday] = useState(false);
  const [lastPaymentAmount, setLastPaymentAmount] = useState(null);
  const [lastPaymentTime, setLastPaymentTime] = useState(null);

  // ========== DASHBOARD ==========
  const fetchDashboard = useCallback(async () => {
    if (!isAuthenticated) return;

    setIsLoading(true);
    try {
      const data = await traderService.getDashboard();
      if (data.success) {
        setDashboardData(data.data);
      }
    } catch (error) {
      console.error('Fetch dashboard error:', error);
    } finally {
      setIsLoading(false);
    }
  }, [isAuthenticated]);

  // ========== PAYMENT STATUS ==========
  const checkTodayPayment = useCallback(async () => {
    if (!isAuthenticated) return;
    
    try {
      const data = await paymentService.checkTodayPaymentStatus();
      if (data.success) {
        setHasPaidToday(data.has_paid || false);
        if (data.last_payment) {
          setLastPaymentAmount(data.last_payment.amount);
          setLastPaymentTime(data.last_payment.date);
        }
      }
    } catch (error) {
      console.error('Check today payment error:', error);
    }
  }, [isAuthenticated]);

  // ========== DECLARATION ==========
  const submitDeclaration = useCallback(async (month, year, declaredSales, daysInMonth = 30) => {
    setIsLoading(true);
    try {
      const data = await paymentService.submitDeclaration(month, year, declaredSales, daysInMonth);
      return data;
    } catch (error) {
      console.error('Submit declaration error:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const getCurrentDeclaration = useCallback(async () => {
    if (!isAuthenticated) return null;
    try {
      const data = await paymentService.getCurrentDeclaration();
      return data.data;
    } catch (error) {
      console.error('Get current declaration error:', error);
      return null;
    }
  }, [isAuthenticated]);

  // ========== PAYMENT ==========
  const initiatePayment = useCallback(async (amount, phoneNumber) => {
    setIsLoading(true);
    try {
      const data = await paymentService.initiatePayment(amount, phoneNumber);
      return data;
    } catch (error) {
      console.error('Initiate payment error:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const confirmPayment = useCallback(async (checkoutId, pin) => {
    setIsLoading(true);
    try {
      const data = await paymentService.confirmPayment(checkoutId, pin);
      
      if (data.success) {
        setHasPaidToday(true);
        setLastPaymentAmount(data.amount);
        setLastPaymentTime(new Date().toISOString());
        await fetchDashboard();
      }
      
      return data;
    } catch (error) {
      console.error('Confirm payment error:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, [fetchDashboard]);

  const getPaymentHistory = useCallback(async () => {
    if (!isAuthenticated) return;
    try {
      const data = await paymentService.getPaymentHistory();
      if (data.success) {
        setPayments(data.payments || []);
      }
    } catch (error) {
      console.error('Fetch payment history error:', error);
    }
  }, [isAuthenticated]);

  const getReceipt = useCallback(async (receiptNumber) => {
    try {
      const data = await paymentService.getReceipt(receiptNumber);
      return data.receipt;
    } catch (error) {
      console.error('Get receipt error:', error);
      throw error;
    }
  }, []);

  // ========== PROFILE & ID CARD ==========
  const getProfile = useCallback(async () => {
    if (!isAuthenticated) return null;
    try {
      const data = await traderService.getProfile();
      if (data.success) {
        setProfile(data.data);
        return data.data;
      }
      return null;
    } catch (error) {
      console.error('Get profile error:', error);
      return null;
    }
  }, [isAuthenticated]);

  const getIDCard = useCallback(async () => {
    if (!isAuthenticated) return null;
    try {
      const data = await traderService.getIdCard();
      if (data.success) {
        setIdCard(data.data);
        return data.data;
      }
      return null;
    } catch (error) {
      console.error('Get ID card error:', error);
      return null;
    }
  }, [isAuthenticated]);

  const changePin = useCallback(async (currentPin, newPin) => {
    setIsLoading(true);
    try {
      const data = await traderService.changePin(currentPin, newPin);
      return data;
    } catch (error) {
      console.error('Change PIN error:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, []);

  // ========== NOTIFICATIONS ==========
  const getNotifications = useCallback(async () => {
    if (!isAuthenticated) return;
    try {
      const data = await traderService.getNotifications();
      if (data.success) {
        setNotifications(data.notifications || []);
        // Count unread notifications
        const unread = (data.notifications || []).filter(n => !n.is_read).length;
        setUnreadCount(unread);
      }
    } catch (error) {
      console.error('Get notifications error:', error);
    }
  }, [isAuthenticated]);

  const markNotificationRead = useCallback(async (notificationId) => {
    try {
      const data = await traderService.markNotificationRead(notificationId);
      if (data.success) {
        setNotifications(prev => {
          const updated = prev.map(notif =>
            notif.id === notificationId ? { ...notif, is_read: true } : notif
          );
          // Update unread count
          const newUnreadCount = updated.filter(n => !n.is_read).length;
          setUnreadCount(newUnreadCount);
          return updated;
        });
      }
    } catch (error) {
      console.error('Mark notification read error:', error);
    }
  }, []);

  const markAllNotificationsRead = useCallback(async () => {
    try {
      const data = await traderService.markAllNotificationsRead();
      if (data.success) {
        setNotifications(prev => 
          prev.map(notif => ({ ...notif, is_read: true }))
        );
        setUnreadCount(0);
      }
    } catch (error) {
      console.error('Mark all notifications read error:', error);
    }
  }, []);

  // ADD THIS NEW FUNCTION
  const deleteReadNotifications = useCallback(async () => {
    try {
      const data = await traderService.deleteReadNotifications();
      if (data.success) {
        // Remove only read notifications from state
        setNotifications(prev => prev.filter(notification => !notification.is_read));
        // Unread count remains the same
        return data;
      }
      return null;
    } catch (error) {
      console.error('Delete read notifications error:', error);
      throw error;
    }
  }, []);

  const fetchUnreadCount = useCallback(async () => {
    if (!isAuthenticated) return;
    try {
      const data = await traderService.getUnreadNotificationCount();
      if (data.success) {
        setUnreadCount(data.count || 0);
      }
    } catch (error) {
      console.error('Fetch unread count error:', error);
    }
  }, [isAuthenticated]);

  // ========== APPEALS ==========
  const getAppeals = useCallback(async () => {
    if (!isAuthenticated) return;
    try {
      const data = await appealService.getList();
      if (data.success) {
        setAppeals(data.appeals || []);
      }
    } catch (error) {
      console.error('Get appeals error:', error);
    }
  }, [isAuthenticated]);

  const submitAppeal = useCallback(async (formData) => {
    setIsLoading(true);
    try {
      const data = await appealService.submit(formData);
      return data;
    } catch (error) {
      console.error('Submit appeal error:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, []);

  // ========== NEWS ==========
  const getNews = useCallback(async () => {
    if (!isAuthenticated) return;
    try {
      const data = await newsService.getList();
      if (data.success) {
        setNews(data.news || []);
      }
    } catch (error) {
      console.error('Get news error:', error);
    }
  }, [isAuthenticated]);

  const markNewsRead = useCallback(async (newsId) => {
    try {
      await newsService.markAsRead(newsId);
      setNews(prev =>
        prev.map(item =>
          item.id === newsId ? { ...item, is_read: true } : item
        )
      );
    } catch (error) {
      console.error('Mark news read error:', error);
    }
  }, []);

  return (
    <TraderContext.Provider
      value={{
        // Data
        dashboardData,
        payments,
        appeals,
        news,
        notifications,
        unreadCount,
        profile,
        idCard,
        isLoading,
        hasPaidToday,
        lastPaymentAmount,
        lastPaymentTime,
        
        // Dashboard
        fetchDashboard,
        checkTodayPayment,
        
        // Declaration
        submitDeclaration,
        getCurrentDeclaration,
        
        // Payment
        initiatePayment,
        confirmPayment,
        getPaymentHistory,
        getReceipt,
        
        // Profile
        getProfile,
        getIDCard,
        changePin,
        
        // Notifications
        getNotifications,
        markNotificationRead,
        markAllNotificationsRead,
        deleteReadNotifications, // ADD THIS
        fetchUnreadCount,
        
        // Appeals
        getAppeals,
        submitAppeal,
        
        // News
        getNews,
        markNewsRead,
      }}
    >
      {children}
    </TraderContext.Provider>
  );
};

export const useTrader = () => {
  const context = useContext(TraderContext);
  if (!context) {
    throw new Error('useTrader must be used within a TraderProvider');
  }
  return context;
};