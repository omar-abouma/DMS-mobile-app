// src/components/trader/TodayLevyCard.jsx - SIMPLE CLEAN

import React from 'react';
import { View, Text } from 'react-native';
import { styles } from './TodayLevyCard.style';
import { useLanguage } from '../../hooks/useLanguage';
import { colors } from '../../config/colors';

const TodayLevyCard = ({ category, todayLevy }) => {
  const { t } = useLanguage();

  const getCategoryColor = (cat) => {
    switch (cat) {
      case 'A': return '#28a745';
      case 'B': return '#ffc107';
      case 'C': return '#dc3545';
      default: return colors.primary || '#1A5F7A';
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <View style={styles.leftSection}>
          <View style={[styles.categoryBadge, { backgroundColor: getCategoryColor(category) }]}>
            <Text style={styles.categoryText}>{category || 'A'}</Text>
          </View>
          <View>
            <Text style={styles.categoryLabel}>Category {category || 'A'}</Text>
            <Text style={styles.levyLabel}>{t('today_levy') || 'Today\'s Levy'}</Text>
          </View>
        </View>
        <View style={styles.rightSection}>
          <Text style={styles.levyAmount}>{todayLevy?.toLocaleString() || 0} TZS</Text>
        </View>
      </View>
    </View>
  );
};

export default TodayLevyCard;