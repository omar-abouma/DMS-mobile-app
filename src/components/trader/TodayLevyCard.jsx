import React from 'react';
import { View, Text } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import CategoryBadge from './CategoryBadge';
import { useLanguage } from '../../hooks/useLanguage';
import { styles } from './TodayLevyCard.style';

const TodayLevyCard = ({ category, todayLevy, categoryPercent }) => {
  const { t } = useLanguage();

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <View style={styles.categoryContainer}>
          <CategoryBadge category={category} size="medium" />
        </View>
        
        <View style={styles.levyContainer}>
          <Text style={styles.levyLabel}>{t('today_levy') || 'Tozo ya Leo'}</Text>
          <Text style={styles.levyAmount}>{todayLevy?.toLocaleString()} TZS</Text>
        </View>
      </View>
      
      <View style={styles.divider} />
      
      <View style={styles.row}>
        <View style={styles.infoItem}>
          <Icon name="percent" size={16} color="#757575" />
          <Text style={styles.infoText}>{t('percentage') || 'Asilimia'}: {categoryPercent}%</Text>
        </View>
        
        <View style={styles.infoItem}>
          <Icon name="cash" size={16} color="#757575" />
          <Text style={styles.infoText}>{t('minimum_rate') || 'Kiwango cha chini'}: {todayLevy?.toLocaleString()} TZS</Text>
        </View>
      </View>
    </View>
  );
};

export default TodayLevyCard;