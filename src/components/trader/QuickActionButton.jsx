// src/components/trader/QuickActionButton.jsx

import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { styles } from './QuickActionButton.style';

const QuickActionButton = ({ icon, label, onPress, color = '#1A5F7A' }) => {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.7}>
      <Icon name={icon} size={32} color={color} />
      <Text style={styles.label}>{label}</Text>
    </TouchableOpacity>
  );
};

export default QuickActionButton;