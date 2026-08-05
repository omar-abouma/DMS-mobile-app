// src/components/trader/PaymentMethodCard.style.js

import { StyleSheet } from 'react-native';
import { colors } from '../../config/colors';
import { typography } from '../../config/typography';
import { spacing } from '../../config/spacing';

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.white || '#FFFFFF',
    borderRadius: spacing.radius?.lg || 12,
    paddingHorizontal: spacing.md || 16,
    paddingVertical: spacing.md || 14,
    marginHorizontal: spacing.base || 16,
    marginBottom: spacing.sm || 10,
    borderWidth: 2,
    borderColor: colors.gray200 || '#E8E8E8',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 2,
    elevation: 1,
  },
  containerSelected: {
    borderColor: colors.primary || '#1A5F7A',
    backgroundColor: colors.primaryBg || '#E8F0F3',
  },
  containerDisabled: {
    opacity: 0.5,
  },
  leftContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  logo: {
    width: 40,
    height: 40,
    marginRight: spacing.md || 12,
  },
  logoPlaceholder: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.gray100 || '#F5F5F5',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md || 12,
  },
  name: {
    fontFamily: typography.fontFamily?.medium || 'System',
    fontSize: typography.sizes?.body || 16,
    fontWeight: '500',
    color: colors.textPrimary || '#212121',
  },
  nameSelected: {
    color: colors.primary || '#1A5F7A',
    fontWeight: '600',
  },
  rightContent: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectedBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.primary || '#1A5F7A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  unselectedCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.gray300 || '#CCC',
  },
});