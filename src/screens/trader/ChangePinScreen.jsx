// src/screens/trader/ChangePinScreen.jsx

import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { styles } from './ChangePinScreen.style';
import Header from '../../components/common/Header';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import { useLanguage } from '../../hooks/useLanguage';
import { colors } from '../../config/colors';
import api from '../../config/api';

const ChangePinScreen = ({ navigation }) => {
  const { t } = useLanguage();
  
  const [currentPin, setCurrentPin] = useState('');
  const [newPin, setNewPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    
    if (!currentPin) {
      newErrors.currentPin = t('current_pin_required');
    } else if (currentPin.length !== 4) {
      newErrors.currentPin = t('pin_length_error');
    } else if (!/^\d{4}$/.test(currentPin)) {
      newErrors.currentPin = t('pin_digit_error');
    }
    
    if (!newPin) {
      newErrors.newPin = t('new_pin_required');
    } else if (newPin.length !== 4) {
      newErrors.newPin = t('pin_length_error');
    } else if (!/^\d{4}$/.test(newPin)) {
      newErrors.newPin = t('pin_digit_error');
    }
    
    if (!confirmPin) {
      newErrors.confirmPin = t('confirm_pin_required');
    } else if (newPin !== confirmPin) {
      newErrors.confirmPin = t('pin_mismatch');
    }
    
    if (currentPin && newPin && currentPin === newPin && currentPin.length === 4) {
      newErrors.newPin = t('pin_same_as_current');
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChangePin = async () => {
    if (!validateForm()) return;
    
    setIsLoading(true);
    try {
      const response = await api.post('/trader/change-pin/', {
        current_pin: currentPin,
        new_pin: newPin,
        confirm_pin: confirmPin,
      });
      
      console.log('✅ PIN Change Response:', response.data);
      
      if (response.data.success) {
        Alert.alert(
          t('success'), 
          t('pin_changed'), 
          [
            { 
              text: t('ok'), 
              onPress: () => {
                // Clear form
                setCurrentPin('');
                setNewPin('');
                setConfirmPin('');
                navigation.goBack();
              }
            }
          ]
        );
      } else {
        // Handle field-specific errors
        const errorMsg = response.data.error || t('pin_change_failed');
        const field = response.data.field;
        
        if (field === 'current_pin') {
          setErrors({ ...errors, currentPin: errorMsg });
        } else if (field === 'new_pin') {
          setErrors({ ...errors, newPin: errorMsg });
        } else if (field === 'confirm_pin') {
          setErrors({ ...errors, confirmPin: errorMsg });
        } else {
          Alert.alert(t('error'), errorMsg);
        }
      }
    } catch (error) {
      console.error('❌ PIN Change Error:', error);
      
      // Handle different error types
      if (error.response) {
        // Server responded with error
        const data = error.response.data;
        if (data.field && data.error) {
          setErrors({ ...errors, [data.field]: data.error });
        } else {
          Alert.alert(t('error'), data.error || t('pin_change_failed'));
        }
      } else if (error.request) {
        // Request made but no response
        Alert.alert(t('error'), t('network_error'));
      } else {
        // Other errors
        Alert.alert(t('error'), t('pin_change_failed'));
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Header title={t('change_pin')} showBack={true} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.infoCard}>
          <Icon name="lock-outline" size={40} color={colors.primary} />
          <Text style={styles.infoTitle}>{t('change_pin_title')}</Text>
          <Text style={styles.infoText}>
            {t('change_pin_instruction')}
          </Text>
        </View>

        <View style={styles.formContainer}>
          <Input
            label={t('current_pin')}
            placeholder={t('current_pin_placeholder')}
            value={currentPin}
            onChangeText={setCurrentPin}
            secureTextEntry
            keyboardType="numeric"
            maxLength={4}
            error={errors.currentPin}
            leftIcon="lock"
          />

          <Input
            label={t('new_pin')}
            placeholder={t('new_pin_placeholder')}
            value={newPin}
            onChangeText={setNewPin}
            secureTextEntry
            keyboardType="numeric"
            maxLength={4}
            error={errors.newPin}
            leftIcon="lock-plus"
          />

          <Input
            label={t('confirm_new_pin')}
            placeholder={t('confirm_pin_placeholder')}
            value={confirmPin}
            onChangeText={setConfirmPin}
            secureTextEntry
            keyboardType="numeric"
            maxLength={4}
            error={errors.confirmPin}
            leftIcon="lock-check"
          />

          <Button
            title={t('change_pin')}
            onPress={handleChangePin}
            loading={isLoading}
            fullWidth
            style={styles.changeButton}
          />
        </View>
      </ScrollView>
    </View>
  );
};

export default ChangePinScreen;