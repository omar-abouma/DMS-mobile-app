// src/config/spacing.js

export const spacing = {
  // Spacing values
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
  xxxl: 40,
  huge: 48,
  
  // Border Radius
  radius: {
    xs: 4,
    sm: 6,
    md: 8,
    base: 10,
    lg: 12,
    xl: 16,
    xxl: 20,
    round: 999,
  },
  
  // Container padding
  screenPadding: {
    horizontal: 20,
    vertical: 16,
  },
  
  // Card padding
  cardPadding: {
    horizontal: 16,
    vertical: 12,
  },
};

// Helper function to create margin/padding style
export const createSpacing = (top, right, bottom, left) => {
  return {
    marginTop: top !== undefined ? spacing[top] || top : undefined,
    marginRight: right !== undefined ? spacing[right] || right : undefined,
    marginBottom: bottom !== undefined ? spacing[bottom] || bottom : undefined,
    marginLeft: left !== undefined ? spacing[left] || left : undefined,
  };
};