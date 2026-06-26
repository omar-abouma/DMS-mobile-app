import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  Alert,
  ImageBackground,
  ActivityIndicator,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { styles } from './ForgotPinScreen.style';
import { colors } from '../../config/colors';
import { useAuth } from '../../hooks/useAuth';
import { useLanguage } from '../../hooks/useLanguage';
import api from '../../config/api';

const ForgotPinScreen = ({ navigation }) => {
  const { forgotPin, resetPin } = useAuth();
  const { t } = useLanguage();
  
  const [step, setStep] = useState(1);
  const [identifier, setIdentifier] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [newPin, setNewPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [showNewPin, setShowNewPin] = useState(false);
  const [showConfirmPin, setShowConfirmPin] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [userId, setUserId] = useState(null);
  const inputs = useRef([]);

  // Step 1: Send OTP
  const handleSendOtp = async () => {
    if (!identifier.trim()) {
      Alert.alert(t('error') || 'Error', t('identifier_required') || 'Please enter your phone number or email');
      return;
    }

    setIsLoading(true);
    try {
      const data = await forgotPin(identifier);
      if (data.success) {
        setUserId(data.user_id);
        Alert.alert(t('info') || 'Info', t('otp_sent_description', { identifier }) || `Verification code sent to ${identifier}`, [
          { text: t('ok') || 'OK', onPress: () => setStep(2) }
        ]);
      } else {
        Alert.alert(t('error') || 'Error', data.error || t('user_not_found') || 'User not found');
      }
    } catch (error) {
      Alert.alert(t('error') || 'Error', t('network_error') || 'Network error. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // Step 2: Verify OTP
  const handleVerifyOtp = async () => {
    const otpCode = otp.join('');
    if (otpCode.length !== 6) {
      Alert.alert(t('error') || 'Error', t('enter_6_digit_otp') || 'Please enter the 6-digit verification code');
      return;
    }

    setIsLoading(true);
    try {
      const data = await api.auth.verifyOTP(userId, otpCode, 'reset_pin');
      if (data.success) {
        Alert.alert(t('success') || 'Success', t('otp_verified') || 'OTP verified successfully', [
          { text: t('ok') || 'OK', onPress: () => setStep(3) }
        ]);
      } else {
        Alert.alert(t('error') || 'Error', data.error || t('invalid_otp') || 'Invalid OTP');
      }
    } catch (error) {
      Alert.alert(t('error') || 'Error', t('network_error') || 'Network error. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // Step 3: Reset PIN
  const handleResetPin = async () => {
    if (!newPin) {
      Alert.alert(t('error') || 'Error', t('new_pin_required') || 'Please enter your new PIN');
      return;
    }
    if (newPin.length !== 4) {
      Alert.alert(t('error') || 'Error', t('pin_length_error') || 'PIN must be 4 digits');
      return;
    }
    if (newPin !== confirmPin) {
      Alert.alert(t('error') || 'Error', t('pin_mismatch') || 'PINs do not match');
      return;
    }

    setIsLoading(true);
    try {
      const data = await resetPin(userId, otp.join(''), newPin);
      if (data.success) {
        Alert.alert(t('success') || 'Success', t('pin_reset_success') || 'PIN reset successfully', [
          { text: t('ok') || 'OK', onPress: () => navigation.replace('Login') }
        ]);
      } else {
        Alert.alert(t('error') || 'Error', data.error || t('pin_reset_failed') || 'Failed to reset PIN');
      }
    } catch (error) {
      Alert.alert(t('error') || 'Error', t('network_error') || 'Network error. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // Resend OTP
  const handleResendOtp = async () => {
    setIsLoading(true);
    try {
      const data = await api.auth.resendOTP(userId, 'reset_pin');
      if (data.success) {
        Alert.alert(t('info') || 'Info', t('otp_resent') || 'New verification code sent');
      } else {
        Alert.alert(t('error') || 'Error', data.error || t('resend_failed') || 'Failed to resend code');
      }
    } catch (error) {
      Alert.alert(t('error') || 'Error', t('network_error') || 'Network error. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // OTP change handler (like OtpVerificationScreen)
  const handleOtpChange = (text, index) => {
    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);

    if (text && index < 5) {
      inputs.current[index + 1].focus();
    }
    
    const fullOtp = newOtp.join('');
    if (fullOtp.length === 6) {
      handleVerifyOtp();
    }
  };

  const handleOtpKeyPress = (e, index) => {
    if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
      inputs.current[index - 1].focus();
    }
  };

  // Step 1 UI
  const renderStep1 = () => (
    <>
      <View style={styles.iconContainer}>
        <Icon name="lock-reset" size={60} color={colors.secondary} />
      </View>
      <Text style={styles.title}>{t('forgot_pin_title') || 'Forgot PIN?'}</Text>
      <Text style={styles.subtitle}>
        {t('forgot_pin_subtitle') || 'Enter your registered phone number or email address to receive a verification code'}
      </Text>
      
      <View style={styles.inputContainer}>
        <View style={styles.inputWrapper}>
          <Icon name="account" size={20} color={colors.gray500} style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            placeholder={t('phone_or_email') || 'Phone number or email'}
            placeholderTextColor={colors.gray400}
            value={identifier}
            onChangeText={setIdentifier}
            autoCapitalize="none"
          />
        </View>
      </View>
      
      <TouchableOpacity
        style={styles.sendButton}
        onPress={handleSendOtp}
        disabled={isLoading}
      >
        {isLoading ? (
          <ActivityIndicator color={colors.white} />
        ) : (
          <Text style={styles.sendButtonText}>{t('send_verification_code') || 'Send Verification Code'}</Text>
        )}
      </TouchableOpacity>
    </>
  );

  // Step 2 UI - Like OtpVerificationScreen
  const renderStep2 = () => (
    <>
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
            onKeyPress={(e) => handleOtpKeyPress(e, index)}
            keyboardType="numeric"
            maxLength={1}
            textAlign="center"
          />
        ))}
      </View>
      
      <TouchableOpacity
        style={styles.sendButton}
        onPress={handleVerifyOtp}
        disabled={isLoading}
      >
        {isLoading ? (
          <ActivityIndicator color={colors.white} />
        ) : (
          <Text style={styles.sendButtonText}>{t('verify_code') || 'Verify Code'}</Text>
        )}
      </TouchableOpacity>
      
      <TouchableOpacity style={styles.resendContainer} onPress={handleResendOtp}>
        <Text style={styles.resendText}>
          {t('didnt_receive_code') || "Didn't receive code?"}{' '}
          <Text style={styles.resendLink}>{t('resend') || 'Resend'}</Text>
        </Text>
      </TouchableOpacity>
    </>
  );

  // Step 3 UI
  const renderStep3 = () => (
    <>
      <View style={styles.iconContainer}>
        <Icon name="lock-reset" size={60} color={colors.secondary} />
      </View>
      <Text style={styles.title}>{t('create_new_pin') || 'Create New PIN'}</Text>
      <Text style={styles.subtitle}>
        {t('enter_new_pin_subtitle') || 'Enter your new 4-digit PIN'}
      </Text>
      
      {/* New PIN */}
      <View style={styles.inputContainer}>
        <Text style={styles.inputLabel}>{t('new_pin') || 'New PIN'}</Text>
        <View style={styles.inputWrapper}>
          <Icon name="lock" size={20} color={colors.gray500} style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            placeholder={t('new_pin_placeholder') || 'Enter new 4-digit PIN'}
            placeholderTextColor={colors.gray400}
            value={newPin}
            onChangeText={setNewPin}
            secureTextEntry={!showNewPin}
            keyboardType="numeric"
            maxLength={4}
          />
          <TouchableOpacity onPress={() => setShowNewPin(!showNewPin)}>
            <Icon name={showNewPin ? 'eye-off' : 'eye'} size={20} color={colors.gray500} />
          </TouchableOpacity>
        </View>
      </View>
      
      {/* Confirm PIN */}
      <View style={styles.inputContainer}>
        <Text style={styles.inputLabel}>{t('confirm_pin') || 'Confirm PIN'}</Text>
        <View style={styles.inputWrapper}>
          <Icon name="lock-check" size={20} color={colors.gray500} style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            placeholder={t('confirm_pin_placeholder') || 'Confirm new PIN'}
            placeholderTextColor={colors.gray400}
            value={confirmPin}
            onChangeText={setConfirmPin}
            secureTextEntry={!showConfirmPin}
            keyboardType="numeric"
            maxLength={4}
          />
          <TouchableOpacity onPress={() => setShowConfirmPin(!showConfirmPin)}>
            <Icon name={showConfirmPin ? 'eye-off' : 'eye'} size={20} color={colors.gray500} />
          </TouchableOpacity>
        </View>
      </View>
      
      <TouchableOpacity
        style={styles.sendButton}
        onPress={handleResetPin}
        disabled={isLoading}
      >
        {isLoading ? (
          <ActivityIndicator color={colors.white} />
        ) : (
          <Text style={styles.sendButtonText}>{t('reset_pin') || 'Reset PIN'}</Text>
        )}
      </TouchableOpacity>
    </>
  );

  return (
    <ImageBackground
      source={require('../../assets/images/dms_logo.png')}
      style={styles.backgroundImage}
      imageStyle={styles.watermark}
      resizeMode="contain"
    >
      <View style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor={colors.white} />
        
        {/* Header with centered icon - Same as RegisterScreen */}
        <View style={styles.header}>
          {/* Back Button */}
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <Icon name="arrow-left" size={24} color={colors.white} />
          </TouchableOpacity>
          
          {/* Centered Reset Icon */}
          <View style={styles.headerIconContainer}>
            <Icon name="lock-reset" size={50} color={colors.white} />
          </View>
          
          <Text style={styles.headerTitle}>{t('reset_pin') || 'Reset PIN'}</Text>
          <Text style={styles.headerSubtitle}>
            {step === 1 && (t('step_1_of_3') || 'Step 1 of 3')}
            {step === 2 && (t('step_2_of_3') || 'Step 2 of 3')}
            {step === 3 && (t('step_3_of_3') || 'Step 3 of 3')}
          </Text>
        </View>

        <ScrollView 
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <View style={styles.formContainer}>
            {step === 1 && renderStep1()}
            {step === 2 && renderStep2()}
            {step === 3 && renderStep3()}
          </View>
        </ScrollView>
      </View>
    </ImageBackground>
  );
};

export default ForgotPinScreen;