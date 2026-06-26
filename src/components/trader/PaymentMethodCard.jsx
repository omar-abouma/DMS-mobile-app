// src/components/trader/PaymentMethodCard.jsx

import React from 'react';
import { TouchableOpacity, Text, View, Image } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { styles } from './PaymentMethodCard.style';

const PaymentMethodCard = ({ name, logo, onPress, selected }) => {
  return (
    <TouchableOpacity
      style={[styles.container, selected && styles.containerSelected]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.content}>
        {logo ? (
          <Image source={logo} style={styles.logo} resizeMode="contain" />
        ) : (
          <Icon name="credit-card" size={32} color="#1A5F7A" />
        )}
        <Text style={[styles.name, selected && styles.nameSelected]}>{name}</Text>
      </View>
      {selected && <Icon name="check-circle" size={24} color="#4CAF50" style={styles.checkIcon} />}
    </TouchableOpacity>
  );
};

export default PaymentMethodCard;