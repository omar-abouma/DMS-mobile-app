import { StyleSheet } from 'react-native';
import { colors } from '../../config/colors';
import { typography } from '../../config/typography';
import { spacing } from '../../config/spacing';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.gray100,
  },
  
  // Greeting Card
  greetingCard: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xs,
    paddingBottom: spacing.sm,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  
  greetingText: {
    fontFamily: typography.fontFamily.semiBold,
    fontSize: typography.sizes.title,
    color: colors.white,
    marginBottom: spacing.xs,
    textDecorationLine: 'none',
  },
  
  traderIdText: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.sizes.small,
    color: 'rgba(255,255,255,0.8)',
    textDecorationLine: 'none',
  },
  
  // Payment Box Container - Only adds margin top, preserves original width
  paymentBoxContainer: {
    marginTop: 60, // Push payment box down
    // No alignItems or justifyContent needed since PaymentBox has its own marginHorizontal: 16
  },
  
  // Quick Actions
  quickActionsSection: {
    paddingHorizontal: spacing.base,
    marginTop: spacing.xl,
    marginBottom: spacing.md,
  },
  
  sectionTitle: {
    fontFamily: typography.fontFamily.semiBold,
    fontSize: typography.sizes.heading,
    color: colors.textPrimary,
    marginBottom: spacing.md,
    textDecorationLine: 'none',
  },
  
  quickActionsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  
  // Bottom Spacer
  bottomSpacer: {
    height: spacing.xl,
  },
});