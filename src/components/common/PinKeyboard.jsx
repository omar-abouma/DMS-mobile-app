// src/components/common/PinKeyboard.jsx

import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { styles } from './PinKeyboard.style';

const PinKeyboard = ({ onPress, onDelete }) => {
  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '⌫'];

  const handlePress = (key) => {
    if (key === '⌫') {
      onDelete?.();
    } else if (key !== '') {
      onPress?.(key);
    }
  };

  const renderKey = (key) => {
    if (key === '') {
      return <View style={styles.key} />;
    }
    
    if (key === '⌫') {
      return (
        <TouchableOpacity style={styles.key} onPress={() => handlePress(key)}>
          <Icon name="backspace" size={24} color="#1A5F7A" />
        </TouchableOpacity>
      );
    }
    
    return (
      <TouchableOpacity style={styles.key} onPress={() => handlePress(key)}>
        <Text style={styles.keyText}>{key}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      {keys.map((key, index) => (
        <View key={index} style={styles.keyWrapper}>
          {renderKey(key)}
        </View>
      ))}
    </View>
  );
};

export default PinKeyboard;