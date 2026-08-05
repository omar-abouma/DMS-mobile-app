import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  Alert,
  ActivityIndicator,
  Image,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';
import { useAuth } from '../../hooks/useAuth';
import { useLanguage } from '../../hooks/useLanguage';
import { styles } from './LoginScreen.style';
import { colors } from '../../config/colors';

const LoginScreen = () => {
  const navigation = useNavigation();
  const { login } = useAuth();
  const { t } = useLanguage();
  const [identifier, setIdentifier] = useState('');
  const [pin, setPin] = useState('');
  const [showPin, setShowPin] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async () => {
    // Validate identifier
    if (!identifier.trim()) {
      Alert.alert(
        t('error') || 'Error', 
        t('please_enter_phone_or_email') || 'Please enter your phone number or email'
      );
      return;
    }
    
    // Validate PIN
    if (!pin.trim()) {
      Alert.alert(
        t('error') || 'Error', 
        t('please_enter_pin') || 'Please enter your PIN'
      );
      return;
    }
    
    // Validate PIN length
    if (pin.length !== 4) {
      Alert.alert(
        t('error') || 'Error', 
        t('pin_must_be_4_digits') || 'PIN must be 4 digits'
      );
      return;
    }
    
    setIsLoading(true);
    
    try {
      const data = await login(identifier, pin);
      
      console.log('Login response:', data);
      
      // Check if login was successful
      if (data && data.success) {
        if (data.requires_otp) {
          navigation.navigate('OtpVerification', {
            userId: data.user_id,
            identifier: identifier,
          });
        } else {
          // If no OTP required, navigate to main app
          navigation.navigate('MainApp');
        }
      } else {
        // Handle API-level errors (non-network errors)
        let errorMessage = data?.error || 
                          data?.message || 
                          t('invalid_credentials') || 
                          'Invalid credentials. Please try again.';
        
        Alert.alert(
          t('login_failed') || 'Login Failed', 
          errorMessage
        );
      }
    } catch (error) {
      console.error('Login error details:', error);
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
                            t('something_went_wrong') || 'Something went wrong. Please try again.';
        
        Alert.alert(
          t('login_failed') || 'Login Failed', 
          errorMessage
        );
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPin = () => {
    navigation.navigate('ForgotPin');
  };

  const handleRegister = () => {
    navigation.navigate('Register');
  };

  return (
    <ScrollView 
      style={styles.container} 
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.scrollContent}
    >
      <StatusBar barStyle="dark-content" backgroundColor={colors.white} />
      
      <View style={styles.header}>
        <Image
          source={require('../../assets/images/dms_logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.welcomeText}>{t('welcome_back') || 'Welcome Back!'}</Text>
        <Text style={styles.subtitle}>{t('login_to_account') || 'Login to your account'}</Text>
      </View>
      
      <View style={styles.formContainer}>
        {/* Phone/Email Input */}
        <View style={styles.inputContainer}>
          <Text style={styles.inputLabel}>{t('phone_or_email') || 'Phone Number or Email'}</Text>
          <View style={styles.inputWrapper}>
            <Icon name="account" size={20} color={colors.gray500} style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="0712XXXXXX or email@example.com"
              placeholderTextColor={colors.gray400}
              value={identifier}
              onChangeText={setIdentifier}
              keyboardType="default"
              autoCapitalize="none"
            />
          </View>
        </View>
        
        {/* PIN Input */}
        <View style={styles.inputContainer}>
          <Text style={styles.inputLabel}>{t('pin') || 'PIN'}</Text>
          <View style={styles.inputWrapper}>
            <Icon name="lock" size={20} color={colors.gray500} style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder={t('enter_4_digit_pin') || "Enter 4-digit PIN"}
              placeholderTextColor={colors.gray400}
              value={pin}
              onChangeText={setPin}
              secureTextEntry={!showPin}
              keyboardType="numeric"
              maxLength={4}
            />
            <TouchableOpacity onPress={() => setShowPin(!showPin)}>
              <Icon name={showPin ? 'eye-off' : 'eye'} size={20} color={colors.gray500} />
            </TouchableOpacity>
          </View>
        </View>
        
        {/* Login Button */}
        <TouchableOpacity 
          style={[styles.loginButton, isLoading && styles.loginButtonDisabled]} 
          onPress={handleLogin}
          disabled={isLoading}
        >
          {isLoading ? (
            <ActivityIndicator color={colors.white} />
          ) : (
            <Text style={styles.loginButtonText}>{t('login') || 'Login'}</Text>
          )}
        </TouchableOpacity>
        
        {/* Forgot PIN Link */}
        <TouchableOpacity style={styles.forgotContainer} onPress={handleForgotPin}>
          <Text style={styles.forgotText}>{t('forgot_pin') || 'Forgot PIN?'}</Text>
        </TouchableOpacity>
        
        {/* Register Link */}
        <View style={styles.registerContainer}>
          <Text style={styles.registerText}>{t('no_account') || "Don't have an account? "}</Text>
          <TouchableOpacity onPress={handleRegister}>
            <Text style={styles.registerLink}>{t('register_here') || 'Register Here'}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

export default LoginScreen;