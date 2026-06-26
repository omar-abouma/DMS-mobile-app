// src/components/common/LoadingSpinner.jsx

import React from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import { styles } from './LoadingSpinner.style';

const LoadingSpinner = ({ size = 'large', text = 'Loading...', fullPage = false }) => {
  if (fullPage) {
    return (
      <View style={styles.fullPageContainer}>
        <ActivityIndicator size={size} color="#1A5F7A" />
        {text && <Text style={styles.text}>{text}</Text>}
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ActivityIndicator size={size} color="#1A5F7A" />
      {text && <Text style={styles.text}>{text}</Text>}
    </View>
  );
};

export default LoadingSpinner;