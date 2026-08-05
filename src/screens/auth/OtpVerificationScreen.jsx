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
  const { userId, identifier, userType } = route.params || {};
  const { verifyOTP, resendOTP } = useAuth();
  const { t } = useLanguage();
  
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [isLoading, setIsLoading] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [timer, setTimer] = useState(60);
  const inputs = useRef([]);

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => setTimer(timer - 1), 1000);
      return () => clearInterval(interval);
    }
  }, [timer]);

  const performVerification = async (otpCode) => {
    if (!userId) {
      Alert.alert(
        t('error') || 'Error', 
        t('invalid_user') || 'Invalid user information. Please try again.'
      );
      return;
    }

    setIsLoading(true);
    try {
      const data = await verifyOTP(userId, otpCode);
      
      console.log('OTP Verification response:', data);
      
      if (data && data.success) {
        // Navigate based on user type or default to TraderHome
        if (userType === 'trader' || data.user_type === 'trader') {
          navigation.replace('TraderHome');
        } else {
          navigation.replace('MainApp');
        }
      } else {
        // Handle API-level errors
        let errorMessage = data?.error || 
                          data?.message || 
                          t('invalid_otp') || 
                          'Invalid verification code. Please try again.';
        
        Alert.alert(
          t('verification_failed') || 'Verification Failed', 
          errorMessage
        );
      }
    } catch (error) {
      console.error('Verify OTP error details:', error);
      console.error('Error status:', error.status);
      console.error('Error data:', error.data || error.response);
      
      // Check if it's a network error
      if (error.code === 'ERR_NETWORK' || 
          error.isNetworkError === true ||
          error.message === 'Network Error' || 
          error.message?.toLowerCase().includes('network') || 
          error.message?.toLowerCase().includes('connection') ||
          error.message?.toLowerCase().includes('failed to fetch') ||
          error.message?.toLowerCase().includes('timeout')) {
        Alert.alert(
          t('network_error') || 'Network Error', 
          t('please_check_connection') || 'Please check your connection and try again.'
        );
      } else {
        // Handle other errors (including authentication errors)
        const errorMessage = error.data?.error || 
                            error.data?.message || 
                            error.response?.error ||
                            error.response?.message ||
                            error.message || 
                            t('verification_failed') || 'OTP verification failed. Please try again.';
        
        Alert.alert(
          t('verification_failed') || 'Verification Failed', 
          errorMessage
        );
      }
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
    if (!userId) {
      Alert.alert(
        t('error') || 'Error', 
        t('invalid_user') || 'Invalid user information. Please try again.'
      );
      return;
    }
    
    setIsResending(true);
    try {
      const data = await resendOTP(userId, 'login');
      
      console.log('Resend OTP response:', data);
      
      if (data && data.success) {
        setTimer(60);
        Alert.alert(
          t('success') || 'Success', 
          t('otp_resent') || 'New verification code sent successfully!'
        );
      } else {
        let errorMessage = data?.error || 
                          data?.message || 
                          t('resend_failed') || 
                          'Failed to resend code. Please try again.';
        
        Alert.alert(
          t('error') || 'Error', 
          errorMessage
        );
      }
    } catch (error) {
      console.error('Resend OTP error details:', error);
      
      // Check if it's a network error
      if (error.code === 'ERR_NETWORK' || 
          error.isNetworkError === true ||
          error.message === 'Network Error' || 
          error.message?.toLowerCase().includes('network') || 
          error.message?.toLowerCase().includes('connection') ||
          error.message?.toLowerCase().includes('failed to fetch')) {
        Alert.alert(
          t('network_error') || 'Network Error', 
          t('please_check_connection') || 'Please check your connection and try again.'
        );
      } else {
        const errorMessage = error.data?.error || 
                            error.data?.message || 
                            error.response?.error ||
                            error.response?.message ||
                            error.message || 
                            t('resend_failed') || 'Failed to resend code. Please try again.';
        
        Alert.alert(
          t('error') || 'Error', 
          errorMessage
        );
      }
    } finally {
      setIsResending(false);
    }
  };

  const handleOtpChange = (text, index) => {
    // Only allow numeric input
    if (text && !/^\d$/.test(text)) {
      return;
    }
    
    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);

    // Auto-advance to next input
    if (text && index < 5) {
      inputs.current[index + 1].focus();
    }
    
    // Auto-submit when all digits are filled
    const fullOtp = newOtp.join('');
    if (fullOtp.length === 6 && !isLoading) {
      performVerification(fullOtp);
    }
  };

  const handleKeyPress = (e, index) => {
    // Handle backspace to go to previous input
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
          {t('enter_otp_sent_to') || 'Enter the 6-digit verification code sent to'} {'\n'}
          <Text style={styles.identifierText}>{identifier}</Text>
        </Text>

        <View style={styles.otpContainer}>
          {otp.map((digit, index) => (
            <TextInput
              key={index}
              ref={(ref) => (inputs.current[index] = ref)}
              style={[
                styles.otpInput,
                digit && styles.otpInputFilled,
                isLoading && styles.otpInputDisabled,
              ]}
              value={digit}
              onChangeText={(text) => handleOtpChange(text, index)}
              onKeyPress={(e) => handleKeyPress(e, index)}
              keyboardType="numeric"
              maxLength={1}
              textAlign="center"
              editable={!isLoading}
              selectTextOnFocus
            />
          ))}
        </View>

        <TouchableOpacity
          style={[styles.verifyButton, (isLoading || otp.join('').length !== 6) && styles.verifyButtonDisabled]}
          onPress={handleVerifyOTP}
          disabled={isLoading || otp.join('').length !== 6}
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
          disabled={timer > 0 || isResending}
        >
          <Text style={styles.resendText}>
            {t('did_not_receive_code') || "Didn't receive code?"}{' '}
            <Text style={[
              styles.resendLink, 
              (timer > 0 || isResending) && styles.resendLinkDisabled
            ]}>
              {isResending ? (
                'Sending...'
              ) : timer > 0 ? (
                `${t('resend_in') || 'Resend in'} ${timer}s`
              ) : (
                t('resend') || 'Resend'
              )}
            </Text>
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default OtpVerificationScreen;