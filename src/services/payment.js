// src/services/payment.js - COMPLETE UPDATED FILE

import { get, post, getBlob } from './fetchClient';

export const paymentService = {
  // ============================================
  // DECLARATION (Fixed Levy - No submit)
  // ============================================
  
  // Get current month declaration status (handles fixed levy)
  getCurrentDeclaration: async () => {
    return await get('/declaration/current/');
  },
  
  // Get declaration history (includes fixed levy)
  getDeclarationHistory: async () => {
    return await get('/declaration/history/');
  },
  
  // ============================================
  // PAYMENT
  // ============================================
  
  // Initiate payment via Levypesa
  initiatePayment: async (amount, phoneNumber) => {
    return await post('/payment/initiate/', {
      amount,
      phone_number: phoneNumber,
    });
  },
  
  // Confirm payment with PIN
  confirmPayment: async (checkoutId, pin) => {
    return await post('/payment/confirm/', {
      checkout_id: checkoutId,
      pin,
    });
  },
  
  // Check payment status (for polling)
  checkPaymentStatus: async (checkoutId) => {
    return await get(`/payment/status/${checkoutId}/`);
  },
  
  // Get payment history
  getPaymentHistory: async () => {
    return await get('/payment/history/');
  },
  
  // Check if trader has paid today
  checkTodayPaymentStatus: async () => {
    return await get('/payment/today-status/');
  },
  
  // ============================================
  // RECEIPT
  // ============================================
  
  // Get receipt by number (returns data + HTML)
  getReceipt: async (receiptNumber) => {
    return await get(`/receipt/${receiptNumber}/`);
  },
  
  // Download receipt PDF (returns blob for file download)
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