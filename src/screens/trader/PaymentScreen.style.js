// src/screens/trader/PaymentScreen.style.js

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
    paddingBottom: spacing.xxl,
  },
  
  // ==================== BANNER SECTION ====================
  bannerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primaryBg,
    paddingHorizontal: spacing.base,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.primaryLight,
    marginBottom: spacing.md,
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
  
  // ==================== AMOUNT CARD ====================
  amountCard: {
    backgroundColor: colors.white,
    borderRadius: spacing.radius.xl,
    padding: spacing.lg,
    alignItems: 'center',
    marginHorizontal: spacing.base,
    marginBottom: spacing.xl,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  amountLabel: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.sizes.body,
    color: colors.gray600,
    marginBottom: spacing.sm,
  },
  amountValue: {
    fontFamily: typography.fontFamily.bold,
    fontSize: 32,
    color: colors.primary,
    marginBottom: spacing.xs,
  },
  amountSubtext: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.sizes.small,
    color: colors.gray500,
  },
  
  // ==================== SECTION TITLE ====================
  sectionTitle: {
    fontFamily: typography.fontFamily.semiBold,
    fontSize: typography.sizes.heading,
    color: colors.textPrimary,
    marginHorizontal: spacing.base,
    marginBottom: spacing.md,
  },
  
  // ==================== CUSTOM CONFIRM BUTTON ====================
  confirmButtonWrapper: {
    marginHorizontal: spacing.base,
    marginTop: spacing.xl,
    marginBottom: spacing.xxl,
    alignSelf: 'center',
    width: '90%',
  },
  confirmButtonInner: {
    backgroundColor: colors.primary,
    borderRadius: spacing.radius.round,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: spacing.sm,
  },
  confirmButtonText: {
    fontFamily: typography.fontFamily.semiBold,
    fontSize: typography.sizes.body,
    color: colors.white,
  },
  confirmButtonIcon: {
    marginRight: spacing.xs,
  },
  
  // ==================== MODAL OVERLAY ====================
  modalOverlay: {
    flex: 1,
    backgroundColor: colors.modalBackground,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    backgroundColor: colors.white,
    borderRadius: spacing.radius.xl,
    width: '85%',
    maxWidth: 400,
    overflow: 'hidden',
  },
  
  // ==================== MODAL HEADER ====================
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray200,
  },
  modalTitle: {
    fontFamily: typography.fontFamily.semiBold,
    fontSize: typography.sizes.heading,
    color: colors.textPrimary,
  },
  
  // ==================== MODAL CONTENT ====================
  modalContent: {
    padding: spacing.lg,
  },
  
  // ==================== MODAL AMOUNT CARD ====================
  modalAmountCard: {
    backgroundColor: colors.gray100,
    borderRadius: spacing.radius.lg,
    padding: spacing.md,
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  modalAmountLabel: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.sizes.small,
    color: colors.gray600,
    marginBottom: spacing.xs,
  },
  modalAmount: {
    fontFamily: typography.fontFamily.bold,
    fontSize: 24,
    color: colors.primary,
  },
  
  // ==================== MODAL METHOD CARD ====================
  modalMethodCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.md,
    backgroundColor: colors.gray100,
    borderRadius: spacing.radius.lg,
    marginBottom: spacing.lg,
  },
  modalMethodLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  modalMethodLogo: {
    width: 30,
    height: 30,
  },
  modalMethodLabel: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.sizes.body,
    color: colors.gray600,
  },
  modalMethod: {
    fontFamily: typography.fontFamily.semiBold,
    fontSize: typography.sizes.body,
    color: colors.primary,
  },
  
  // ==================== PIN ENTRY ====================
  pinLabel: {
    fontFamily: typography.fontFamily.medium,
    fontSize: typography.sizes.body,
    color: colors.textPrimary,
    marginBottom: spacing.md,
    textAlign: 'center',
  },
  
  pinErrorText: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.sizes.small,
    color: colors.error,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  
  pinDotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  pinDot: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: colors.gray100,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: spacing.sm,
    borderWidth: 1,
    borderColor: colors.gray300,
  },
  pinDotFilled: {
    borderColor: colors.primary,
    backgroundColor: colors.primaryBg,
  },
  pinDotText: {
    fontSize: 28,
    color: colors.primary,
  },
  
  // ==================== PIN KEYBOARD ====================
  pinKeyboard: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  pinKey: {
    width: '30%',
    paddingVertical: spacing.md,
    alignItems: 'center',
    margin: 4,
    backgroundColor: colors.gray100,
    borderRadius: spacing.radius.md,
  },
  pinKeyText: {
    fontFamily: typography.fontFamily.semiBold,
    fontSize: 24,
    color: colors.primary,
  },
  pinKeyDisabled: {
    color: colors.gray400,
  },
  emptyKey: {
    width: 60,
  },
  
  // ==================== PROCESSING STATE ====================
  processingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xxxl,
    backgroundColor: colors.white,
  },
  processingTitle: {
    fontFamily: typography.fontFamily.bold,
    fontSize: typography.sizes.title,
    color: colors.primary,
    marginTop: spacing.xl,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  processingMessage: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.sizes.body,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.md,
    paddingHorizontal: spacing.lg,
  },
  processingSubtext: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.sizes.small,
    color: colors.gray500,
    textAlign: 'center',
    marginTop: spacing.sm,
  },
  processingDots: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: spacing.lg,
    gap: spacing.sm,
  },
  
  // ==================== MODAL FOOTER ====================
  modalFooter: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: colors.gray200,
  },
  modalButton: {
    flex: 1,
    paddingVertical: spacing.md,
    alignItems: 'center',
  },
  modalButtonCancel: {
    backgroundColor: colors.white,
  },
  modalButtonCancelText: {
    fontFamily: typography.fontFamily.semiBold,
    fontSize: typography.sizes.body,
    color: colors.gray600,
  },
  modalButtonConfirm: {
    backgroundColor: colors.primary,
  },
  modalButtonConfirmText: {
    fontFamily: typography.fontFamily.semiBold,
    fontSize: typography.sizes.body,
    color: colors.white,
  },
  modalButtonDisabled: {
    backgroundColor: colors.gray400,
  },
  // src/screens/trader/PaymentScreen.style.js - ADD THESE MISSING STYLES

// Add these styles to your existing styles object:

monthlyTotalContainer: {
  marginTop: 8,
  paddingTop: 8,
  borderTopWidth: 1,
  borderTopColor: colors.gray200 || '#E8E8E8',
  width: '100%',
  alignItems: 'center',
},
monthlyTotalText: {
  fontFamily: typography.fontFamily?.medium || 'System',
  fontSize: typography.sizes?.small || 12,
  fontWeight: '500',
  color: colors.gray600 || '#666',
},
alreadyPaidContainer: {
  flex: 1,
  justifyContent: 'center',
  alignItems: 'center',
  padding: 48,
  backgroundColor: colors.white || '#FFFFFF',
},
alreadyPaidTitle: {
  fontFamily: typography.fontFamily?.bold || 'System',
  fontSize: typography.sizes?.title || 24,
  fontWeight: '700',
  color: colors.success || '#28a745',
  marginTop: 16,
},
alreadyPaidSubtext: {
  fontFamily: typography.fontFamily?.regular || 'System',
  fontSize: typography.sizes?.body || 14,
  color: colors.gray600 || '#666',
  textAlign: 'center',
  marginTop: 8,
  marginBottom: 20,
},
goBackButton: {
  backgroundColor: colors.primary || '#1A5F7A',
  paddingHorizontal: 32,
  paddingVertical: 14,
  borderRadius: 30,
},
goBackButtonText: {
  color: colors.white || '#FFFFFF',
  fontFamily: typography.fontFamily?.semiBold || 'System',
  fontSize: typography.sizes?.body || 14,
  fontWeight: '600',
},
modalAmountSubtext: {
  fontFamily: typography.fontFamily?.regular || 'System',
  fontSize: typography.sizes?.small || 11,
  color: colors.gray500 || '#999',
  marginTop: 4,
},
});