// src/screens/trader/PaymentScreen.jsx - COMPLETE WITH PARTIAL PAYMENT SUPPORT
// FIXED: Removed unused 't' dependency from handleInitiatePayment

import React, { useState, useEffect, useRef, useCallback } from 'react';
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
import BusinessSelectionModal from '../../components/trader/BusinessSelectionModal';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { useAuth } from '../../hooks/useAuth';
import { useTrader } from '../../hooks/useTrader';
import { useLanguage } from '../../hooks/useLanguage';
import { colors } from '../../config/colors';
import { PAYMENT_METHODS } from '../../config/constants';

// ============================================
// IMPORT PAYMENT METHOD LOGOS
// ============================================
const MPesaLogo = require('../../assets/images/MPesa.png');
const AirtelLogo = require('../../assets/images/Airtelmoney.png');
const LevypesaLogo = require('../../assets/images/Levypesa.png');

const paymentLogos = {
  mpesa: MPesaLogo,
  airtel: AirtelLogo,
  levypesa: LevypesaLogo,
  tigo: MPesaLogo,
  halopesa: MPesaLogo,
  azampesa: MPesaLogo,
};

const PaymentScreen = ({ navigation, route }) => {
  // ============================================
  // ✅ ALL HOOKS AT TOP LEVEL
  // ============================================
  const { user } = useAuth();
  const { 
    fetchDashboard,
    checkTodayPayment,
    initiatePayment, 
    confirmPayment,
    businesses,
    hasMultipleBusinesses,
    selectBusinesses,
    isLoading: traderLoading,
    todayPaymentStatus,
    paymentStatusVersion, // ✅ FORCE RE-RENDER
  } = useTrader();
  const { t } = useLanguage();
  
  const mode = route?.params?.mode || 'daily';

  // ============================================
  // PAYMENT STATUS
  // ============================================
  const isAllPaid = todayPaymentStatus?.has_paid === true;
  const isAnyPaid = (todayPaymentStatus?.businesses_paid || 0) > 0;
  const isPartial = isAnyPaid && !isAllPaid;
  const showPartialBanner = isPartial && isAnyPaid;

  // ============================================
  // STATE
  // ============================================
  const [showBusinessModal, setShowBusinessModal] = useState(false);
  const [selectedBusinessIdsLocal, setSelectedBusinessIdsLocal] = useState([]);
  const [isInitialized, setIsInitialized] = useState(false);
  const [partialMessage, setPartialMessage] = useState('');
  const [isPolling, setIsPolling] = useState(false);
  const [pollingAttempts, setPollingAttempts] = useState(0);
  const [retryMessage, setRetryMessage] = useState('');
  const [uiLoading, setUiLoading] = useState(false);
  const [selectedMethod, setSelectedMethod] = useState(null);
  const [showPinModal, setShowPinModal] = useState(false);
  const [pin, setPin] = useState('');
  const [checkoutId, setCheckoutId] = useState('');
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [processingMessage, setProcessingMessage] = useState('');

  // ============================================
  // REFS
  // ============================================
  const pollingIntervalRef = useRef(null);
  const pollingTimeoutRef = useRef(null);

  // ============================================
  // BUSINESS HELPERS
  // ============================================
  const getBusinessLevy = useCallback((business) => {
    if (!business) return 0;
    let levy = 0;
    if (mode === 'daily') {
      levy = business?.fixed_daily_levy || business?.daily_levy || business?.levy || business?.amount || 0;
    } else {
      levy = business?.fixed_monthly_levy || business?.monthly_levy || (business?.fixed_daily_levy || 0) * 30 || 0;
    }
    return typeof levy === 'number' ? levy : parseFloat(levy) || 0;
  }, [mode]);

  const getBusinessName = useCallback((business) => {
    if (!business) return 'Business';
    return business?.business_name || business?.name || 'Business';
  }, []);

  // ============================================
  // CALCULATIONS
  // ============================================
  const calculateTotalAll = useCallback(() => {
    if (!businesses || businesses.length === 0) return 0;
    return businesses.reduce((sum, b) => sum + getBusinessLevy(b), 0);
  }, [businesses, getBusinessLevy]);

  const calculateSelectedTotal = useCallback(() => {
    if (!selectedBusinessIdsLocal || selectedBusinessIdsLocal.length === 0) return 0;
    return businesses
      .filter(b => selectedBusinessIdsLocal.includes(b.id))
      .reduce((sum, b) => sum + getBusinessLevy(b), 0);
  }, [selectedBusinessIdsLocal, businesses, getBusinessLevy]);

  const totalAll = calculateTotalAll();
  const selectedTotal = calculateSelectedTotal();
  
  const amountToPay = isPartial 
    ? (todayPaymentStatus?.total_due_today || 0) 
    : (selectedBusinessIdsLocal.length > 0 ? selectedTotal : totalAll);
  const monthlyTotal = mode === 'daily' ? (amountToPay * 30) : null;

  // ============================================
  // POLLING
  // ============================================
  const stopPolling = useCallback(() => {
    if (pollingIntervalRef.current) {
      clearInterval(pollingIntervalRef.current);
      pollingIntervalRef.current = null;
    }
    if (pollingTimeoutRef.current) {
      clearTimeout(pollingTimeoutRef.current);
      pollingTimeoutRef.current = null;
    }
    setIsPolling(false);
    setPollingAttempts(0);
  }, []);

  // ============================================
  // ✅ PAYMENT INITIATION - FIXED (removed unused 't' dependency)
  // ============================================
  const handleInitiatePayment = useCallback(async () => {
    if (isAllPaid) {
      Alert.alert(
        'Already Paid',
        'All businesses have been paid for today. Thank you!',
        [{ text: 'OK', onPress: () => navigation.goBack() }]
      );
      return;
    }

    if (!selectedBusinessIdsLocal || selectedBusinessIdsLocal.length === 0) {
      Alert.alert('Error', 'Please select at least one business to pay for');
      return;
    }

    if (amountToPay <= 0) {
      Alert.alert('Error', 'Invalid amount. Please select businesses to pay for.');
      return;
    }

    if (!selectedMethod) {
      Alert.alert('Error', 'Please select a payment method');
      return;
    }

    setUiLoading(true);

    try {
      const response = await initiatePayment(amountToPay, user?.phone_number, selectedBusinessIdsLocal);
      
      if (response.success) {
        const newCheckoutId = response.payment?.checkout_id || response.checkout_id;
        
        if (!newCheckoutId) {
          Alert.alert('Error', 'Payment initiation failed. Please try again.');
          setUiLoading(false);
          return;
        }
        
        setCheckoutId(newCheckoutId);
        setPin('');
        setShowPinModal(true);
      } else {
        Alert.alert('Error', response.error || 'Payment initiation failed');
      }
    } catch (error) {
      let errorMsg = 'Network error. Please try again.';
      if (error?.data?.error?.includes('already')) {
        errorMsg = 'All businesses have already been paid for today. Thank you!';
        await checkTodayPayment();
        await fetchDashboard();
      } else if (error?.data?.error) {
        errorMsg = error.data.error;
      } else if (error?.message) {
        errorMsg = error.message;
      }
      Alert.alert('Error', errorMsg);
    } finally {
      setUiLoading(false);
    }
  }, [
    isAllPaid, 
    selectedBusinessIdsLocal, 
    amountToPay, 
    selectedMethod, 
    initiatePayment, 
    user, 
    checkTodayPayment, 
    fetchDashboard, 
    navigation
    // ❌ REMOVED: 't' - haitumiki ndani ya callback
  ]);

  // ============================================
  // AUTO RETRY
  // ============================================
  const handleAutoRetry = useCallback(async () => {
    console.log('[PaymentScreen] Auto-retrying payment...');
    setRetryMessage('Retrying payment...');
    stopPolling();
    
    setTimeout(async () => {
      try {
        const status = await checkTodayPayment();
        if (status?.has_paid === true || status?.status === 'completed') {
          setRetryMessage('');
          navigation.replace('TraderHome');
          return;
        }
        await handleInitiatePayment();
        setRetryMessage('');
      } catch (error) {
        console.error('[PaymentScreen] Auto-retry failed:', error);
        setRetryMessage('Payment failed. Please try again.');
      }
    }, 2000);
  }, [checkTodayPayment, handleInitiatePayment, navigation, stopPolling]);

  // ============================================
  // ✅ START POLLING - FIXED
  // ============================================
  const startPollingForCompletion = useCallback(async () => {
    console.log('[PaymentScreen] Starting polling for completion...');
    setIsPolling(true);
    setPollingAttempts(0);
    setRetryMessage('Processing payment...');
    
    const maxAttempts = 25;
    
    if (pollingIntervalRef.current) {
      clearInterval(pollingIntervalRef.current);
    }
    
    pollingIntervalRef.current = setInterval(async () => {
      setPollingAttempts(prev => prev + 1);
      const currentAttempt = pollingAttempts + 1;
      
      console.log(`[PaymentScreen] Polling attempt ${currentAttempt}/${maxAttempts}`);
      
      try {
        const status = await checkTodayPayment();
        
        // ✅ Check if payment completed
        const isPaid = status?.has_paid === true || status?.status === 'paid' || status?.status === 'completed';
        
        if (isPaid) {
          console.log('[PaymentScreen] ✅ Payment completed!');
          stopPolling();
          setIsProcessingPayment(false);
          setRetryMessage('');
          
          // ✅ Get receipt number from multiple sources
          const receiptNumber = status?.receipt_number || status?.receipt?.receipt_number || null;
          
          if (receiptNumber) {
            console.log('[PaymentScreen] ✅ Navigating to Receipt with:', receiptNumber);
            navigation.replace('Receipt', { receiptNumber });
          } else {
            console.log('[PaymentScreen] ⚠️ No receipt number, going home');
            navigation.replace('TraderHome');
          }
          return;
        }
        
        // ✅ Check if payment failed
        if (status?.status === 'failed') {
          console.log('[PaymentScreen] ❌ Payment failed');
          stopPolling();
          setIsProcessingPayment(false);
          Alert.alert('Error', 'Payment failed. Please try again.', [{ text: 'OK', onPress: () => navigation.replace('TraderHome') }]);
          return;
        }
        
        // ✅ Check timeout
        if (currentAttempt >= maxAttempts) {
          console.log('[PaymentScreen] ⏰ Polling timeout');
          stopPolling();
          setIsProcessingPayment(false);
          Alert.alert('Timeout', 'Payment is taking longer than expected. Please check your payment status.', [{ text: 'OK', onPress: () => navigation.replace('TraderHome') }]);
          return;
        }
        
        // Update progress
        if (status?.status === 'processing') {
          setRetryMessage(`Payment is being processed... (${currentAttempt}/${maxAttempts})`);
        }
        
      } catch (error) {
        console.error('[PaymentScreen] Polling error:', error);
      }
    }, 3000);
    
    // Timeout after 75 seconds
    pollingTimeoutRef.current = setTimeout(() => {
      if (pollingIntervalRef.current) {
        console.log('[PaymentScreen] ⏰ Polling timeout');
        stopPolling();
        setIsProcessingPayment(false);
        Alert.alert('Timeout', 'Payment is taking longer than expected. Please check your payment status.', [{ text: 'OK', onPress: () => navigation.replace('TraderHome') }]);
      }
    }, 80000);
  }, [checkTodayPayment, navigation, stopPolling, pollingAttempts]);

  // ============================================
  // EFFECTS
  // ============================================
  useEffect(() => {
    const checkStatus = async () => {
      const status = await checkTodayPayment();
      
      if (status?.has_paid === true || status?.status === 'paid' || status?.status === 'completed') {
        if (status.receipt_number) {
          navigation.replace('Receipt', { receiptNumber: status.receipt_number });
        } else {
          navigation.replace('TraderHome');
        }
        return;
      }
      
      if (status?.status === 'processing') {
        setIsProcessingPayment(true);
        setProcessingMessage('Your payment is being processed...');
        startPollingForCompletion();
        return;
      }
      
      if (status?.status === 'failed' || status?.status === 'pending') {
        if (status?.has_any_paid === false) {
          await handleAutoRetry();
        }
        return;
      }
      
      // ✅ Auto-select unpaid businesses for partial payment
      if ((status?.businesses_paid || 0) > 0 && status?.has_paid !== true) {
        const unpaid = status?.businesses?.filter(b => !b.has_paid && !b.has_excuse) || [];
        if (unpaid.length > 0) {
          const unpaidIds = unpaid.map(b => b.id);
          setSelectedBusinessIdsLocal(unpaidIds);
          selectBusinesses(unpaidIds);
          setPartialMessage(`Paying for ${unpaid.length} remaining business(es)`);
        }
      }
    };
    
    checkStatus();
    
    return () => {
      stopPolling();
    };
  }, [checkTodayPayment, selectBusinesses, stopPolling, startPollingForCompletion, handleAutoRetry, navigation]);

  // ✅ Initialize: select all businesses by default
  useEffect(() => {
    if (businesses && businesses.length > 0 && !isInitialized && !isPartial && !isAllPaid) {
      const allIds = businesses.map(b => b.id);
      setSelectedBusinessIdsLocal(allIds);
      selectBusinesses(allIds);
      setIsInitialized(true);
    }
  }, [businesses, isInitialized, selectBusinesses, isPartial, isAllPaid]);

  // ✅ Debug: Track payment status version
  useEffect(() => {
    console.log('[PaymentScreen] Payment status version:', paymentStatusVersion);
  }, [paymentStatusVersion]);

  // ============================================
  // HANDLERS
  // ============================================
  const handleToggleBusiness = useCallback((businessId) => {
    setSelectedBusinessIdsLocal(prev => {
      if (prev.includes(businessId)) {
        return prev.filter(id => id !== businessId);
      } else {
        return [...prev, businessId];
      }
    });
  }, []);

  const handleSelectAllBusinesses = useCallback(() => {
    const allIds = businesses.map(b => b.id);
    setSelectedBusinessIdsLocal(allIds);
  }, [businesses]);

  const handleClearSelection = useCallback(() => {
    setSelectedBusinessIdsLocal([]);
  }, []);

  const handleConfirmBusinessSelection = useCallback(() => {
    selectBusinesses(selectedBusinessIdsLocal);
    setShowBusinessModal(false);
  }, [selectBusinesses, selectedBusinessIdsLocal]);

  const handleSelectMethod = useCallback((methodId) => {
    setSelectedMethod(methodId);
  }, []);

  // ============================================
  // ✅ CONFIRM PAYMENT - FIXED
  // ============================================
  const handleConfirmPayment = useCallback(async () => {
    const checkoutString = String(checkoutId || '').trim();
    const pinString = String(pin || '').trim();
    
    if (!checkoutString || checkoutString.length < 5) {
      Alert.alert('Error', 'Invalid payment session. Please try again.');
      return;
    }
    
    if (!pinString || pinString.length !== 4) {
      Alert.alert('Error', 'Please enter your 4-digit PIN');
      return;
    }
    
    if (!/^\d{4}$/.test(pinString)) {
      Alert.alert('Error', 'PIN must contain only numbers');
      return;
    }

    setIsProcessingPayment(true);
    setProcessingMessage('Processing your payment...');
    setShowPinModal(false);
    
    try {
      const response = await confirmPayment(checkoutString, pinString);
      
      // ✅ CASE 1: Payment already completed
      if (response.success && response.receipt_number) {
        setIsProcessingPayment(false);
        await fetchDashboard();
        await checkTodayPayment();
        navigation.replace('Receipt', { receiptNumber: response.receipt_number });
        return;
      }
      
      // ✅ CASE 2: Payment processing
      if (response.success && response.status === 'processing') {
        setProcessingMessage('Payment is being processed...');
        startPollingForCompletion();
        return;
      }
      
      // ✅ CASE 3: Payment failed
      setIsProcessingPayment(false);
      Alert.alert('Error', response.error || response.message || 'Payment failed');
      navigation.replace('TraderHome');
      
    } catch (error) {
      setIsProcessingPayment(false);
      let errorMsg = 'Network error. Please try again.';
      if (error?.response?.data?.error) {
        errorMsg = error.response.data.error;
      } else if (error?.data?.error) {
        errorMsg = error.data.error;
      } else if (error?.message) {
        errorMsg = error.message;
      }
      Alert.alert('Error', errorMsg);
      navigation.replace('TraderHome');
    }
  }, [checkoutId, pin, confirmPayment, startPollingForCompletion, fetchDashboard, checkTodayPayment, navigation]);

  // ============================================
  // CANCEL PAYMENT
  // ============================================
  const handleCancelPayment = useCallback(() => {
    setShowPinModal(false);
    setPin('');
    setIsProcessingPayment(false);
    stopPolling();
  }, [stopPolling]);

  // ============================================
  // RENDER PIN KEYBOARD
  // ============================================
  const renderPinKeyboard = useCallback(() => {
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
  }, [pin, isProcessingPayment]);

  // ============================================
  // HELPERS
  // ============================================
  const getSelectedMethodLogo = useCallback(() => {
    const method = PAYMENT_METHODS.find(m => m.id === selectedMethod);
    if (method?.logo) return method.logo;
    if (selectedMethod && paymentLogos[selectedMethod]) return paymentLogos[selectedMethod];
    return MPesaLogo;
  }, [selectedMethod]);

  const getSelectedMethodName = useCallback(() => {
    const method = PAYMENT_METHODS.find(m => m.id === selectedMethod);
    return method?.name || selectedMethod || 'Unknown';
  }, [selectedMethod]);

  const getAmountLabel = useCallback(() => {
    return mode === 'daily' ? 'Tozo ya Leo' : 'Tozo ya Mwezi';
  }, [mode]);

  // ============================================
  // CONDITIONAL RENDERING
  // ============================================
  
  if (traderLoading) {
    return <LoadingSpinner fullPage text="Loading..." />;
  }

  if (isAllPaid) {
    return (
      <View style={styles.container}>
        <Header title="Payment" showBack={true} />
        <View style={styles.alreadyPaidContainer}>
          <Icon name="check-circle" size={80} color={colors.success || '#28a745'} />
          <Text style={styles.alreadyPaidTitle}>Already Paid Today</Text>
          <Text style={styles.alreadyPaidSubtext}>All your businesses have been paid for today. Thank you!</Text>
          <TouchableOpacity style={styles.goBackButton} onPress={() => navigation.goBack()}>
            <Text style={styles.goBackButtonText}>Go Back</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  if (isProcessingPayment || isPolling) {
    return (
      <View style={styles.container}>
        <Header title="Payment" showBack={false} />
        <View style={styles.processingContainer}>
          <ActivityIndicator size="large" color={colors.primary} />
          <Text style={styles.processingTitle}>Processing Payment</Text>
          <Text style={styles.processingMessage}>{isPolling ? retryMessage || 'Your payment is being processed...' : processingMessage}</Text>
          {isPolling && <Text style={styles.processingSubtext}>Please wait, do not close the app</Text>}
          {isPolling && pollingAttempts > 10 && <Text style={styles.processingSubtext}>This is taking longer than expected...</Text>}
        </View>
      </View>
    );
  }

  if (!businesses || businesses.length === 0) {
    return (
      <View style={styles.container}>
        <Header title="Payment" showBack={true} />
        <View style={styles.noBusinessContainer}>
          <Icon name="store-off" size={60} color={colors.gray400} />
          <Text style={styles.noBusinessTitle}>No Businesses Found</Text>
          <Text style={styles.noBusinessText}>You don't have any active businesses to pay for.</Text>
          <TouchableOpacity style={styles.goBackButton} onPress={() => navigation.goBack()}>
            <Text style={styles.goBackButtonText}>Go Back</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  // ============================================
  // ✅ MAIN RENDER
  // ============================================
  return (
    <View style={styles.container}>
      <Header title="Select Payment Method" showBack={true} />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Banner */}
        <View style={styles.bannerContainer}>
          <View style={styles.bannerIcon}><Icon name="cash" size={24} color={colors.primary} /></View>
          <View style={styles.bannerContent}>
            <Text style={styles.bannerTitle}>{mode === 'daily' ? 'Lipa Tozo ya Leo' : 'Lipa Tozo Yako'}</Text>
            <Text style={styles.bannerSubtitle}>Kamilisha malipo yako kwa usalama kupitia simu yako</Text>
          </View>
        </View>

        {/* Partial Payment Banner */}
        {showPartialBanner && (
          <View style={styles.partialBanner}>
            <Icon name="info" size={20} color={colors.warning || '#F59E0B'} />
            <Text style={styles.partialBannerText}>Umeshalipa baadhi ya biashara zako leo. Kiasi kilichobakia kinaonyeshwa hapa chini.</Text>
          </View>
        )}

        {/* Amount Card */}
        <TouchableOpacity 
          style={styles.amountCard} 
          onPress={() => hasMultipleBusinesses && setShowBusinessModal(true)} 
          activeOpacity={hasMultipleBusinesses ? 0.7 : 1}
        >
          <Text style={styles.amountLabel}>{getAmountLabel()}</Text>
          <Text style={styles.amountValue}>{amountToPay > 0 ? amountToPay?.toLocaleString() : '0'} TZS</Text>
          
          {hasMultipleBusinesses && (
            <View style={styles.businessInfoContainer}>
              <Icon name="store" size={14} color={colors.primary} />
              <Text style={styles.businessInfoText}>{selectedBusinessIdsLocal.length} of {businesses?.length || 0} businesses selected</Text>
              <Icon name="chevron-down" size={16} color={colors.primary} />
            </View>
          )}
          
          {!hasMultipleBusinesses && businesses && businesses.length === 1 && (
            <View style={styles.businessInfoContainer}>
              <Icon name="store" size={14} color={colors.primary} />
              <Text style={styles.businessInfoText}>{getBusinessName(businesses[0])}</Text>
            </View>
          )}
          
          {mode === 'daily' && monthlyTotal && monthlyTotal > 0 && (
            <View style={styles.monthlyTotalContainer}>
              <Text style={styles.monthlyTotalText}>Jumla ya Mwezi: {monthlyTotal?.toLocaleString()} TZS</Text>
            </View>
          )}
        </TouchableOpacity>

        <Text style={styles.sectionTitle}>Chagua Njia ya Kulipa</Text>
        
        {PAYMENT_METHODS.map((method) => (
          <PaymentMethodCard
            key={method.id}
            id={method.id}
            name={method.name}
            logo={method.logo || paymentLogos[method.id] || MPesaLogo}
            selected={selectedMethod === method.id}
            onPress={() => handleSelectMethod(method.id)}
          />
        ))}

        {/* Confirm Button */}
        <TouchableOpacity 
          style={[
            styles.confirmButtonWrapper, 
            (!selectedMethod || amountToPay <= 0) && styles.confirmButtonDisabled
          ]}
          onPress={handleInitiatePayment}
          disabled={uiLoading || !selectedMethod || amountToPay <= 0}
          activeOpacity={0.8}
        >
          <View style={styles.confirmButtonInner}>
            {uiLoading ? (
              <ActivityIndicator size="small" color={colors.white} />
            ) : (
              <>
                <Icon name="check-circle" size={20} color={colors.white} style={styles.confirmButtonIcon} />
                <Text style={styles.confirmButtonText}>{amountToPay > 0 ? 'Lipa Sasa' : 'Select Businesses'}</Text>
              </>
            )}
          </View>
        </TouchableOpacity>
      </ScrollView>

      {/* Business Selection Modal */}
      {hasMultipleBusinesses && (
        <BusinessSelectionModal
          visible={showBusinessModal}
          businesses={businesses}
          selectedIds={selectedBusinessIdsLocal}
          onToggle={handleToggleBusiness}
          onSelectAll={handleSelectAllBusinesses}
          onClear={handleClearSelection}
          onConfirm={handleConfirmBusinessSelection}
          onClose={() => setShowBusinessModal(false)}
          totalAmount={amountToPay}
          getBusinessName={getBusinessName}
          getBusinessLevy={getBusinessLevy}
          partialMessage={partialMessage}
          isPartial={isPartial}
        />
      )}

      {/* PIN Modal */}
      <Modal visible={showPinModal} transparent animationType="fade" onRequestClose={handleCancelPayment}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Thibitisha Malipo</Text>
              {!isProcessingPayment && (
                <TouchableOpacity onPress={handleCancelPayment}>
                  <Icon name="close" size={24} color={colors.gray500} />
                </TouchableOpacity>
              )}
            </View>

            <View style={styles.modalContent}>
              <View style={styles.modalAmountCard}>
                <Text style={styles.modalAmountLabel}>Kiasi</Text>
                <Text style={styles.modalAmount}>{amountToPay?.toLocaleString()} TZS</Text>
                {mode === 'daily' && monthlyTotal && monthlyTotal > 0 && (
                  <Text style={styles.modalAmountSubtext}>Jumla ya Mwezi: {monthlyTotal?.toLocaleString()} TZS</Text>
                )}
              </View>
              
              <View style={styles.modalMethodCard}>
                <View style={styles.modalMethodLeft}>
                  {getSelectedMethodLogo() && <Image source={getSelectedMethodLogo()} style={styles.modalMethodLogo} resizeMode="contain" />}
                  <Text style={styles.modalMethodLabel}>Njia:</Text>
                </View>
                <Text style={styles.modalMethod}>{getSelectedMethodName()}</Text>
              </View>

              <Text style={styles.pinLabel}>Weka Namba Siri yako ya tarakimu 4 kuthibitisha malipo</Text>
              
              <View style={styles.pinDotsContainer}>
                {[0, 1, 2, 3].map((i) => (
                  <View key={i} style={[styles.pinDot, pin.length > i && styles.pinDotFilled]}>
                    <Text style={styles.pinDotText}>{pin.length > i ? '●' : '○'}</Text>
                  </View>
                ))}
              </View>

              {renderPinKeyboard()}
            </View>

            <View style={styles.modalFooter}>
              <TouchableOpacity style={[styles.modalButton, styles.modalButtonCancel]} onPress={handleCancelPayment}>
                <Text style={styles.modalButtonCancelText}>Ghairi</Text>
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
                <Text style={styles.modalButtonConfirmText}>Thibitisha</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default PaymentScreen;