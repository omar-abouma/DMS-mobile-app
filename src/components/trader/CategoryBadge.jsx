import React from 'react';
import { View, Text } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { styles } from './CategoryBadge.style';
import { colors } from '../../config/colors';

const CategoryBadge = ({ category, showIcon = true, size = 'medium' }) => {
  
  const getCategoryColor = () => {
    switch (category?.toUpperCase()) {
      case 'A':
        return colors.categoryA;
      case 'B':
        return colors.categoryB;
      case 'C':
        return colors.categoryC;
      default:
        return colors.gray500;
    }
  };

  const getCategoryIcon = () => {
    switch (category?.toUpperCase()) {
      case 'A':
        return 'star';
      case 'B':
        return 'star-outline';
      case 'C':
        return 'star-half-full';
      default:
        return 'help-circle';
    }
  };

  const getCategoryText = () => {
    switch (category?.toUpperCase()) {
      case 'A':
        return 'Category A';
      case 'B':
        return 'Category B';
      case 'C':
        return 'Category C';
      default:
        return 'Unknown';
    }
  };

  const iconSize = size === 'small' ? 14 : 16;
  const fontSize = size === 'small' ? 11 : 13;
  const categoryColor = getCategoryColor();

  return (
    <View style={[styles.badge, { backgroundColor: categoryColor + '15' }]}>
      {showIcon && (
        <Icon 
          name={getCategoryIcon()} 
          size={iconSize} 
          color={categoryColor} 
          style={styles.icon} 
        />
      )}
      <Text style={[styles.text, { color: categoryColor, fontSize }]}>
        {getCategoryText()}
      </Text>
    </View>
  );
};

export default CategoryBadge;