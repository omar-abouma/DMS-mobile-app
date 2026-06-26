// src/services/payment.js

import { get, post, getBlob } from './fetchClient';

export const paymentService = {
  // Submit monthly declaration
  submitDeclaration: async (month, year, declaredSales, daysInMonth = 30) => {
    return await post('/declaration/submit/', {
      month,
      year,
      declared_sales: declaredSales,
      days_in_month: daysInMonth,
    });
  },
  
  // Get current month declaration status
  getCurrentDeclaration: async () => {
    return await get('/declaration/current/');
  },
  
  // Get declaration history
  getDeclarationHistory: async () => {
    return await get('/declaration/history/');
  },
  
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
  
  // Get receipt by number (returns data + HTML)
  getReceipt: async (receiptNumber) => {
    return await get(`/receipt/${receiptNumber}/`);
  },
  
  // Download receipt PDF (returns blob for file download) - FIXED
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
  
  // Check if trader has paid today
  checkTodayPaymentStatus: async () => {
    return await get('/payment/today-status/');
  },
};