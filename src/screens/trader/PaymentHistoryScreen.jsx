import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { styles } from './PaymentHistoryScreen.style';
import { colors } from '../../config/colors';
import Header from '../../components/common/Header';
import { useTrader } from '../../hooks/useTrader';
import { useLanguage } from '../../hooks/useLanguage';

const PaymentHistoryScreen = ({ navigation }) => {
  const { 
    payments, 
    getPaymentHistory,
    isLoading,
  } = useTrader();
  
  const { t } = useLanguage();
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    getPaymentHistory();
  }, [getPaymentHistory]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await getPaymentHistory();
    setRefreshing(false);
  }, [getPaymentHistory]);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'completed':
      case 'success':
        return colors.success;
      case 'pending':
        return colors.warning;
      case 'failed':
        return colors.error;
      default:
        return colors.gray500;
    }
  };

  const getStatusIcon = (status) => {
    switch (status?.toLowerCase()) {
      case 'completed':
      case 'success':
        return 'check-circle';
      case 'pending':
        return 'clock-outline';
      case 'failed':
        return 'close-circle';
      default:
        return 'help-circle';
    }
  };

  const getMethodIcon = (method) => {
    switch (method?.toLowerCase()) {
      case 'levypesa':
        return 'cash';
      case 'airtel':
        return 'sim';
      case 'mpesa':
        return 'cellphone';
      default:
        return 'bank-transfer';
    }
  };

  // Compact payment item - thinner design
  const renderPaymentItem = (item) => (
    <TouchableOpacity
      key={item.id}
      style={styles.paymentItem}
      onPress={() => navigation.navigate('Receipt', { receiptNumber: item.receipt_number })}
      activeOpacity={0.7}
    >
      {/* Left side - Method Icon */}
      <View style={styles.paymentIcon}>
        <Icon name={getMethodIcon(item.method)} size={20} color={colors.primary} />
      </View>

      {/* Center - Payment Info */}
      <View style={styles.paymentInfo}>
        <Text style={styles.paymentAmount}>{item.amount?.toLocaleString()} TZS</Text>
        <Text style={styles.paymentDate}>{formatDate(item.payment_date || item.date)}</Text>
        <Text style={styles.paymentReference}>{item.reference || item.receipt_number}</Text>
      </View>

      {/* Right side - Status Icon only (small) */}
      <View style={styles.paymentStatus}>
        <Icon 
          name={getStatusIcon(item.status)} 
          size={16} 
          color={getStatusColor(item.status)} 
        />
      </View>
    </TouchableOpacity>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <Icon name="receipt" size={60} color={colors.gray300} />
      <Text style={styles.emptyTitle}>{t('no_payments_yet') || 'No payments yet'}</Text>
      <Text style={styles.emptyText}>
        {t('no_payments_description') || 'You haven\'t made any payments yet'}
      </Text>
      <TouchableOpacity
        style={styles.makePaymentButton}
        onPress={() => navigation.navigate('Pay')}
      >
        <Icon name="cash" size={18} color={colors.white} />
        <Text style={styles.makePaymentText}>{t('make_payment') || 'Make Payment'}</Text>
      </TouchableOpacity>
    </View>
  );

  if (isLoading && payments.length === 0) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={styles.loadingText}>{t('loading_payments') || 'Loading payments...'}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Header title={t('payment_history') || 'Payment History'} showBack={true} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[colors.primary]} />
        }
      >
        {/* Banner - Like Payment Screen */}
        <View style={styles.bannerContainer}>
          <View style={styles.bannerIcon}>
            <Icon name="history" size={24} color={colors.primary} />
          </View>
          <View style={styles.bannerContent}>
            <Text style={styles.bannerTitle}>{t('view_payment_history') || 'View Your Payment History'}</Text>
            <Text style={styles.bannerSubtitle}>
              {t('payment_history_message') || 'Track all your levy payments in one place'}
            </Text>
          </View>
        </View>

        {/* Payment List */}
        {payments.length === 0 ? (
          renderEmptyState()
        ) : (
          <>
            <View style={styles.paymentListContainer}>
              {payments.map((item) => renderPaymentItem(item))}
            </View>
          </>
        )}
      </ScrollView>
    </View>
  );
};

export default PaymentHistoryScreen;