import { StyleSheet } from 'react-native';
import { colors } from '../../config/colors';
import { typography } from '../../config/typography';
import { spacing } from '../../config/spacing';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
  },
  
  // Success Icon
  iconContainer: {
    marginTop: 80,
    marginBottom: 24,
  },
  
  title: {
    fontFamily: typography.fontFamily.bold,
    fontSize: typography.sizes.title,
    color: colors.success,
    textAlign: 'center',
    marginBottom: 8,
    textDecorationLine: 'none',
  },
  
  subtitle: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.sizes.body,
    color: colors.gray600,
    textAlign: 'center',
    marginBottom: 32,
    paddingHorizontal: spacing.lg,
    lineHeight: 20,
    textDecorationLine: 'none',
  },
  
  // Result Card
  resultCard: {
    backgroundColor: colors.gray100,
    borderRadius: spacing.radius.xl,
    padding: spacing.xl,
    width: '100%',
    alignItems: 'center',
    marginBottom: 32,
  },
  resultLabel: {
    fontFamily: typography.fontFamily.medium,
    fontSize: typography.sizes.body,
    color: colors.gray600,
    marginBottom: 8,
    textDecorationLine: 'none',
  },
  resultAmount: {
    fontFamily: typography.fontFamily.bold,
    fontSize: 32,
    color: colors.primary,
    marginBottom: 16,
    textDecorationLine: 'none',
  },
  divider: {
    width: '100%',
    height: 1,
    backgroundColor: colors.gray300,
    marginVertical: 16,
  },
  dailyInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  dailyText: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.sizes.body,
    color: colors.textPrimary,
    flex: 1,
    textDecorationLine: 'none',
  },
  ruleInfo: {
    backgroundColor: colors.primaryBg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: spacing.radius.round,
  },
  ruleText: {
    fontFamily: typography.fontFamily.medium,
    fontSize: typography.sizes.caption,
    color: colors.primary,
    textDecorationLine: 'none',
  },
  
  // Action Buttons
  payButton: {
    marginBottom: 16,
  },
  homeLink: {
    paddingVertical: spacing.md,
  },
  homeLinkText: {
    fontFamily: typography.fontFamily.medium,
    fontSize: typography.sizes.body,
    color: colors.primary,
    textDecorationLine: 'none',
  },
});