// src/context/TraderContext.js - FIXED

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
  
  // BUSINESS STATE
  const [businesses, setBusinesses] = useState([]);
  const [selectedBusinessIds, setSelectedBusinessIds] = useState([]);
  const [totalDailyLevy, setTotalDailyLevy] = useState(0);
  const [totalMonthlyLevy, setTotalMonthlyLevy] = useState(0);
  const [hasMultipleBusinesses, setHasMultipleBusinesses] = useState(false);
  const [businessPaymentSummary, setBusinessPaymentSummary] = useState(null);
  
  // ✅ PAYMENT STATUS - WITH VERSION COUNTER
  const [hasPaidToday, setHasPaidToday] = useState(false);
  const [lastPaymentAmount, setLastPaymentAmount] = useState(null);
  const [lastPaymentTime, setLastPaymentTime] = useState(null);
  const [todayPaymentStatus, setTodayPaymentStatus] = useState(null);
  const [monthlyPaymentStatus, setMonthlyPaymentStatus] = useState(null);
  const [paymentStatusVersion, setPaymentStatusVersion] = useState(0); // ✅ FORCE RE-RENDER

  // ============================================
  // BUSINESS METHODS
  // ============================================
  
  const fetchBusinesses = useCallback(async () => {
    if (!isAuthenticated) return null;
    
    setIsLoading(true);
    try {
      const data = await traderService.getBusinesses();
      if (data.success) {
        setBusinesses(data.businesses || []);
        setTotalDailyLevy(data.total_daily_levy || 0);
        setTotalMonthlyLevy(data.total_monthly_levy || 0);
        setHasMultipleBusinesses(data.has_multiple_businesses || false);
        
        if (data.businesses && data.businesses.length > 0 && selectedBusinessIds.length === 0) {
          const allIds = data.businesses.map(b => b.id);
          setSelectedBusinessIds(allIds);
        }
        
        return data;
      }
      return null;
    } catch (error) {
      console.error('Fetch businesses error:', error);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, [isAuthenticated, selectedBusinessIds.length]);

  const getBusinessPaymentSummary = useCallback(async (businessIds = null, date = null) => {
    if (!isAuthenticated) return null;
    
    try {
      const data = await traderService.getBusinessPaymentSummary(businessIds, date);
      if (data.success) {
        setBusinessPaymentSummary(data);
        return data;
      }
      return null;
    } catch (error) {
      console.error('Get business payment summary error:', error);
      return null;
    }
  }, [isAuthenticated]);

  const selectBusinesses = useCallback((ids) => {
    setSelectedBusinessIds(ids);
  }, []);

  const toggleBusinessSelection = useCallback((businessId) => {
    setSelectedBusinessIds(prev => {
      if (prev.includes(businessId)) {
        return prev.filter(id => id !== businessId);
      } else {
        return [...prev, businessId];
      }
    });
  }, []);

  const selectAllBusinesses = useCallback(() => {
    const allIds = businesses.map(b => b.id);
    setSelectedBusinessIds(allIds);
  }, [businesses]);

  const clearBusinessSelection = useCallback(() => {
    setSelectedBusinessIds([]);
  }, []);

  const getSelectedBusinesses = useCallback(() => {
    return businesses.filter(b => selectedBusinessIds.includes(b.id));
  }, [businesses, selectedBusinessIds]);

  const getSelectedTotalLevy = useCallback(() => {
    return getSelectedBusinesses().reduce((sum, b) => sum + (b.daily_levy || b.fixed_daily_levy || 0), 0);
  }, [getSelectedBusinesses]);

  // ============================================
  // DASHBOARD
  // ============================================
  const fetchDashboard = useCallback(async () => {
    if (!isAuthenticated) return;

    setIsLoading(true);
    try {
      const data = await traderService.getDashboard();
      console.log('[TraderContext] Dashboard data:', data);
      
      if (data.success) {
        setDashboardData(data.data);
        
        if (data.data && data.data.business_summary) {
          const summary = data.data.business_summary;
          setBusinesses(summary.businesses || []);
          setTotalDailyLevy(summary.total_daily_levy || 0);
          setTotalMonthlyLevy(summary.total_monthly_levy || 0);
          setHasMultipleBusinesses(summary.has_multiple_businesses || false);
          
          if (summary.businesses && summary.businesses.length > 0 && selectedBusinessIds.length === 0) {
            const allIds = summary.businesses.map(b => b.id);
            setSelectedBusinessIds(allIds);
          }
        }
      }
    } catch (error) {
      console.error('Fetch dashboard error:', error);
    } finally {
      setIsLoading(false);
    }
  }, [isAuthenticated, selectedBusinessIds.length]);

  // ============================================
  // ✅ CHECK TODAY PAYMENT - WITH VERSION UPDATE
  // ============================================
  const checkTodayPayment = useCallback(async () => {
    if (!isAuthenticated) return null;
    
    try {
      console.log('[TraderContext] Checking today payment...');
      const data = await paymentService.checkTodayPaymentStatus();
      console.log('[TraderContext] Today payment status:', JSON.stringify(data, null, 2));
      
      // ✅ Extract values with fallbacks
      const isPaid = data?.has_paid === true || false;
      const receiptNumber = data?.receipt_number || null;
      
      console.log('[TraderContext] Extracted hasPaidToday:', isPaid);
      console.log('[TraderContext] Receipt number:', receiptNumber);
      
      // ✅ Set states AND increment version counter
      setHasPaidToday(isPaid);
      setTodayPaymentStatus(data);
      setPaymentStatusVersion(prev => prev + 1);
      
      if (data?.last_payment) {
        setLastPaymentAmount(data.last_payment.amount);
        setLastPaymentTime(data.last_payment.date);
      }
      
      // ✅ Update businesses with payment status
      if (data?.businesses && Array.isArray(data.businesses)) {
        setBusinesses(prev => {
          const statusMap = {};
          data.businesses.forEach(s => {
            statusMap[s.id] = s;
          });
          
          return prev.map(b => {
            const status = statusMap[b.id];
            if (status) {
              return {
                ...b,
                has_paid_today: status.has_paid || false,
                has_excuse_today: status.has_excuse || false,
                is_compliant_today: status.is_compliant || false,
                status_today: status.status || 'pending'
              };
            }
            return b;
          });
        });
      }
      
      return data;
    } catch (error) {
      console.error('Check today payment error:', error);
      return null;
    }
  }, [isAuthenticated]);

  const checkMonthlyPaymentStatus = useCallback(async () => {
    if (!isAuthenticated) return;
    
    try {
      const data = await paymentService.getMonthlyPaymentStatus();
      if (data.success) {
        setMonthlyPaymentStatus(data.data);
      }
    } catch (error) {
      console.error('Check monthly payment status error:', error);
    }
  }, [isAuthenticated]);

  // ============================================
  // PAYMENT
  // ============================================
  const initiatePayment = useCallback(async (amount, phoneNumber, businessIds = null) => {
    setIsLoading(true);
    try {
      const ids = businessIds || (selectedBusinessIds.length > 0 ? selectedBusinessIds : null);
      const data = await paymentService.initiatePayment(amount, phoneNumber, ids);
      return data;
    } catch (error) {
      console.error('Initiate payment error:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, [selectedBusinessIds]);

  // ============================================
  // ✅ CONFIRM PAYMENT - WITH VERSION UPDATE
  // ============================================
  const confirmPayment = useCallback(async (checkoutId, pin) => {
    const checkoutString = String(checkoutId || '').trim();
    const pinString = String(pin || '').trim();
    
    console.log('[TraderContext] ===== CONFIRM PAYMENT =====');
    console.log('[TraderContext] checkoutString:', checkoutString);
    
    if (!checkoutString) {
      console.error('[TraderContext] ❌ checkout_id is empty!');
      throw new Error('Checkout ID is required');
    }
    
    setIsLoading(true);
    try {
      const data = await paymentService.confirmPayment(checkoutString, pinString);
      console.log('[TraderContext] Confirm response:', data);
      
      if (data.already_paid || data.status === 'already_paid') {
        setHasPaidToday(true);
        setPaymentStatusVersion(prev => prev + 1);
        await fetchDashboard();
        await checkTodayPayment();
        await checkMonthlyPaymentStatus();
        return {
          ...data,
          success: true,
          already_paid: true,
          message: 'Payment already completed'
        };
      }
      
      if (data.success) {
        setHasPaidToday(true);
        setPaymentStatusVersion(prev => prev + 1);
        setLastPaymentAmount(data.amount);
        setLastPaymentTime(new Date().toISOString());
        
        await fetchDashboard();
        await checkTodayPayment();
        await checkMonthlyPaymentStatus();
        await getPaymentHistory();
      }
      
      return data;
    } catch (error) {
      console.error('[TraderContext] Confirm payment error:', error);
      
      const errorData = error?.response?.data || error?.data || {};
      const errorMessage = errorData?.error || error?.message || '';
      
      if (errorMessage.toLowerCase().includes('already') || 
          errorMessage.toLowerCase().includes('completed') ||
          errorMessage.toLowerCase().includes('paid')) {
        setHasPaidToday(true);
        setPaymentStatusVersion(prev => prev + 1);
        await fetchDashboard();
        await checkTodayPayment();
        await checkMonthlyPaymentStatus();
        return {
          success: true,
          already_paid: true,
          message: 'Payment already completed',
          receipt_number: errorData?.receipt_number || null
        };
      }
      
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, [fetchDashboard, checkTodayPayment, checkMonthlyPaymentStatus, getPaymentHistory]);

  // ============================================
  // PAYMENT HISTORY
  // ============================================
  const getPaymentHistory = useCallback(async () => {
    if (!isAuthenticated) return;
    try {
      const data = await paymentService.getPaymentHistory();
      if (data.success) {
        setPayments(data.payments || []);
        
        if (data.business_summary) {
          setBusinesses(prev => {
            const updated = [...prev];
            data.business_summary.forEach(summary => {
              const index = updated.findIndex(b => b.id === summary.id);
              if (index >= 0) {
                updated[index] = { ...updated[index], ...summary };
              } else {
                updated.push(summary);
              }
            });
            return updated;
          });
        }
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

  // ============================================
  // PROFILE & ID CARD
  // ============================================
  const getProfile = useCallback(async () => {
    if (!isAuthenticated) return null;
    try {
      const data = await traderService.getProfile();
      if (data.success) {
        setProfile(data.data);
        
        if (data.data && data.data.businesses) {
          setBusinesses(data.data.businesses);
          setHasMultipleBusinesses(data.data.has_multiple_businesses || false);
          setTotalDailyLevy(data.data.total_daily_levy || 0);
          setTotalMonthlyLevy(data.data.total_monthly_levy || 0);
          
          if (data.data.businesses.length > 0 && selectedBusinessIds.length === 0) {
            const allIds = data.data.businesses.map(b => b.id);
            setSelectedBusinessIds(allIds);
          }
        }
        
        return data.data;
      }
      return null;
    } catch (error) {
      console.error('Get profile error:', error);
      return null;
    }
  }, [isAuthenticated, selectedBusinessIds.length]);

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

  // ============================================
  // NOTIFICATIONS
  // ============================================
  const getNotifications = useCallback(async () => {
    if (!isAuthenticated) return;
    try {
      const data = await traderService.getNotifications();
      if (data.success) {
        setNotifications(data.notifications || []);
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

  const deleteReadNotifications = useCallback(async () => {
    try {
      const data = await traderService.deleteReadNotifications();
      if (data.success) {
        setNotifications(prev => prev.filter(notification => !notification.is_read));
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

  // ============================================
  // APPEALS
  // ============================================
  const getAppeals = useCallback(async (status = null, businessId = null) => {
    if (!isAuthenticated) return;
    try {
      const data = await appealService.getList(status, businessId);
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

  const submitExcuse = useCallback(async (data) => {
    setIsLoading(true);
    try {
      const result = await appealService.submitExcuse(data);
      return result;
    } catch (error) {
      console.error('Submit excuse error:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, []);

  // ============================================
  // NEWS
  // ============================================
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

  // ============================================
  // INITIALIZE
  // ============================================
  const initializeTraderData = useCallback(async () => {
    if (!isAuthenticated) return;
    
    console.log('[TraderContext] Initializing trader data...');
    
    await Promise.all([
      fetchDashboard(),
      checkTodayPayment(),
      checkMonthlyPaymentStatus(),
      getPaymentHistory(),
      getAppeals(),
      getNotifications(),
      fetchUnreadCount(),
      getNews(),
    ]);
    
    console.log('[TraderContext] Trader data initialized');
  }, [
    isAuthenticated,
    fetchDashboard,
    checkTodayPayment,
    checkMonthlyPaymentStatus,
    getPaymentHistory,
    getAppeals,
    getNotifications,
    fetchUnreadCount,
    getNews,
  ]);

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
        
        // ✅ PAYMENT STATUS - WITH VERSION
        hasPaidToday,
        lastPaymentAmount,
        lastPaymentTime,
        todayPaymentStatus,
        monthlyPaymentStatus,
        paymentStatusVersion, // ✅ FORCE RE-RENDER
        
        // BUSINESS DATA
        businesses,
        selectedBusinessIds,
        totalDailyLevy,
        totalMonthlyLevy,
        hasMultipleBusinesses,
        businessPaymentSummary,
        
        // BUSINESS METHODS
        fetchBusinesses,
        getBusinessPaymentSummary,
        selectBusinesses,
        toggleBusinessSelection,
        selectAllBusinesses,
        clearBusinessSelection,
        getSelectedBusinesses,
        getSelectedTotalLevy,
        
        // Dashboard
        fetchDashboard,
        checkTodayPayment,
        checkMonthlyPaymentStatus,
        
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
        deleteReadNotifications,
        fetchUnreadCount,
        
        // Appeals
        getAppeals,
        submitAppeal,
        submitExcuse,
        
        // News
        getNews,
        markNewsRead,
        
        // Initialize
        initializeTraderData,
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