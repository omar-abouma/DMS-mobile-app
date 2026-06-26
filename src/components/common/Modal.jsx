import React from 'react';
import { View, Text, Modal as RNModal, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Button from './Button';
import { styles } from './Modal.style';

const Modal = ({
  visible,
  title,
  message,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  onConfirm,
  onCancel,
  type = 'warning',
  children,
  showIcon = true,
  showCancel = true,
  showConfirm = true,
  closeOnBackdropPress = true,
  loading = false,
}) => {
  const getIconName = () => {
    switch (type) {
      case 'danger': return 'alert-circle';
      case 'success': return 'check-circle';
      case 'info': return 'information';
      case 'warning': return 'alert';
      default: return 'alert';
    }
  };

  const getIconColor = () => {
    switch (type) {
      case 'danger': return '#F44336';
      case 'success': return '#4CAF50';
      case 'info': return '#03A9F4';
      case 'warning': return '#FFC107';
      default: return '#FFC107';
    }
  };

  const getButtonVariant = () => {
    return type === 'danger' ? 'danger' : 'primary';
  };

  const handleBackdropPress = () => {
    if (closeOnBackdropPress && onCancel) {
      onCancel();
    }
  };

  return (
    <RNModal 
      visible={visible} 
      transparent 
      animationType="fade" 
      onRequestClose={onCancel}
      statusBarTranslucent
    >
      <TouchableOpacity 
        style={styles.overlay} 
        activeOpacity={1} 
        onPress={handleBackdropPress}
      >
        <View style={styles.container}>
          {showIcon && (
            <View style={styles.iconContainer}>
              <Icon name={getIconName()} size={48} color={getIconColor()} />
            </View>
          )}
          
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.message}>{message}</Text>
          
          {children}
          
          {(showCancel || showConfirm) && (
            <View style={styles.buttonContainer}>
              {showCancel && (
                <Button 
                  title={cancelText} 
                  onPress={onCancel} 
                  variant="outline" 
                  size="small" 
                  style={styles.button}
                  disabled={loading}
                />
              )}
              {showConfirm && (
                <Button 
                  title={confirmText} 
                  onPress={onConfirm} 
                  variant={getButtonVariant()} 
                  size="small" 
                  style={styles.button}
                  loading={loading}
                  disabled={loading}
                />
              )}
            </View>
          )}
        </View>
      </TouchableOpacity>
    </RNModal>
  );
};

export default Modal;