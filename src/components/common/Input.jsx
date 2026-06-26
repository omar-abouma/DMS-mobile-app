import React, { useState } from 'react';
import {
  View,
  TextInput,
  Text,
  TouchableOpacity,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { styles } from './Input.style';

const Input = ({
  label,
  value,
  onChangeText,
  placeholder,
  secureTextEntry = false,
  keyboardType = 'default',
  autoCapitalize = 'none',
  error,
  icon,
  iconPosition = 'left', // Added icon position prop
  onIconPress,
  multiline = false,
  numberOfLines = 1,
  maxLength,
  editable = true,
  style,
}) => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const isPassword = secureTextEntry;
  const showPasswordToggle = isPassword;
  const inputSecureText = isPassword && !isPasswordVisible;

  const togglePasswordVisibility = () => {
    setIsPasswordVisible(!isPasswordVisible);
  };

  const getInputPaddingStyle = () => {
    if (icon && iconPosition === 'left') {
      return { paddingLeft: 0 };
    }
    return { paddingHorizontal: 12 };
  };

  const renderIcon = () => {
    if (icon && iconPosition === 'left') {
      return (
        <TouchableOpacity 
          onPress={onIconPress} 
          style={styles.iconContainer}
          disabled={!onIconPress}
        >
          <Icon name={icon} size={20} color="#9E9E9E" />
        </TouchableOpacity>
      );
    }
    
    if (showPasswordToggle) {
      return (
        <TouchableOpacity 
          onPress={togglePasswordVisibility} 
          style={styles.iconContainer}
        >
          <Icon name={isPasswordVisible ? 'eye-off' : 'eye'} size={20} color="#9E9E9E" />
        </TouchableOpacity>
      );
    }
    
    if (icon && iconPosition === 'right') {
      return (
        <TouchableOpacity 
          onPress={onIconPress} 
          style={styles.iconContainer}
          disabled={!onIconPress}
        >
          <Icon name={icon} size={20} color="#9E9E9E" />
        </TouchableOpacity>
      );
    }
    
    return null;
  };

  return (
    <View style={[styles.container, style]}>
      {label && <Text style={styles.label}>{label}</Text>}
      <View
        style={[
          styles.inputWrapper,
          isFocused && styles.inputWrapperFocused,
          error && styles.inputWrapperError,
          !editable && styles.inputWrapperDisabled,
        ]}
      >
        {icon && iconPosition === 'left' && renderIcon()}
        <TextInput
          style={[
            styles.input,
            multiline && styles.inputMultiline,
            icon && iconPosition === 'left' && getInputPaddingStyle(),
          ]}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor="#BDBDBD"
          secureTextEntry={inputSecureText}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          multiline={multiline}
          numberOfLines={numberOfLines}
          maxLength={maxLength}
          editable={editable}
        />
        {(icon && iconPosition === 'right') || showPasswordToggle && renderIcon()}
      </View>
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
};

export default Input;