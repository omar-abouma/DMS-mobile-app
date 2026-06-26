import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { styles } from './DeclarationSuccessScreen.style';
import Button from '../../components/common/Button';
import { useLanguage } from '../../hooks/useLanguage';
import { colors } from '../../config/colors';

const DeclarationSuccessScreen = ({ navigation, route }) => {
  const { 
    month, 
    year, 
    monthlyLevy,
    dailyLevy,
    ruleApplied,
    paymentMode,
    daysInMonth,
  } = route.params || {};
  const { t } = useLanguage();

  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'];
  const monthName = monthNames[month - 1];

  // Calculate daily amount if needed
  const dailyAmount = Math.ceil(dailyLevy || (monthlyLevy / (daysInMonth || 30)));

  const handleGoToPayment = () => {
    // Use navigate to go to the Pay tab in bottom navigation
    navigation.navigate('Pay', { 
      recommendedAmount: monthlyLevy,
      mode: paymentMode,
      dailyAmount: paymentMode === 'daily' ? dailyAmount : null,
      daysInMonth: daysInMonth || 30
    });
  };

  const handleBackToHome = () => {
    // Go back to Home tab
    navigation.replace('TraderHome');
  };

  return (
    <View style={styles.container}>
      {/* Success Icon */}
      <View style={styles.iconContainer}>
        <Icon name="check-circle" size={80} color={colors.success} />
      </View>

      {/* Bilingual Success Message */}
      <Text style={styles.title}>
        {t('declaration_success') || 'Tangazo Limewasilishwa!'}
      </Text>
      <Text style={styles.subtitle}>
        {t('declaration_submitted_success') || 'Your monthly sales declaration has been submitted successfully.'}
      </Text>

      {/* Result Card */}
      <View style={styles.resultCard}>
        <Text style={styles.resultLabel}>
          {t('your_levy_for_month', { month: monthName, year }) || `Tozo yako kwa ${monthName} ${year}`}
        </Text>
        
        {/* ========== CRITICAL: Display based on payment mode ========== */}
        {paymentMode === 'daily' ? (
          <Text style={styles.resultAmount}>
            {dailyAmount.toLocaleString()} TZS{' '}
            <Text style={styles.everyDay}>{t('every_day') || 'kila siku'}</Text>
          </Text>
        ) : (
          <Text style={styles.resultAmount}>
            {monthlyLevy?.toLocaleString()} TZS
          </Text>
        )}
        {/* ============================================================= */}
        
        <View style={styles.divider} />
        
        {/* Instruction based on payment mode */}
        {paymentMode === 'daily' ? (
          <View style={styles.dailyInfo}>
            <Icon name="calendar-day" size={20} color={colors.secondary} />
            <Text style={styles.dailyText}>
              {t('you_will_pay_daily', { 
                amount: dailyAmount.toLocaleString(), 
                month: monthName, 
                year 
              }) || `Utalipa ${dailyAmount.toLocaleString()} TZS kila siku kwa ${monthName} ${year}`}
            </Text>
          </View>
        ) : (
          <View style={styles.monthlyInfo}>
            <Icon name="calendar-month" size={20} color={colors.secondary} />
            <Text style={styles.monthlyText}>
              {t('pay_once_before_end', { month: monthName, year }) || `Lipa mara moja kabla ya mwisho wa ${monthName} ${year}`}
            </Text>
          </View>
        )}
        
        {ruleApplied && (
          <View style={styles.ruleInfo}>
            <Text style={styles.ruleText}>
              {ruleApplied === 'percentage' 
                ? (t('based_on_percentage') || 'Kulingana na asilimia ya mauzo yako')
                : (t('based_on_minimum') || 'Kulingana na kiwango cha chini cha kila siku')}
            </Text>
          </View>
        )}
      </View>

      {/* Action Buttons */}
      <Button
        title={t('go_to_payment') || 'Enda Kulipa'}
        onPress={handleGoToPayment}
        fullWidth
        style={styles.payButton}
      />

      <TouchableOpacity onPress={handleBackToHome} style={styles.homeLink}>
        <Text style={styles.homeLinkText}>{t('back_to_home') || 'Rudi Nyumbani'}</Text>
      </TouchableOpacity>
    </View>
  );
};

export default DeclarationSuccessScreen;