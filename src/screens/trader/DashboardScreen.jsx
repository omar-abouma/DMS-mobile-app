// src/screens/trader/DashboardScreen.jsx - COMPLETE WITH PARTIAL PAYMENT SUPPORT

import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  RefreshControl,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { styles } from './DashboardScreen.style';
import Header from '../../components/common/Header';
import PaymentBox from '../../components/trader/PaymentBox';
import QuickActionButton from '../../components/trader/QuickActionButton';
import TodayLevyCard from '../../components/trader/TodayLevyCard';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import AIAssistantCard from '../../components/ai/AIAssistantCard';
import { useAuth } from '../../hooks/useAuth';
import { useTrader } from '../../hooks/useTrader';
import { useLanguage } from '../../hooks/useLanguage';
import { colors } from '../../config/colors';

const DashboardScreen = ({ navigation }) => {
  const { user } = useAuth();
  const { 
    dashboardData, 
    fetchDashboard, 
    isLoading,
    hasPaidToday,
    checkTodayPayment,
    businesses,
    hasMultipleBusinesses,
    totalDailyLevy,
    selectedBusinessIds,
    fetchBusinesses,
    todayPaymentStatus,
    paymentStatusVersion, // ✅ FORCE RE-RENDER
  } = useTrader();
  const { t } = useLanguage();
  const [refreshing, setRefreshing] = useState(false);

  // ✅ Track payment status changes
  useEffect(() => {
    console.log('[Dashboard] Payment status version changed:', paymentStatusVersion);
    console.log('[Dashboard] hasPaidToday:', hasPaidToday);
    console.log('[Dashboard] todayPaymentStatus:', todayPaymentStatus);
  }, [paymentStatusVersion, hasPaidToday, todayPaymentStatus]);

  // ✅ Calculate payment status from todayPaymentStatus
  const isFullyPaid = todayPaymentStatus?.has_paid === true;
  const totalDueToday = todayPaymentStatus?.total_due_today || 0;
  const totalDailyLevyAll = todayPaymentStatus?.total_daily_levy || totalDailyLevy || 0;
  const isPartiallyPaid = !isFullyPaid && (todayPaymentStatus?.businesses_paid || 0) > 0;
  
  const paidCount = todayPaymentStatus?.businesses_paid || 0;
  const businessCount = businesses?.length || 0;
  const excusedCount = todayPaymentStatus?.businesses_excused || 0;
  const unpaidCount = todayPaymentStatus?.businesses_unpaid || (businessCount - paidCount - excusedCount);

  const loadDashboard = useCallback(async () => {
    console.log('[Dashboard] Loading dashboard...');
    await fetchDashboard();
    const status = await checkTodayPayment();
    console.log('[Dashboard] After checkTodayPayment:', status);
    await fetchBusinesses();
  }, [fetchDashboard, checkTodayPayment, fetchBusinesses]);

  useEffect(() => {
    loadDashboard();
    
    const unsubscribe = navigation.addListener('focus', () => {
      console.log('[Dashboard] Screen focused, reloading...');
      loadDashboard();
    });
    
    return unsubscribe;
  }, [loadDashboard, navigation]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await loadDashboard();
    setRefreshing(false);
  }, [loadDashboard]);

  const handlePay = () => {
    // ✅ Check if fully paid
    if (isFullyPaid) {
      Alert.alert(
        t('already_paid') || 'Already Paid',
        t('already_paid_message') || 'You have already paid your levy for today. Thank you!',
        [{ text: t('ok') || 'OK' }]
      );
      return;
    }
    
    if (!businesses || businesses.length === 0) {
      Alert.alert(
        'No Businesses',
        'You don\'t have any active businesses. Please contact authority.',
        [{ text: 'OK' }]
      );
      return;
    }
    
    // ✅ Calculate amount and selected businesses
    let amountToPay = totalDailyLevyAll;
    let selectedBusinessIdsToPass = selectedBusinessIds;
    
    // If partially paid, only show remaining amount and unpaid businesses
    if (isPartiallyPaid) {
      amountToPay = totalDueToday;
      const unpaidBusinesses = todayPaymentStatus?.businesses?.filter(
        b => !b.has_paid && !b.has_excuse
      ) || [];
      selectedBusinessIdsToPass = unpaidBusinesses.map(b => b.id);
    }
    
    navigation.navigate('Pay', { 
      recommendedAmount: amountToPay,
      mode: 'daily',
      phoneNumber: user?.phone_number,
      businesses: businesses,
      hasMultipleBusinesses: hasMultipleBusinesses,
      selectedBusinessIds: selectedBusinessIdsToPass,
      todayPaymentStatus: todayPaymentStatus,
      isPartiallyPaid: isPartiallyPaid,
      totalDueToday: totalDueToday,
    });
  };

  const handleAppeals = () => {
    navigation.navigate('AppealList');
  };

  const handleNews = () => {
    navigation.navigate('NewsList');
  };

  const handleIDCard = () => {
    navigation.navigate('IDCard');
  };

  const handleNotificationPress = () => {
    navigation.navigate('Notifications');
  };

  const handleAIChat = () => {
    navigation.navigate('AIAssistant');
  };

  const handleViewBusinesses = () => {
    navigation.navigate('BusinessDetails');
  };

  const traderName = user?.full_name?.split(' ')[0] || t('trader');
  const traderId = dashboardData?.trader?.id || user?.trader_id || 'DML-12345-26';
  const category = dashboardData?.trader?.category || 'A';
  const todayLevy = totalDailyLevyAll || dashboardData?.today_levy || 500;
  const categoryPercent = dashboardData?.trader?.category_percent || 1;
  const hasMultiple = hasMultipleBusinesses || businessCount > 1;

  if (isLoading && !dashboardData) {
    return <LoadingSpinner fullPage text={t('loading')} />;
  }

  return (
    <View style={styles.container}>
      <Header 
        title="DMS"
        showBack={false}
        showLanguage={true}
        showNotification={true}
        showLogout={true}
        onNotificationPress={handleNotificationPress}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[colors.primary]} />
        }
      >
        {/* Greeting Card - Business Badge on RIGHT SIDE */}
        <View style={styles.greetingCard}>
          <View style={styles.greetingRow}>
            <View>
              <Text style={styles.greetingText}>
                {t('hello')}, {traderName}! 👋
              </Text>
              <Text style={styles.traderIdText}>
                {t('trader_id')}: {traderId}
              </Text>
            </View>
            {/* Business Badge with status color */}
            {businessCount > 0 && (
              <View style={[
                styles.businessBadge,
                isFullyPaid && styles.businessBadgePaid,
                isPartiallyPaid && styles.businessBadgePartial,
                !isFullyPaid && !isPartiallyPaid && styles.businessBadgeUnpaid,
              ]}>
                <Icon 
                  name={
                    isFullyPaid ? "check-circle" : 
                    isPartiallyPaid ? "clock" : 
                    "store"
                  } 
                  size={14} 
                  color="#FFFFFF" 
                />
                <Text style={styles.businessBadgeText}>
                  {businessCount}
                </Text>
              </View>
            )}
          </View>
        </View>

        {/* Today Levy Card */}
        <TodayLevyCard 
          category={category}
          todayLevy={todayLevy}
          categoryPercent={categoryPercent}
          businessCount={businessCount}
          hasMultipleBusinesses={hasMultiple}
          businesses={businesses}
          paidCount={paidCount}
          excusedCount={excusedCount}
          unpaidCount={unpaidCount}
          isFullyPaid={isFullyPaid}
          isPartiallyPaid={isPartiallyPaid}
          totalDueToday={totalDueToday}
        />

        {/* Payment Box */}
        <View style={styles.paymentBoxContainer}>
          <PaymentBox 
            amount={isPartiallyPaid ? totalDueToday : todayLevy}
            onPress={handlePay}
            isLoading={false}
            isPaid={isFullyPaid}
            isPartial={isPartiallyPaid}
            partialMessage={isPartiallyPaid ? `${paidCount} of ${businessCount} businesses paid` : ''}
            showBusinessBadge={false}
          />
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActionsSection}>
          <Text style={styles.sectionTitle}>
            {t('quick_actions')}
          </Text>
          <View style={styles.quickActionsGrid}>
            <QuickActionButton
              icon="file-document-outline"
              label={t('appeals')}
              onPress={handleAppeals}
              color={colors.primary}
            />
            <QuickActionButton
              icon="newspaper-variant-outline"
              label={t('news')}
              onPress={handleNews}
              color={colors.secondary}
            />
            <QuickActionButton
              icon="card-account-details-outline"
              label={t('id_card')}
              onPress={handleIDCard}
              color={colors.success}
            />
            <QuickActionButton
              icon="store-outline"
              label={t('businesses') || 'Businesses'}
              onPress={handleViewBusinesses}
              color={colors.info || '#3B82F6'}
              badge={businessCount > 0 ? businessCount : null}
            />
          </View>
        </View>

        {/* AI Assistant Card */}
        <AIAssistantCard onPress={handleAIChat} />

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </View>
  );
};

export default DashboardScreen;