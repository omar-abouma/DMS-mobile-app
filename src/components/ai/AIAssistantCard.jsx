// src/components/ai/AIAssistantCard.jsx

import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useLanguage } from '../../hooks/useLanguage';
import { styles } from './AIAssistantCard.style';
import { colors } from '../../config/colors';

const AIAssistantCard = ({ onPress }) => {
  const { t } = useLanguage();

  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.8}>
      {/* Left side - Icon */}
      <View style={styles.iconContainer}>
        <Icon name="robot" size={28} color={colors.white} />
      </View>

      {/* Center - Text */}
      <View style={styles.textContainer}>
        <Text style={styles.title}>DMS AI Assistant</Text>
        <Text style={styles.subtitle} numberOfLines={1}>
          {t('ai_description_short') || 'Ask me anything about DMS'}
        </Text>
      </View>

      {/* Right side - Arrow */}
      <View style={styles.arrowContainer}>
        <Icon name="chevron-right" size={24} color={colors.primary} />
      </View>

      {/* Online Badge */}
      <View style={styles.badge}>
        <View style={styles.onlineDot} />
        <Text style={styles.badgeText}>{t('online') || 'Online'}</Text>
      </View>
    </TouchableOpacity>
  );
};

export default AIAssistantCard;