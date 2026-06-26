import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StatusBar,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { styles } from './OtpVerificationScreen.style';
import { colors } from '../../config/colors';
import { useAuth } from '../../hooks/useAuth';
import { useLanguage } from '../../hooks/useLanguage';

const OtpVerificationScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { userId, identifier } = route.params || {};
  const { verifyOTP, resendOTP } = useAuth();
  const { t } = useLanguage();
  
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [isLoading, setIsLoading] = useState(false);
  const [timer, setTimer] = useState(60);
  const inputs = useRef([]);

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => setTimer(timer - 1), 1000);
      return () => clearInterval(interval);
    }
  }, [timer]);

  const performVerification = async (otpCode) => {
    setIsLoading(true);
    try {
      const data = await verifyOTP(userId, otpCode);
      
      if (data && data.success) {
        navigation.replace('TraderHome');
      } else {
        Alert.alert(
          t('error') || 'Error', 
          data?.error || t('invalid_otp') || 'Invalid verification code'
        );
      }
    } catch (error) {
      console.error('Verify OTP error:', error);
      Alert.alert(
        t('error') || 'Error', 
        t('network_error') || 'OTP verification failed. Please try again.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOTP = () => {
    const otpCode = otp.join('');
    
    if (otpCode.length !== 6) {
      Alert.alert(
        t('error') || 'Error', 
        t('enter_6_digit_otp') || 'Please enter the 6-digit verification code'
      );
      return;
    }
    
    performVerification(otpCode);
  };

  const handleResendOTP = async () => {
    if (timer > 0) return;
    
    setIsLoading(true);
    try {
      const data = await resendOTP(userId, 'login');
      if (data && data.success) {
        setTimer(60);
        Alert.alert(
          t('success') || 'Success', 
          t('otp_resent') || 'New verification code sent'
        );
      } else {
        Alert.alert(
          t('error') || 'Error', 
          data?.error || t('resend_failed') || 'Failed to resend code'
        );
      }
    } catch (error) {
      Alert.alert(
        t('error') || 'Error', 
        t('network_error') || 'OTP does not match. Please try again.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleOtpChange = (text, index) => {
    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);

    if (text && index < 5) {
      inputs.current[index + 1].focus();
    }
    
    const fullOtp = newOtp.join('');
    if (fullOtp.length === 6) {
      performVerification(fullOtp);
    }
  };

  const handleKeyPress = (e, index) => {
    if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
      inputs.current[index - 1].focus();
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.white} />
      
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <Icon name="arrow-left" size={24} color={colors.primary} />
      </TouchableOpacity>

      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <Icon name="shield-key" size={60} color={colors.secondary} />
        </View>

        <Text style={styles.title}>{t('verify_identity') || 'Verify Your Identity'}</Text>
        <Text style={styles.subtitle}>
          {t('enter_otp_sent_to') || 'Enter the 6-digit verification code sent to'} {identifier}
        </Text>

        <View style={styles.otpContainer}>
          {otp.map((digit, index) => (
            <TextInput
              key={index}
              ref={(ref) => (inputs.current[index] = ref)}
              style={styles.otpInput}
              value={digit}
              onChangeText={(text) => handleOtpChange(text, index)}
              onKeyPress={(e) => handleKeyPress(e, index)}
              keyboardType="numeric"
              maxLength={1}
              textAlign="center"
            />
          ))}
        </View>

        <TouchableOpacity
          style={styles.verifyButton}
          onPress={handleVerifyOTP}
          disabled={isLoading}
        >
          {isLoading ? (
            <ActivityIndicator color={colors.white} />
          ) : (
            <Text style={styles.verifyButtonText}>{t('verify') || 'Verify Code'}</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.resendContainer}
          onPress={handleResendOTP}
          disabled={timer > 0}
        >
          <Text style={styles.resendText}>
            {t('did_not_receive_code') || "Didn't receive code?"}{' '}
            <Text style={[styles.resendLink, timer > 0 && styles.disabled]}>
              {timer > 0 
                ? `${t('resend_in') || 'Resend in'} ${timer}s` 
                : (t('resend') || 'Resend')}
            </Text>
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default OtpVerificationScreen;