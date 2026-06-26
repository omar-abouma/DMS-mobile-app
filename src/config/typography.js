// src/config/typography.js

import { Platform } from 'react-native';

export const typography = {
  // Font Families
  fontFamily: {
    regular: Platform.OS === 'ios' ? 'Inter-Regular' : 'Inter_400Regular',
    medium: Platform.OS === 'ios' ? 'Inter-Medium' : 'Inter_500Medium',
    semiBold: Platform.OS === 'ios' ? 'Inter-SemiBold' : 'Inter_600SemiBold',
    bold: Platform.OS === 'ios' ? 'Inter-Bold' : 'Inter_700Bold',
  },
  
  // Font Sizes
  sizes: {
    caption: 10,
    small: 12,
    body: 14,
    base: 16,
    subheading: 18,
    heading: 20,
    title: 24,
    largeTitle: 28,
    display: 32,
  },
  
  // Line Heights
  lineHeights: {
    caption: 14,
    small: 16,
    body: 20,
    base: 24,
    subheading: 24,
    heading: 28,
    title: 32,
    largeTitle: 36,
    display: 40,
  },
  
  // Font Weights
  weights: {
    regular: '400',
    medium: '500',
    semiBold: '600',
    bold: '700',
  },
};

// Helper function to create text style
export const createTextStyle = (size, weight = 'regular', color = '#212121') => {
  return {
    fontFamily: typography.fontFamily[weight],
    fontSize: typography.sizes[size],
    lineHeight: typography.lineHeights[size],
    color: color,
  };
};