import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { styles } from './DeclarationScreen.style';
import Header from '../../components/common/Header';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import { useTrader } from '../../hooks/useTrader';
import { useAuth } from '../../hooks/useAuth';
import { useLanguage } from '../../hooks/useLanguage';
import { colors } from '../../config/colors';

const DeclarationScreen = ({ navigation }) => {
  const { submitDeclaration, getCurrentDeclaration } = useTrader();
  const { user } = useAuth();
  const { t } = useLanguage();
  
  const [declaredSales, setDeclaredSales] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hasDeclared, setHasDeclared] = useState(false);
  const [existingDeclaration, setExistingDeclaration] = useState(null);
  const [errors, setErrors] = useState({});
  const [paymentMode, setPaymentMode] = useState(user?.payment_mode || 'daily');

  const currentDate = new Date();
  const currentMonth = currentDate.toLocaleString(
    t('language_code') === 'sw' ? 'sw' : 'default', 
    { month: 'long' }
  );
  const currentYear = currentDate.getFullYear();
  const daysInMonth = new Date(currentYear, currentDate.getMonth() + 1, 0).getDate();

  const checkExistingDeclaration = useCallback(async () => {
    try {
      const data = await getCurrentDeclaration();
      if (data && data.has_declared) {
        setHasDeclared(true);
        setExistingDeclaration(data);
        if (data.payment_mode) {
          setPaymentMode(data.payment_mode);
        }
      }
    } catch (error) {
      console.error('Check declaration error:', error);
    }
  }, [getCurrentDeclaration]);

  useEffect(() => {
    checkExistingDeclaration();
  }, [checkExistingDeclaration]);

  const validateForm = () => {
    const newErrors = {};
    
    if (!declaredSales) {
      newErrors.declaredSales = t('enter_sales_amount');
    } else if (isNaN(declaredSales) || Number(declaredSales) <= 0) {
      newErrors.declaredSales = t('valid_amount_required');
    } else if (Number(declaredSales) < 1000) {
      newErrors.declaredSales = t('min_sales_amount');
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    try {
      const response = await submitDeclaration(
        currentDate.getMonth() + 1,
        currentYear,
        Number(declaredSales),
        daysInMonth
      );
      
      if (response.success) {
        navigation.navigate('DeclarationSuccess', {
          month: currentDate.getMonth() + 1,
          year: currentYear,
          declaredSales: Number(declaredSales),
          monthlyLevy: response.calculated_levy,
          dailyLevy: response.daily_levy || (response.calculated_levy / daysInMonth),
          ruleApplied: response.rule_applied,
          paymentMode: user?.payment_mode || 'daily',
          daysInMonth: daysInMonth,
        });
      } else {
        // ========== FIX: Show Alert instead of generic error ==========
        // Check if error message indicates already declared
        if (response.error && (
          response.error.toLowerCase().includes('already exists') ||
          response.error.toLowerCase().includes('already declared')
        )) {
          Alert.alert(
            t('already_declared') || 'Already Declared',
            t('declaration_exists_message') || `You have already submitted a declaration for ${currentMonth} ${currentYear}.`,
            [
              { 
                text: t('view_declaration') || 'View Declaration', 
                onPress: () => {
                  // Refresh to show existing declaration
                  checkExistingDeclaration();
                } 
              },
              { text: t('ok') || 'OK', style: 'cancel' }
            ]
          );
        } else {
          Alert.alert(t('error') || 'Error', response.error || t('declaration_failed'));
        }
        // ===============================================================
      }
    } catch (error) {
      // Check if error response indicates already declared
      if (error.response?.data?.error && (
        error.response.data.error.toLowerCase().includes('already exists') ||
        error.response.data.error.toLowerCase().includes('already declared')
      )) {
        Alert.alert(
          t('already_declared') || 'Already Declared',
          t('declaration_exists_message') || `You have already submitted a declaration for ${currentMonth} ${currentYear}.`,
          [
            { 
              text: t('view_declaration') || 'View Declaration', 
              onPress: () => {
                checkExistingDeclaration();
              } 
            },
            { text: t('ok') || 'OK', style: 'cancel' }
          ]
        );
      } else {
        Alert.alert(t('error') || 'Error', t('network_error'));
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  // Format existing declaration display based on payment mode
  const getExistingLevyDisplay = () => {
    if (!existingDeclaration) return '';
    
    if (paymentMode === 'daily') {
      const dailyAmount = existingDeclaration.calculated_levy / 30;
      return `${Math.ceil(dailyAmount).toLocaleString()} TZS ${t('every_day') || 'every day'}`;
    } else {
      return `${existingDeclaration.calculated_levy?.toLocaleString()} TZS`;
    }
  };

  // Get existing declaration status color
  const getExistingStatusColor = () => {
    if (existingDeclaration?.payment_status === 'paid' || existingDeclaration?.payment_status === 'completed') {
      return colors.success;
    } else if (existingDeclaration?.payment_status === 'partial') {
      return colors.warning;
    } else if (existingDeclaration?.payment_status === 'overdue') {
      return colors.error;
    }
    return colors.warning;
  };

  const getExistingStatusText = () => {
    if (existingDeclaration?.payment_status === 'paid' || existingDeclaration?.payment_status === 'completed') {
      return `${t('paid') || 'Paid'} ✓`;
    } else if (existingDeclaration?.payment_status === 'partial') {
      const daysPaid = existingDeclaration.days_paid || 0;
      const totalDays = existingDeclaration.days_in_month || 30;
      return `${t('partial') || 'Partial'} (${daysPaid}/${totalDays} ${t('days') || 'days'})`;
    } else if (existingDeclaration?.payment_status === 'overdue') {
      return `${t('overdue') || 'Overdue'} ⚠️`;
    }
    return t('pending') || 'Pending';
  };

  // If already declared, show the info screen
  if (hasDeclared && existingDeclaration) {
    return (
      <View style={styles.container}>
        <Header title={t('declare_sales') || 'Declare Sales'} showBack={true} />
        
        {/* Banner - Already Declared */}
        <View style={styles.bannerContainer}>
          <View style={styles.bannerIcon}>
            <Icon name="file-document" size={24} color={colors.primary} />
          </View>
          <View style={styles.bannerContent}>
            <Text style={styles.bannerTitle}>{t('already_declared') || 'Already Declared'}</Text>
            <Text style={styles.bannerSubtitle}>
              {t('already_declared_for_month', { month: currentMonth, year: currentYear }) || `You have already declared for ${currentMonth} ${currentYear}`}
            </Text>
          </View>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <View style={styles.content}>
            <View style={styles.declaredInfoCard}>
              <View style={styles.declaredInfoRow}>
                <Text style={styles.declaredInfoLabel}>{t('sales_amount') || 'Sales Amount'}:</Text>
                <Text style={styles.declaredInfoValue}>
                  {existingDeclaration.declared_sales?.toLocaleString()} TZS
                </Text>
              </View>
              <View style={styles.declaredInfoRow}>
                <Text style={styles.declaredInfoLabel}>{t('levy_due') || 'Levy Due'}:</Text>
                <Text style={styles.declaredInfoValue}>
                  {getExistingLevyDisplay()}
                </Text>
              </View>
              {paymentMode === 'daily' && existingDeclaration.days_paid !== undefined && (
                <View style={styles.progressSection}>
                  <Text style={styles.progressLabel}>
                    {t('payment_progress') || 'Payment Progress'}:
                  </Text>
                  <View style={styles.progressBarContainer}>
                    <View 
                      style={[
                        styles.progressBar, 
                        { 
                          width: `${existingDeclaration.completion_percentage || 0}%`,
                          backgroundColor: colors.success 
                        }
                      ]} 
                    />
                  </View>
                  <Text style={styles.progressText}>
                    {existingDeclaration.days_paid || 0} / {existingDeclaration.days_in_month || 30} {t('days_paid') || 'days paid'}
                  </Text>
                </View>
              )}
              <View style={styles.declaredInfoRow}>
                <Text style={styles.declaredInfoLabel}>{t('payment_status') || 'Payment Status'}:</Text>
                <Text style={[
                  styles.declaredInfoValue,
                  { color: getExistingStatusColor() }
                ]}>
                  {getExistingStatusText()}
                </Text>
              </View>
            </View>
            <Button
              title={t('go_to_payment') || 'Go to Payment'}
              onPress={() => navigation.navigate('Pay')}
              fullWidth
              style={styles.goToPayButton}
            />
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backLink}>
              <Text style={styles.backLinkText}>← {t('back_to_dashboard') || 'Back to Dashboard'}</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Header title={t('declare_sales') || 'Declare Your Monthly Sales'} showBack={true} />
      
      {/* Banner */}
      <View style={styles.bannerContainer}>
        <View style={styles.bannerIcon}>
          <Icon name="file-document" size={24} color={colors.primary} />
        </View>
        <View style={styles.bannerContent}>
          <Text style={styles.bannerTitle}>{t('declare_your_sales') || 'Declare Your Monthly Sales'}</Text>
          <Text style={styles.bannerSubtitle}>
            {t('declare_message') || 'Submit your monthly sales to calculate your levy'}
          </Text>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.content}>
          {/* Month Info Card */}
          <View style={styles.monthCard}>
            <Icon name="calendar-month" size={32} color={colors.primary} />
            <Text style={styles.monthText}>{currentMonth} {currentYear}</Text>
            <Text style={styles.daysText}>
              {daysInMonth} {t('days_in_month') || 'days'}
            </Text>
            <View style={styles.paymentModeBadge}>
              <Text style={styles.paymentModeText}>
                {paymentMode === 'daily' ? (t('daily_payment') || 'Daily Payment') : (t('monthly_payment') || 'Monthly Payment')}
              </Text>
            </View>
          </View>

          {/* Sales Input */}
          <View style={styles.inputSection}>
            <Text style={styles.sectionLabel}>
              {t('enter_sales_label') || 'Enter your total sales for this month'}
            </Text>
            <Input
              placeholder={t('sales_placeholder') || 'e.g., 150000'}
              value={declaredSales}
              onChangeText={setDeclaredSales}
              keyboardType="numeric"
              error={errors.declaredSales}
              leftIcon="cash"
            />
          </View>

          {/* Submit Button */}
          <Button
            title={t('submit_declaration') || 'Submit Declaration'}
            onPress={handleSubmit}
            loading={isSubmitting}
            fullWidth
            style={styles.submitButton}
          />
        </View>
      </ScrollView>
    </View>
  );
};

export default DeclarationScreen;