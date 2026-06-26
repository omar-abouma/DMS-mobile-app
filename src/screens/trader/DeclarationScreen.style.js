import { StyleSheet } from 'react-native';
import { colors } from '../../config/colors';
import { typography } from '../../config/typography';
import { spacing } from '../../config/spacing';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.gray100,
  },
  
  scrollContent: {
    flexGrow: 1,
    paddingBottom: spacing.xxl,
  },
  
  // Banner Section - Same as Payment Screen
  bannerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primaryBg,
    paddingHorizontal: spacing.base,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.primaryLight,
    marginBottom: spacing.lg, // ← ILIYONGEWA: ilikuwa spacing.md, sasa spacing.lg
  },
  bannerIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  bannerContent: {
    flex: 1,
  },
  bannerTitle: {
    fontFamily: typography.fontFamily.semiBold,
    fontSize: typography.sizes.heading,
    color: colors.primary,
    marginBottom: 2,
    textDecorationLine: 'none',
  },
  bannerSubtitle: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.sizes.small,
    color: colors.gray600,
    textDecorationLine: 'none',
  },
  
  content: {
    paddingHorizontal: spacing.base,
  },
  
  // Month Card - ONGEZA MARGIN TOP ZAIDI
  monthCard: {
    backgroundColor: colors.white,
    borderRadius: spacing.radius.xl,
    padding: spacing.lg,
    alignItems: 'center',
    marginTop: spacing.xxxl, // ← ILIYONGEWA: marginTop iliyongezwa
    marginBottom: spacing.xl,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  monthText: {
    fontFamily: typography.fontFamily.semiBold,
    fontSize: typography.sizes.title,
    color: colors.primary,
    marginTop: spacing.sm,
    textDecorationLine: 'none',
  },
  daysText: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.sizes.small,
    color: colors.gray500,
    marginTop: spacing.xs,
    textDecorationLine: 'none',
  },
  
  // Input Section
  inputSection: {
    marginBottom: spacing.xl,
  },
  sectionLabel: {
    fontFamily: typography.fontFamily.medium,
    fontSize: typography.sizes.body,
    color: colors.textPrimary,
    marginBottom: spacing.sm,
    textDecorationLine: 'none',
  },
  
  // Submit Button
  submitButton: {
    marginTop: spacing.md,
    marginBottom: spacing.xl,
  },
  
  // Already Declared State
  declaredInfoCard: {
    backgroundColor: colors.white,
    borderRadius: spacing.radius.lg,
    padding: spacing.lg,
    marginTop: spacing.xxxl, // ← ILIYONGEWA
    marginBottom: spacing.lg,
  },
  declaredInfoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray200,
  },
  declaredInfoLabel: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.sizes.body,
    color: colors.gray600,
    textDecorationLine: 'none',
  },
  declaredInfoValue: {
    fontFamily: typography.fontFamily.semiBold,
    fontSize: typography.sizes.body,
    color: colors.textPrimary,
    textDecorationLine: 'none',
  },
  statusPaid: {
    color: colors.success,
  },
  statusPending: {
    color: colors.warning,
  },
  goToPayButton: {
    marginBottom: spacing.md,
  },
  backLink: {
    alignItems: 'center',
    paddingVertical: spacing.md,
  },
  backLinkText: {
    fontFamily: typography.fontFamily.medium,
    fontSize: typography.sizes.body,
    color: colors.primary,
    textDecorationLine: 'none',
  },
});