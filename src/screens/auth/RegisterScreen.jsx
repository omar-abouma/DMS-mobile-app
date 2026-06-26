import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  Alert,
  ImageBackground,
  Image,
  ActivityIndicator,
  Platform,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { launchImageLibrary } from 'react-native-image-picker';
import { useAuth } from '../../hooks/useAuth';
import { useLanguage } from '../../hooks/useLanguage';
import { styles } from './RegisterScreen.style';
import { colors } from '../../config/colors';
import { isValidPhone, isValidEmail } from '../../utils/validators';

const RegisterScreen = ({ navigation }) => {
  const { register } = useAuth();
  const { t } = useLanguage();
  
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [email, setEmail] = useState('');
  const [businessType, setBusinessType] = useState('');
  const [physicalSetup, setPhysicalSetup] = useState('');
  const [estimatedSales, setEstimatedSales] = useState('');
  const [location, setLocation] = useState('');
  const [pin, setPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  
  const [photo, setPhoto] = useState(null);
  const [photoError, setPhotoError] = useState(null);
  const [showBusinessDropdown, setShowBusinessDropdown] = useState(false);
  const [showSetupDropdown, setShowSetupDropdown] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [errors, setErrors] = useState({});

  // Options with correct values for backend
  const businessTypeOptions = [
    { value: 'machiga', label: 'Machiga (Mobile Vendor)' },
    { value: 'market_stall', label: 'Market Stall' },
    { value: 'food_vendor', label: 'Food Vendor' },
    { value: 'other', label: 'Other' },
  ];

  const physicalSetupOptions = [
    { value: 'makeshift', label: 'Makeshift/Street' },
    { value: 'market_stall', label: 'Market Stall' },
    { value: 'permanent', label: 'Permanent Shop' },
  ];

  const handlePhotoUpload = () => {
    const options = {
      mediaType: 'photo',
      quality: 0.5,
      maxWidth: 800,
      maxHeight: 800,
      includeBase64: false,
      selectionLimit: 1,
    };

    launchImageLibrary(options, (response) => {
      if (response.didCancel) {
        console.log('User cancelled image picker');
        setPhotoError(null);
      } else if (response.error) {
        console.log('ImagePicker Error: ', response.error);
        setPhotoError('Failed to pick image');
        Alert.alert('Error', 'Failed to select photo. Please try again.');
      } else if (response.assets && response.assets[0]) {
        const selectedPhoto = response.assets[0];
        
        if (selectedPhoto.fileSize && selectedPhoto.fileSize > 2 * 1024 * 1024) {
          Alert.alert('Error', 'Photo size should be less than 2MB');
          setPhotoError('Photo too large (max 2MB)');
          return;
        }
        
        setPhoto(selectedPhoto);
        setPhotoError(null);
        console.log('Photo selected:', {
          uri: selectedPhoto.uri,
          type: selectedPhoto.type,
          fileName: selectedPhoto.fileName,
          fileSize: selectedPhoto.fileSize,
        });
      }
    });
  };

  // FIXED: Corrected handleChange function with proper syntax
  const handleChange = (field, value) => {
    switch (field) {
      case 'full_name':
        setFullName(value);
        break;
      case 'phone_number':
        setPhoneNumber(value);
        break;
      case 'email':
        setEmail(value);
        break;
      case 'estimated_sales':
        setEstimatedSales(value);
        break;
      case 'location':
        setLocation(value);
        break;
      case 'pin':
        setPin(value);
        break;
      case 'confirm_pin':
        setConfirmPin(value);
        break;
      default:
        break;
    }
    if (errors[field]) {
      setErrors({ ...errors, [field]: null });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!fullName.trim()) {
      newErrors.full_name = t('full_name_required') || 'Full name is required';
    }
    if (!phoneNumber.trim()) {
      newErrors.phone_number = t('phone_required') || 'Phone number is required';
    } else if (!isValidPhone(phoneNumber)) {
      newErrors.phone_number = t('invalid_phone') || 'Invalid phone number';
    }
    if (email && !isValidEmail(email)) {
      newErrors.email = t('invalid_email') || 'Invalid email address';
    }
    if (!businessType) {
      newErrors.business_type = t('business_type_required') || 'Business type is required';
    }
    if (!physicalSetup) {
      newErrors.physical_setup = t('physical_setup_required') || 'Physical setup is required';
    }
    if (!estimatedSales) {
      newErrors.estimated_sales = t('estimated_sales_required') || 'Estimated sales is required';
    } else if (isNaN(estimatedSales) || Number(estimatedSales) <= 0) {
      newErrors.estimated_sales = t('invalid_amount') || 'Invalid amount';
    }
    if (!location.trim()) {
      newErrors.location = t('location_required') || 'Location is required';
    }
    if (!pin) {
      newErrors.pin = t('pin_required') || 'PIN is required';
    } else if (pin.length !== 4) {
      newErrors.pin = t('pin_length_error') || 'PIN must be 4 digits';
    }
    if (pin !== confirmPin) {
      newErrors.confirm_pin = t('pin_mismatch') || 'PINs do not match';
    }
    if (!agreeTerms) {
      newErrors.terms = t('terms_required') || 'You must agree to the terms';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const selectBusinessType = (item) => {
    setBusinessType(item.value);
    setShowBusinessDropdown(false);
  };

  const selectPhysicalSetup = (item) => {
    setPhysicalSetup(item.value);
    setShowSetupDropdown(false);
  };

  const handleRegister = async () => {
    if (!validateForm()) return;

    setIsLoading(true);
    
    try {
      const formData = new FormData();
      formData.append('full_name', fullName);
      formData.append('phone_number', phoneNumber);
      formData.append('email', email || '');
      formData.append('business_type', businessType);
      formData.append('physical_setup', physicalSetup);
      formData.append('estimated_sales', estimatedSales);
      formData.append('location', location);
      formData.append('pin', pin);
      formData.append('confirm_pin', confirmPin);
      
      if (photo) {
        const uriParts = photo.uri.split('.');
        const fileType = uriParts[uriParts.length - 1];
        
        formData.append('photo', {
          uri: Platform.OS === 'ios' ? photo.uri.replace('file://', '') : photo.uri,
          type: photo.type || `image/${fileType}`,
          name: photo.fileName || `photo_${Date.now()}.${fileType}`,
        });
      }
      
      console.log('Sending registration with formData');
      console.log('Photo included:', !!photo);
      
      const response = await register(formData);
      
      if (response.success) {
        Alert.alert(
          t('registration_success') || 'Registration Successful',
          t('registration_success_message') || 'Your account has been created successfully!',
          [{ 
            text: t('ok') || 'OK', 
            onPress: () => navigation.replace('OtpVerification', { 
              userId: response.user_id, 
              identifier: phoneNumber 
            })
          }]
        );
      } else {
        let errorMessage = t('registration_failed') || 'Registration failed';
        if (response.errors) {
          const firstErrorKey = Object.keys(response.errors)[0];
          if (firstErrorKey && response.errors[firstErrorKey] && response.errors[firstErrorKey][0]) {
            errorMessage = response.errors[firstErrorKey][0];
          }
        }
        Alert.alert(t('error') || 'Error', errorMessage);
      }
    } catch (error) {
      console.error('Registration error:', error);
      Alert.alert(t('error') || 'Error', t('network_error') || 'Network error. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ImageBackground
      source={require('../../assets/images/dms_logo.png')}
      style={styles.backgroundImage}
      imageStyle={styles.watermark}
      resizeMode="contain"
    >
      <View style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor={colors.white} />
        
        {/* Header with centered register icon */}
        <View style={styles.header}>
          {/* Back Button */}
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <Icon name="arrow-left" size={24} color={colors.white} />
          </TouchableOpacity>
          
          {/* Centered Register Icon */}
          <View style={styles.headerIconContainer}>
            <Icon name="account-plus" size={50} color={colors.white} />
          </View>
          
          <Text style={styles.headerTitle}>{t('create_account') || 'Create Account'}</Text>
          <Text style={styles.headerSubtitle}>{t('register_as_trader') || 'Register as a small trader'}</Text>
        </View>

        <ScrollView 
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <View style={styles.formContainer}>
            
            {/* Photo Upload */}
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>{t('profile_photo') || 'Profile Photo'} *</Text>
              <TouchableOpacity style={styles.photoContainer} onPress={handlePhotoUpload}>
                {photo ? (
                  <Image source={{ uri: photo.uri }} style={styles.photoPreview} />
                ) : (
                  <View style={styles.photoPlaceholder}>
                    <Icon name="camera" size={32} color={colors.gray500} />
                    <Text style={styles.photoText}>{t('add_photo') || 'Add Photo'}</Text>
                  </View>
                )}
              </TouchableOpacity>
              {errors.photo && <Text style={styles.errorText}>{errors.photo}</Text>}
              {photoError && <Text style={styles.errorText}>{photoError}</Text>}
            </View>

            {/* Full Name */}
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>{t('full_name') || 'Full Name'} *</Text>
              <View style={styles.inputWrapper}>
                <Icon name="account" size={20} color={colors.gray500} style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder={t('enter_full_name') || 'Enter your full name'}
                  placeholderTextColor={colors.gray400}
                  value={fullName}
                  onChangeText={(value) => handleChange('full_name', value)}
                />
              </View>
              {errors.full_name && <Text style={styles.errorText}>{errors.full_name}</Text>}
            </View>

            {/* Phone Number */}
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>{t('phone_number') || 'Phone Number'} *</Text>
              <View style={styles.inputWrapper}>
                <Icon name="phone" size={20} color={colors.gray500} style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="0712XXXXXX"
                  placeholderTextColor={colors.gray400}
                  value={phoneNumber}
                  onChangeText={(value) => handleChange('phone_number', value)}
                  keyboardType="phone-pad"
                />
              </View>
              {errors.phone_number && <Text style={styles.errorText}>{errors.phone_number}</Text>}
            </View>

            {/* Email (Optional) */}
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>{t('email_optional') || 'Email Address'}</Text>
              <View style={styles.inputWrapper}>
                <Icon name="email" size={20} color={colors.gray500} style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="example@email.com"
                  placeholderTextColor={colors.gray400}
                  value={email}
                  onChangeText={(value) => handleChange('email', value)}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>
              {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}
            </View>

            {/* Business Type Dropdown */}
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>{t('business_type') || 'Business Type'} *</Text>
              <TouchableOpacity 
                style={styles.inputWrapper} 
                onPress={() => setShowBusinessDropdown(!showBusinessDropdown)}
              >
                <Icon name="store" size={20} color={colors.gray500} style={styles.inputIcon} />
                <Text style={[styles.input, businessType ? styles.inputText : styles.placeholderText]}>
                  {businessType 
                    ? businessTypeOptions.find(opt => opt.value === businessType)?.label 
                    : (t('select_business_type') || 'Select business type')}
                </Text>
                <Icon name={showBusinessDropdown ? "chevron-up" : "chevron-down"} size={20} color={colors.gray500} />
              </TouchableOpacity>
              
              {showBusinessDropdown && (
                <View style={styles.dropdown}>
                  {businessTypeOptions.map((item, index) => (
                    <TouchableOpacity
                      key={index}
                      style={styles.dropdownItem}
                      onPress={() => selectBusinessType(item)}
                    >
                      <Text style={styles.dropdownText}>{item.label}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              )}
              {errors.business_type && <Text style={styles.errorText}>{errors.business_type}</Text>}
            </View>

            {/* Physical Setup Dropdown */}
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>{t('physical_setup') || 'Physical Setup'} *</Text>
              <TouchableOpacity 
                style={styles.inputWrapper} 
                onPress={() => setShowSetupDropdown(!showSetupDropdown)}
              >
                <Icon name="home-outline" size={20} color={colors.gray500} style={styles.inputIcon} />
                <Text style={[styles.input, physicalSetup ? styles.inputText : styles.placeholderText]}>
                  {physicalSetup 
                    ? physicalSetupOptions.find(opt => opt.value === physicalSetup)?.label 
                    : (t('select_physical_setup') || 'Select physical setup')}
                </Text>
                <Icon name={showSetupDropdown ? "chevron-up" : "chevron-down"} size={20} color={colors.gray500} />
              </TouchableOpacity>
              
              {showSetupDropdown && (
                <View style={styles.dropdown}>
                  {physicalSetupOptions.map((item, index) => (
                    <TouchableOpacity
                      key={index}
                      style={styles.dropdownItem}
                      onPress={() => selectPhysicalSetup(item)}
                    >
                      <Text style={styles.dropdownText}>{item.label}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              )}
              {errors.physical_setup && <Text style={styles.errorText}>{errors.physical_setup}</Text>}
            </View>

            {/* Estimated Monthly Sales */}
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>{t('estimated_sales') || 'Estimated Monthly Sales (TZS)'} *</Text>
              <View style={styles.inputWrapper}>
                <Icon name="cash" size={20} color={colors.gray500} style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="e.g., 150000"
                  placeholderTextColor={colors.gray400}
                  value={estimatedSales}
                  onChangeText={(value) => handleChange('estimated_sales', value)}
                  keyboardType="numeric"
                />
              </View>
              {errors.estimated_sales && <Text style={styles.errorText}>{errors.estimated_sales}</Text>}
            </View>

            {/* Location */}
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>{t('trading_location') || 'Trading Location'} *</Text>
              <View style={styles.inputWrapper}>
                <Icon name="map-marker" size={20} color={colors.gray500} style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder={t('location_placeholder') || 'e.g., Stone Town Market Zone A'}
                  placeholderTextColor={colors.gray400}
                  value={location}
                  onChangeText={(value) => handleChange('location', value)}
                />
              </View>
              {errors.location && <Text style={styles.errorText}>{errors.location}</Text>}
            </View>

            {/* PIN */}
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>{t('create_pin') || 'Create PIN'} *</Text>
              <View style={styles.inputWrapper}>
                <Icon name="lock" size={20} color={colors.gray500} style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder={t('pin_placeholder') || '4-digit PIN'}
                  placeholderTextColor={colors.gray400}
                  value={pin}
                  onChangeText={(value) => handleChange('pin', value)}
                  secureTextEntry={!showPassword}
                  keyboardType="numeric"
                  maxLength={4}
                />
                <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                  <Icon name={showPassword ? "eye-off" : "eye"} size={20} color={colors.gray500} />
                </TouchableOpacity>
              </View>
              {errors.pin && <Text style={styles.errorText}>{errors.pin}</Text>}
            </View>

            {/* Confirm PIN */}
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>{t('confirm_pin') || 'Confirm PIN'} *</Text>
              <View style={styles.inputWrapper}>
                <Icon name="lock-check" size={20} color={colors.gray500} style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder={t('confirm_pin_placeholder') || 'Confirm 4-digit PIN'}
                  placeholderTextColor={colors.gray400}
                  value={confirmPin}
                  onChangeText={(value) => handleChange('confirm_pin', value)}
                  secureTextEntry={!showConfirmPassword}
                  keyboardType="numeric"
                  maxLength={4}
                />
                <TouchableOpacity onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
                  <Icon name={showConfirmPassword ? "eye-off" : "eye"} size={20} color={colors.gray500} />
                </TouchableOpacity>
              </View>
              {errors.confirm_pin && <Text style={styles.errorText}>{errors.confirm_pin}</Text>}
            </View>

            {/* Terms and Conditions */}
            <TouchableOpacity 
              style={styles.termsContainer} 
              onPress={() => setAgreeTerms(!agreeTerms)}
            >
              <Icon 
                name={agreeTerms ? "checkbox-marked" : "checkbox-blank-outline"} 
                size={22} 
                color={agreeTerms ? colors.primary : colors.gray500} 
              />
              <Text style={styles.termsText}>
                {t('terms_agree') || 'I agree to the '}
                <Text style={styles.termsLink}>
                  {t('terms_and_conditions') || 'Terms and Conditions'}
                </Text>
              </Text>
            </TouchableOpacity>
            {errors.terms && <Text style={styles.errorText}>{errors.terms}</Text>}

            {/* Register Button */}
            <TouchableOpacity 
              style={styles.registerButton} 
              onPress={handleRegister}
              disabled={isLoading}
            >
              {isLoading ? (
                <ActivityIndicator color={colors.white} />
              ) : (
                <Text style={styles.registerButtonText}>{t('register') || 'Register'}</Text>
              )}
            </TouchableOpacity>

            {/* Login Link */}
            <View style={styles.loginContainer}>
              <Text style={styles.loginText}>{t('have_account') || 'Already have an account? '}</Text>
              <TouchableOpacity onPress={() => navigation.goBack()}>
                <Text style={styles.loginLink}>{t('login_here') || 'Login Here'}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </View>
    </ImageBackground>
  );
};

export default RegisterScreen;