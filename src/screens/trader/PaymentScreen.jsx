// src/screens/trader/PaymentScreen.jsx

import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
  Modal,
  Image,
  ActivityIndicator,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { styles } from './PaymentScreen.style';
import Header from '../../components/common/Header';
import PaymentMethodCard from '../../components/trader/PaymentMethodCard';
import { useAuth } from '../../hooks/useAuth';
import { useTrader } from '../../hooks/useTrader';
import { useLanguage } from '../../hooks/useLanguage';
import { colors } from '../../config/colors';
import { PAYMENT_METHODS } from '../../config/constants';
import { paymentService } from '../../services/payment';

const PaymentScreen = ({ navigation, route }) => {
  const { user } = useAuth();
  const { initiatePayment, confirmPayment } = useTrader();
  const { t } = useLanguage();
  
  const { 
    recommendedAmount, 
    mode,           // 'daily' or 'monthly'
    dailyAmount,    // For daily mode: amount per day
  } = route.params || {};
  
  const [selectedMethod, setSelectedMethod] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showPinModal, setShowPinModal] = useState(false);
  const [pin, setPin] = useState('');
  const [checkoutId, setCheckoutId] = useState('');
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [processingMessage, setProcessingMessage] = useState('');
  
  // Determine if daily mode
  const isDailyMode = mode === 'daily';
  
  // For daily mode: amount to pay TODAY is dailyAmount
  // For monthly mode: amount to pay is recommendedAmount
  const amountToPay = isDailyMode ? (dailyAmount || recommendedAmount || 500) : (recommendedAmount || 500);
  const monthlyTotalAmount = isDailyMode ? (recommendedAmount || 0) : null;

  const pollingIntervalRef = useRef(null);
  const pollingTimeoutRef = useRef(null);
  const receiptCheckIntervalRef = useRef(null);

  const stopPolling = () => {
    if (pollingIntervalRef.current) {
      clearInterval(pollingIntervalRef.current);
      pollingIntervalRef.current = null;
    }
    if (pollingTimeoutRef.current) {
      clearTimeout(pollingTimeoutRef.current);
      pollingTimeoutRef.current = null;
    }
    if (receiptCheckIntervalRef.current) {
      clearInterval(receiptCheckIntervalRef.current);
      receiptCheckIntervalRef.current = null;
    }
  };

  const checkReceiptDirectly = async (receiptNumber) => {
    try {
      const response = await paymentService.getReceipt(receiptNumber);
      if (response && response.success && response.receipt) {
        console.log('[Payment] Receipt found directly!');
        return true;
      }
      return false;
    } catch (err) {
      console.log('[Payment] Receipt not ready yet:', err?.status);
      return false;
    }
  };

  const startPolling = (checkoutIdValue) => {
    console.log('[Payment] Starting polling for checkout:', checkoutIdValue);
    
    pollingIntervalRef.current = setInterval(async () => {
      try {
        const response = await paymentService.checkPaymentStatus(checkoutIdValue);
        console.log('[Payment] Polling response:', response);
        
        if (response.status === 'completed' && response.receipt_number) {
          console.log('[Payment] Payment completed! Receipt:', response.receipt_number);
          stopPolling();
          setIsProcessingPayment(false);
          
          const receiptExists = await checkReceiptDirectly(response.receipt_number);
          if (receiptExists) {
            navigation.replace('Receipt', {
              receiptNumber: response.receipt_number,
            });
          } else {
            setTimeout(async () => {
              navigation.replace('Receipt', {
                receiptNumber: response.receipt_number,
              });
            }, 1000);
          }
        } else if (response.status === 'failed') {
          console.log('[Payment] Payment failed');
          stopPolling();
          setIsProcessingPayment(false);
          Alert.alert(t('error') || 'Error', t('payment_failed') || 'Payment failed. Please try again.');
          navigation.replace('TraderHome');
        }
      } catch (err) {
        console.error('[Payment] Polling error:', err);
      }
    }, 2000);
    
    pollingTimeoutRef.current = setTimeout(() => {
      console.log('[Payment] Polling timeout after 60 seconds');
      stopPolling();
      if (isProcessingPayment) {
        setIsProcessingPayment(false);
        Alert.alert(
          t('payment_pending') || 'Payment Pending',
          t('payment_still_processing') || 'Your payment is still being processed. You will receive a notification when complete.',
          [{ text: t('ok') || 'OK', onPress: () => navigation.replace('TraderHome') }]
        );
      }
    }, 60000);
  };

  const startReceiptMonitoring = (expectedReceiptNumber) => {
    console.log('[Payment] Starting receipt monitoring for:', expectedReceiptNumber);
    
    receiptCheckIntervalRef.current = setInterval(async () => {
      try {
        const response = await paymentService.getReceipt(expectedReceiptNumber);
        if (response && response.success && response.receipt) {
          console.log('[Payment] Receipt found! Navigating...');
          stopPolling();
          setIsProcessingPayment(false);
          navigation.replace('Receipt', {
            receiptNumber: expectedReceiptNumber,
          });
        }
      } catch (err) {
        if (err?.status !== 404) {
          console.log('[Payment] Receipt check error:', err);
        }
      }
    }, 1500);
    
    setTimeout(() => {
      if (receiptCheckIntervalRef.current) {
        clearInterval(receiptCheckIntervalRef.current);
        receiptCheckIntervalRef.current = null;
      }
    }, 30000);
  };

  useEffect(() => {
    return () => {
      stopPolling();
    };
  }, []);

  const handleSelectMethod = (methodId) => {
    setSelectedMethod(methodId);
  };

  const handleInitiatePayment = async () => {
    if (!selectedMethod) {
      Alert.alert(
        t('error') || 'Error', 
        t('select_payment_method') || 'Please select a payment method'
      );
      return;
    }

    setIsLoading(true);
    try {
      // Send the AMOUNT TO PAY TODAY (not monthly total)
      const response = await initiatePayment(amountToPay, route.params?.phoneNumber || user?.phone_number);
      
      if (response.success) {
        setCheckoutId(response.checkout_id);
        setPin('');
        setShowPinModal(true);
      } else {
        Alert.alert(
          t('error') || 'Error', 
          response.error || t('payment_initiation_failed') || 'Payment initiation failed'
        );
      }
    } catch (error) {
      let errorMsg = t('network_error') || 'Network error. Please try again.';
      if (error?.data?.error) {
        errorMsg = error.data.error;
      } else if (error?.error) {
        errorMsg = error.error;
      } else if (error?.message) {
        errorMsg = error.message;
      }
      Alert.alert(t('error') || 'Error', errorMsg);
    } finally {
      setIsLoading(false);
    }
  };

  const handleConfirmPayment = async () => {
    if (!pin || pin.length !== 4) {
      Alert.alert(
        t('error') || 'Error', 
        t('enter_pin') || 'Please enter your 4-digit PIN'
      );
      return;
    }

    setIsProcessingPayment(true);
    setProcessingMessage(t('processing_payment') || 'Processing your payment...');
    setShowPinModal(false);
    
    try {
      const response = await confirmPayment(checkoutId, pin);
      console.log('[Payment] Confirm response:', response);
      
      if (response.success && response.status === 'processing') {
        setProcessingMessage(t('payment_being_processed') || 'Payment is being processed...');
        
        if (response.receipt_number) {
          console.log('[Payment] Receipt number from confirm response:', response.receipt_number);
          startReceiptMonitoring(response.receipt_number);
        } else {
          startPolling(checkoutId);
        }
      } else if (response.success && response.receipt_number) {
        setIsProcessingPayment(false);
        navigation.replace('Receipt', {
          receiptNumber: response.receipt_number,
          amount: amountToPay,
          method: selectedMethod,
        });
      } else {
        setIsProcessingPayment(false);
        Alert.alert(t('error') || 'Error', response.error || t('payment_failed'));
        navigation.replace('TraderHome');
      }
    } catch (error) {
      console.error('[Payment] Confirm error:', error);
      setIsProcessingPayment(false);
      let errorMsg = t('network_error') || 'Network error. Please try again.';
      if (error?.data?.error) {
        errorMsg = error.data.error;
      } else if (error?.error) {
        errorMsg = error.error;
      } else if (error?.message) {
        errorMsg = error.message;
      }
      Alert.alert(t('error') || 'Error', errorMsg);
      navigation.replace('TraderHome');
    }
  };

  const handleCancelPayment = () => {
    setShowPinModal(false);
    setPin('');
    setIsProcessingPayment(false);
    stopPolling();
  };

  const renderPinKeyboard = () => {
    const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '⌫'];
    
    return (
      <View style={styles.pinKeyboard}>
        {keys.map((key, index) => (
          <TouchableOpacity
            key={index}
            style={styles.pinKey}
            onPress={() => {
              if (key === '⌫') {
                setPin(prev => prev.slice(0, -1));
              } else if (key !== '' && pin.length < 4) {
                setPin(prev => prev + key);
              }
            }}
            disabled={isProcessingPayment}
          >
            {key === '⌫' ? (
              <Icon name="backspace" size={24} color={isProcessingPayment ? colors.gray400 : colors.primary} />
            ) : key !== '' ? (
              <Text style={[styles.pinKeyText, isProcessingPayment && styles.pinKeyDisabled]}>{key}</Text>
            ) : (
              <View style={styles.emptyKey} />
            )}
          </TouchableOpacity>
        ))}
      </View>
    );
  };

  const getSelectedMethodName = () => {
    const method = PAYMENT_METHODS.find(m => m.id === selectedMethod);
    return method?.name || selectedMethod || 'Unknown';
  };

  const getSelectedMethodLogo = () => {
    const method = PAYMENT_METHODS.find(m => m.id === selectedMethod);
    return method?.logo;
  };

  // ========== CORRECTED: Display based on payment mode ==========
  const getAmountLabel = () => {
    if (isDailyMode) {
      return t('your_today_levy') || 'Tozo yako ya leo';
    } else {
      return t('amount_to_pay') || 'Amount to Pay';
    }
  };

  const getAmountSubtext = () => {
    if (isDailyMode) {
      return t('daily_amount') || 'Kiasi cha kila siku';
    } else {
      return t('for_this_month') || 'Kwa mwezi huu';
    }
  };
  // =============================================================

  if (isProcessingPayment) {
    return (
      <View style={styles.container}>
        <Header title={t('payment') || 'Payment'} showBack={false} />
        <View style={styles.processingContainer}>
          <ActivityIndicator size="large" color={colors.primary} />
          <Text style={styles.processingTitle}>{t('processing_payment') || 'Processing Payment'}</Text>
          <Text style={styles.processingMessage}>{processingMessage}</Text>
          <Text style={styles.processingSubtext}>{t('do_not_close') || 'Please wait, do not close the app'}</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Header title={t('select_payment_method') || 'Select Payment Method'} showBack={true} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.bannerContainer}>
          <View style={styles.bannerIcon}>
            <Icon name="cash" size={24} color={colors.primary} />
          </View>
          <View style={styles.bannerContent}>
            <Text style={styles.bannerTitle}>
              {isDailyMode ? (t('pay_today_levy') || 'Lipa Tozo ya Leo') : (t('pay_your_levy') || 'Lipa Tozo Yako')}
            </Text>
            <Text style={styles.bannerSubtitle}>
              {t('complete_payment_message') || 'Kamilisha malipo yako kwa usalama kupitia simu yako'}
            </Text>
          </View>
        </View>

        {/* ========== AMOUNT CARD - CORRECTED DISPLAY ========== */}
        <View style={styles.amountCard}>
          <Text style={styles.amountLabel}>{getAmountLabel()}</Text>
          <Text style={styles.amountValue}>{amountToPay?.toLocaleString()} TZS</Text>
          <Text style={styles.amountSubtext}>{getAmountSubtext()}</Text>
          
          {/* Show monthly total for daily mode users */}
          {isDailyMode && monthlyTotalAmount && (
            <Text style={styles.monthlyTotalText}>
              {t('total_for_month') || 'Jumla ya mwezi'}: {monthlyTotalAmount?.toLocaleString()} TZS
            </Text>
          )}
        </View>
        {/* ==================================================== */}

        <Text style={styles.sectionTitle}>{t('select_payment_method') || 'Chagua Njia ya Kulipa'}</Text>
        
        {PAYMENT_METHODS.map((method) => (
          <PaymentMethodCard
            key={method.id}
            name={method.name}
            logo={method.logo}
            selected={selectedMethod === method.id}
            onPress={() => handleSelectMethod(method.id)}
          />
        ))}

        <TouchableOpacity 
          style={styles.confirmButtonWrapper}
          onPress={handleInitiatePayment}
          disabled={isLoading}
          activeOpacity={0.8}
        >
          <View style={styles.confirmButtonInner}>
            {isLoading ? (
              <ActivityIndicator size="small" color={colors.white} />
            ) : (
              <>
                <Icon name="check-circle" size={20} color={colors.white} style={styles.confirmButtonIcon} />
                <Text style={styles.confirmButtonText}>
                  {t('pay_now') || 'Lipa Sasa'}
                </Text>
              </>
            )}
          </View>
        </TouchableOpacity>
      </ScrollView>

      {/* PIN Modal - Same as before */}
      <Modal
        visible={showPinModal}
        transparent
        animationType="fade"
        onRequestClose={handleCancelPayment}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{t('confirm_payment') || 'Thibitisha Malipo'}</Text>
              {!isProcessingPayment && (
                <TouchableOpacity onPress={handleCancelPayment}>
                  <Icon name="close" size={24} color={colors.gray500} />
                </TouchableOpacity>
              )}
            </View>

            <View style={styles.modalContent}>
              <View style={styles.modalAmountCard}>
                <Text style={styles.modalAmountLabel}>{t('amount') || 'Kiasi'}</Text>
                <Text style={styles.modalAmount}>{amountToPay?.toLocaleString()} TZS</Text>
                {isDailyMode && monthlyTotalAmount && (
                  <Text style={styles.modalAmountSubtext}>
                    {t('total_for_month') || 'Jumla ya mwezi'}: {monthlyTotalAmount?.toLocaleString()} TZS
                  </Text>
                )}
              </View>
              
              <View style={styles.modalMethodCard}>
                <View style={styles.modalMethodLeft}>
                  {getSelectedMethodLogo() && (
                    <Image 
                      source={getSelectedMethodLogo()} 
                      style={styles.modalMethodLogo} 
                      resizeMode="contain"
                    />
                  )}
                  <Text style={styles.modalMethodLabel}>{t('method') || 'Njia'}:</Text>
                </View>
                <Text style={styles.modalMethod}>{getSelectedMethodName()}</Text>
              </View>

              <Text style={styles.pinLabel}>
                {t('enter_your_pin') || 'Weka Namba Siri yako ya tarakimu 4 kuthibitisha malipo'}
              </Text>
              
              <View style={styles.pinDotsContainer}>
                {[0, 1, 2, 3].map((i) => (
                  <View key={i} style={[styles.pinDot, pin.length > i && styles.pinDotFilled]}>
                    <Text style={styles.pinDotText}>
                      {pin.length > i ? '●' : '○'}
                    </Text>
                  </View>
                ))}
              </View>

              {renderPinKeyboard()}
            </View>

            <View style={styles.modalFooter}>
              <TouchableOpacity
                style={[styles.modalButton, styles.modalButtonCancel]}
                onPress={handleCancelPayment}
              >
                <Text style={styles.modalButtonCancelText}>{t('cancel') || 'Ghairi'}</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.modalButton, 
                  styles.modalButtonConfirm, 
                  pin.length !== 4 && styles.modalButtonDisabled
                ]}
                onPress={handleConfirmPayment}
                disabled={pin.length !== 4}
              >
                <Text style={styles.modalButtonConfirmText}>{t('confirm') || 'Thibitisha'}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default PaymentScreen;