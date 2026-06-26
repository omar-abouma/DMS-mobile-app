import { StyleSheet } from 'react-native';
import { colors } from '../../config/colors';
import { typography } from '../../config/typography';
import { spacing } from '../../config/spacing';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.gray100,
  },
  
  // BANNER SECTION - Same as PaymentHistoryScreen
  bannerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primaryBg,
    paddingHorizontal: spacing.base,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.primaryLight,
    marginBottom: spacing.sm,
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
  
  scrollContent: {
    padding: spacing.base,
    paddingBottom: spacing.xxxl,
  },
  infoCard: {
    flexDirection: 'row',
    backgroundColor: colors.infoBg,
    padding: spacing.md,
    borderRadius: spacing.radius.lg,
    marginBottom: spacing.xl,
    gap: spacing.sm,
  },
  infoText: {
    flex: 1,
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.sizes.small,
    color: colors.gray600,
    lineHeight: 20,
  },
  dropdownContainer: {
    marginBottom: spacing.md,
  },
  label: {
    fontFamily: typography.fontFamily.medium,
    fontSize: typography.sizes.small,
    color: colors.gray700,
    marginBottom: spacing.xs,
  },
  dropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: colors.gray300,
    borderRadius: spacing.radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    backgroundColor: colors.white,
  },
  dropdownText: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.sizes.body,
    color: colors.textPrimary,
  },
  dropdownPlaceholder: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.sizes.body,
    color: colors.gray400,
  },
  dropdownList: {
    position: 'absolute',
    top: 80,
    left: 0,
    right: 0,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.gray300,
    borderRadius: spacing.radius.md,
    zIndex: 1000,
    maxHeight: 200,
    elevation: 5,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  dropdownItem: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray100,
  },
  dropdownItemText: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.sizes.body,
    color: colors.textPrimary,
  },
  errorText: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.sizes.caption,
    color: colors.error,
    marginTop: 4,
  },
  evidenceSection: {
    marginTop: spacing.md,
  },
  uploadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.gray300,
    borderStyle: 'dashed',
    borderRadius: spacing.radius.md,
    padding: spacing.lg,
    backgroundColor: colors.white,
    gap: spacing.sm,
  },
  uploadText: {
    fontFamily: typography.fontFamily.medium,
    fontSize: typography.sizes.body,
    color: colors.primary,
  },
  evidencePreview: {
    marginTop: spacing.md,
    alignItems: 'center',
    position: 'relative',
  },
  evidenceImage: {
    width: 120,
    height: 120,
    borderRadius: spacing.radius.md,
  },
  removeEvidence: {
    position: 'absolute',
    top: -8,
    right: -8,
    backgroundColor: colors.white,
    borderRadius: 10,
  },
  submitButton: {
    marginTop: spacing.xl,
  },
});