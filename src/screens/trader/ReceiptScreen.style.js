import { StyleSheet, Platform } from 'react-native';
import { colors } from '../../config/colors';
import { typography } from '../../config/typography';
import { spacing } from '../../config/spacing';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.gray100,
  },
  scrollContent: {
    padding: spacing.base,
    paddingBottom: spacing.xxxl,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.white,
  },
  loadingText: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.sizes.body,
    color: colors.gray600,
    marginTop: spacing.md,
  },
  
  // Header - CHANGED: paddingTop 40 to bring header down
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.base,
    paddingVertical: spacing.md,
    paddingTop: Platform.OS === 'ios' ? 40 : 40,  // CHANGED: from 12 to 40
    height: Platform.OS === 'ios' ? 100 : 100,    // CHANGED: increased height
  },
  backButton: {
    padding: spacing.sm,
    width: 44,
  },
  headerTitle: {
    fontFamily: typography.fontFamily.semiBold,
    fontSize: typography.sizes.heading,
    color: colors.white,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    width: 44,
  },
  headerActionButton: {
    padding: spacing.sm,
  },
  
  // WebView
  webview: {
    flex: 1,
    backgroundColor: colors.white,
  },
  
  // Footer - CHANGED: reduced padding
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.white,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,      // CHANGED: from md to sm
    paddingBottom: spacing.base,       // CHANGED: reduced bottom padding
    borderTopWidth: 1,
    borderTopColor: colors.gray200,
    gap: spacing.md,
  },
  footerButton: {
    flex: 1,
  },
  
  // Error State
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.white,
    paddingHorizontal: spacing.xl,
  },
  errorTitle: {
    fontFamily: typography.fontFamily.semiBold,
    fontSize: typography.sizes.heading,
    color: colors.error,
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  errorMessage: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.sizes.body,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.xl,
  },
  errorButton: {
    minWidth: 200,
  },
  
  // Success Header
  successHeader: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  successIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.successBg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  successTitle: {
    fontFamily: typography.fontFamily.bold,
    fontSize: typography.sizes.title,
    color: colors.success,
    marginBottom: spacing.xs,
  },
  
  // Receipt Card
  receiptCard: {
    backgroundColor: colors.white,
    borderRadius: spacing.radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.xl,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  receiptHeader: {
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  receiptTitle: {
    fontFamily: typography.fontFamily.bold,
    fontSize: typography.sizes.heading,
    color: colors.primary,
    textAlign: 'center',
  },
  receiptType: {
    fontFamily: typography.fontFamily.semiBold,
    fontSize: typography.sizes.body,
    color: colors.textPrimary,
    marginTop: spacing.sm,
  },
  divider: {
    height: 1,
    backgroundColor: colors.gray200,
    marginVertical: spacing.md,
    width: '100%',
  },
  receiptDetails: {
    marginBottom: spacing.md,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.xs,
  },
  detailLabel: {
    fontFamily: typography.fontFamily.medium,
    fontSize: typography.sizes.small,
    color: colors.gray600,
    flex: 1,
  },
  detailValue: {
    fontFamily: typography.fontFamily.semiBold,
    fontSize: typography.sizes.small,
    color: colors.textPrimary,
    flex: 1,
    textAlign: 'right',
  },
  amountValue: {
    fontSize: typography.sizes.body,
    color: colors.secondary,
  },
  qrSection: {
    alignItems: 'center',
    marginVertical: spacing.md,
  },
  qrPlaceholder: {
    width: 120,
    height: 120,
    backgroundColor: colors.gray100,
    borderRadius: spacing.radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  qrText: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.sizes.caption,
    color: colors.gray500,
  },
  footerMessage: {
    alignItems: 'center',
    marginTop: spacing.md,
  },
  thankYouSw: {
    fontFamily: typography.fontFamily.semiBold,
    fontSize: typography.sizes.body,
    color: colors.primary,
    marginBottom: 2,
  },
  digitalNoteSw: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.sizes.caption,
    color: colors.gray500,
    textAlign: 'center',
  },
  
  // Action Buttons
  actionButtonsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: spacing.xl,
  },
  actionBtn: {
    alignItems: 'center',
    padding: spacing.md,
    backgroundColor: colors.white,
    borderRadius: spacing.radius.md,
    minWidth: 80,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  actionBtnText: {
    fontFamily: typography.fontFamily.medium,
    fontSize: typography.sizes.caption,
    color: colors.primary,
    marginTop: spacing.xs,
  },
  
  // Back Button
  backBtn: {
    marginBottom: spacing.md,
  },
});