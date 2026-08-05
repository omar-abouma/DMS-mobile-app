import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  RefreshControl,
  Alert,
} from 'react-native';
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
  } = useTrader();
  const { t } = useLanguage();
  const [refreshing, setRefreshing] = useState(false);

  const loadDashboard = useCallback(async () => {
    await fetchDashboard();
    await checkTodayPayment();
  }, [fetchDashboard, checkTodayPayment]);

  useEffect(() => {
    loadDashboard();
    
    // Refresh when screen comes into focus (after payment)
    const unsubscribe = navigation.addListener('focus', () => {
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
    // If already paid today, show message
    if (hasPaidToday) {
      Alert.alert(
        t('already_paid') || 'Already Paid',
        t('already_paid_message') || 'You have already paid your levy for today. Thank you!',
        [{ text: t('ok') || 'OK' }]
      );
      return;
    }
    
    const recommendedAmount = dashboardData?.today_levy || 500;
    navigation.navigate('Pay', { 
      recommendedAmount, 
      mode: 'daily',
      phoneNumber: user?.phone_number 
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

  if (isLoading && !dashboardData) {
    return <LoadingSpinner fullPage text={t('loading')} />;
  }

  const traderName = user?.full_name?.split(' ')[0] || t('trader');
  const traderId = dashboardData?.trader?.id || user?.trader_id || 'DML-12345-26';
  const category = dashboardData?.trader?.category || 'A';
  const todayLevy = dashboardData?.today_levy || 500;
  const categoryPercent = dashboardData?.trader?.category_percent || 1;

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
        {/* Greeting Card */}
        <View style={styles.greetingCard}>
          <View>
            <Text style={styles.greetingText}>
              {t('hello')}, {traderName}! 👋
            </Text>
            <Text style={styles.traderIdText}>
              {t('trader_id')}: {traderId}
            </Text>
          </View>
        </View>

        {/* Today Levy Card */}
        <TodayLevyCard 
          category={category}
          todayLevy={todayLevy}
          categoryPercent={categoryPercent}
        />

        {/* Payment Box - With margin top only */}
        <View style={styles.paymentBoxContainer}>
          <PaymentBox 
            amount={todayLevy}
            onPress={handlePay}
            isLoading={false}
            isPaid={hasPaidToday}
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
          </View>
        </View>

        {/* AI Assistant Card */}
        <AIAssistantCard onPress={handleAIChat} />

        {/* Bottom Spacer */}
        <View style={styles.bottomSpacer} />
      </ScrollView>
    </View>
  );
};

export default DashboardScreen;