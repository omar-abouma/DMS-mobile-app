// src/services/payment.js - FIXED

import { get, post, getBlob } from './fetchClient';

export const paymentService = {
  // ============================================
  // PAYMENT - WITH BUSINESS SELECTION
  // ============================================
  
  initiatePayment: async (amount, phoneNumber, businessIds = null) => {
    const payload = {
      amount,
      phone_number: phoneNumber,
    };
    
    if (businessIds && businessIds.length > 0) {
      payload.business_ids = businessIds;
    }
    
    return await post('/payment/initiate/', payload);
  },
  
  // ✅ FIXED: Confirm payment with PIN - Ensure PIN and checkout_id are strings
  confirmPayment: async (checkoutId, pin) => {
    // ✅ Convert to string and trim
    const checkoutString = String(checkoutId || '').trim();
    const pinString = String(pin || '').trim();
    
    console.log('[paymentService] ===== CONFIRM PAYMENT =====');
    console.log('[paymentService] checkoutId received:', checkoutId);
    console.log('[paymentService] checkoutId type:', typeof checkoutId);
    console.log('[paymentService] checkoutString:', checkoutString);
    console.log('[paymentService] checkoutString type:', typeof checkoutString);
    console.log('[paymentService] pinString:', pinString);
    console.log('[paymentService] pinString type:', typeof pinString);
    
    // ✅ Validate checkout_id
    if (!checkoutString) {
      console.error('[paymentService] ❌ checkout_id is empty!');
      throw new Error('Checkout ID is required');
    }
    
    const payload = {
      checkout_id: checkoutString,  // ✅ Always string
      pin: pinString,               // ✅ Always string
    };
    
    console.log('[paymentService] Payload:', JSON.stringify(payload, null, 2));
    
    return await post('/payment/confirm/', payload);
  },
  
  checkPaymentStatus: async (checkoutId) => {
    return await get(`/payment/status/${checkoutId}/`);
  },
  
  getPaymentHistory: async () => {
    return await get('/payment/history/');
  },
  
  checkTodayPaymentStatus: async () => {
    return await get('/payment/today-status/');
  },
  
  getMonthlyPaymentStatus: async () => {
    return await get('/payment/monthly-status/');
  },
  
  getReceipt: async (receiptNumber) => {
    return await get(`/receipt/${receiptNumber}/`);
  },
  
  downloadReceiptPDF: async (receiptNumber) => {
    console.log(`[paymentService] Downloading PDF for receipt: ${receiptNumber}`);
    try {
      const blob = await getBlob(`/receipt/${receiptNumber}/pdf/`);
      return blob;
    } catch (error) {
      console.error('[paymentService] PDF download error:', error);
      throw error;
    }
  },
};