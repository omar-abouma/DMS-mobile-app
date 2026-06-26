import React from 'react';
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { styles } from './Button.style';

const Button = ({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  loading = false,
  disabled = false,
  icon,
  iconPosition = 'left',
  fullWidth = false,
  style,
}) => {
  const getBackgroundColor = () => {
    if (disabled) return '#BDBDBD';
    switch (variant) {
      case 'primary': return '#1A5F7A';
      case 'secondary': return '#E8B30F';
      case 'danger': return '#F44336';
      case 'success': return '#4CAF50';
      case 'outline': return 'transparent';
      default: return '#1A5F7A';
    }
  };

  const getTextColor = () => {
    if (disabled) return '#757575';
    switch (variant) {
      case 'primary': return '#FFFFFF';
      case 'secondary': return '#1A5F7A';
      case 'danger': return '#FFFFFF';
      case 'success': return '#FFFFFF';
      case 'outline': return '#1A5F7A';
      default: return '#FFFFFF';
    }
  };

  const getBorderColor = () => {
    if (variant === 'outline') return '#1A5F7A';
    return 'transparent';
  };

  const getBorderWidth = () => {
    return variant === 'outline' ? 1 : 0;
  };

  const getWidth = () => {
    return fullWidth ? '100%' : 'auto';
  };

  const getPadding = () => {
    switch (size) {
      case 'small': 
        return { paddingVertical: 8, paddingHorizontal: 12 };
      case 'large': 
        return { paddingVertical: 12, paddingHorizontal: 24 };
      default: 
        return { paddingVertical: 10, paddingHorizontal: 20 };
    }
  };

  const getFontSize = () => {
    switch (size) {
      case 'small': return 12;
      case 'large': return 16;
      default: return 14;
    }
  };

  const getIconSize = () => {
    if (size === 'small') return 16;
    if (size === 'large') return 22;
    return 18;
  };

  const getButtonStyle = () => {
    return {
      backgroundColor: getBackgroundColor(),
      borderColor: getBorderColor(),
      borderWidth: getBorderWidth(),
      ...getPadding(),
      width: getWidth(),
    };
  };

  const renderIcon = () => {
    if (!icon) return null;
    const iconSize = getIconSize();
    const iconColor = getTextColor();
    return (
      <Icon 
        name={icon} 
        size={iconSize} 
        color={iconColor} 
        style={iconPosition === 'left' ? styles.iconLeft : styles.iconRight} 
      />
    );
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
      style={[
        styles.button,
        getButtonStyle(),
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator size="small" color={getTextColor()} />
      ) : (
        <>
          {icon && iconPosition === 'left' && renderIcon()}
          <Text
            style={[
              styles.text,
              {
                color: getTextColor(),
                fontSize: getFontSize(),
              },
            ]}
          >
            {title}
          </Text>
          {icon && iconPosition === 'right' && renderIcon()}
        </>
      )}
    </TouchableOpacity>
  );
};

export default Button;