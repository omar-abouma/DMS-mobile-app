// src/components/trader/PaymentMethodCard.jsx

import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { styles } from './PaymentMethodCard.style';
import { colors } from '../../config/colors';

const PaymentMethodCard = ({ 
  id, 
  name, 
  logo, 
  selected, 
  onPress,
  disabled = false 
}) => {
  return (
    <TouchableOpacity
      style={[
        styles.container,
        selected && styles.containerSelected,
        disabled && styles.containerDisabled,
      ]}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.7}
    >
      <View style={styles.leftContent}>
        {logo ? (
          <Image 
            source={logo} 
            style={styles.logo} 
            resizeMode="contain"
          />
        ) : (
          <View style={styles.logoPlaceholder}>
            <Icon name="cash" size={24} color={colors.gray400} />
          </View>
        )}
        <Text style={[styles.name, selected && styles.nameSelected]}>
          {name}
        </Text>
      </View>
      
      <View style={styles.rightContent}>
        {selected ? (
          <View style={[styles.selectedBadge, { backgroundColor: colors.primary }]}>
            <Icon name="check" size={16} color={colors.white} />
          </View>
        ) : (
          <View style={styles.unselectedCircle} />
        )}
      </View>
    </TouchableOpacity>
  );
};

export default PaymentMethodCard;