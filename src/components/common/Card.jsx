// src/components/common/Card.jsx

import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { styles } from './Card.style';

const Card = ({ children, onPress, style, elevation = true, padding = true }) => {
  const CardContainer = onPress ? TouchableOpacity : View;

  return (
    <CardContainer
      style={[
        styles.card,
        elevation && styles.cardElevation,
        padding && styles.cardPadding,
        style,
      ]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      {children}
    </CardContainer>
  );
};

export default Card;