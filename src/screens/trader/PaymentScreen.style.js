// src/screens/trader/PaymentScreen.style.js - COMPLETE

import { StyleSheet } from 'react-native';
import { colors } from '../../config/colors';
import { typography } from '../../config/typography';
import { spacing } from '../../config/spacing';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.gray100 || '#F5F7FA',
  },
  
  scrollContent: {
    paddingBottom: spacing.xxl || 40,
  },
  
  bannerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primaryBg || '#E8F4FD',
    paddingHorizontal: spacing.base || 16,
    paddingVertical: spacing.md || 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.primaryLight || '#D4E8F5',
    marginBottom: spacing.md || 12,
  },
  bannerIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.white || '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md || 12,
  },
  bannerContent: {
    flex: 1,
  },
  bannerTitle: {
    fontFamily: typography.fontFamily?.semiBold || 'Inter-SemiBold',
    fontSize: typography.sizes?.heading || 18,
    color: colors.primary || '#1A5F7A',
    marginBottom: 2,
  },
  bannerSubtitle: {
    fontFamily: typography.fontFamily?.regular || 'Inter-Regular',
    fontSize: typography.sizes?.small || 14,
    color: colors.gray600 || '#6B7280',
  },
  
  partialBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEF3C7',
    paddingHorizontal: spacing.base || 16,
    paddingVertical: spacing.sm || 10,
    marginHorizontal: spacing.base || 16,
    marginBottom: spacing.md || 12,
    borderRadius: spacing.radius?.lg || 12,
    borderWidth: 1,
    borderColor: '#F59E0B',
  },
  partialBannerText: {
    fontFamily: typography.fontFamily?.medium || 'Inter-Medium',
    fontSize: typography.sizes?.small || 13,
    color: '#92400E',
    marginLeft: spacing.sm || 8,
    flex: 1,
  },
  
  amountCard: {
    backgroundColor: colors.white || '#FFFFFF',
    borderRadius: spacing.radius?.xl || 16,
    padding: spacing.lg || 20,
    alignItems: 'center',
    marginHorizontal: spacing.base || 16,
    marginBottom: spacing.xl || 24,
    shadowColor: colors.black || '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  amountLabel: {
    fontFamily: typography.fontFamily?.regular || 'Inter-Regular',
    fontSize: typography.sizes?.body || 16,
    color: colors.gray600 || '#6B7280',
    marginBottom: spacing.sm || 8,
  },
  amountValue: {
    fontFamily: typography.fontFamily?.bold || 'Inter-Bold',
    fontSize: 32,
    color: colors.primary || '#1A5F7A',
    marginBottom: spacing.xs || 4,
  },
  
  businessInfoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    paddingVertical: 4,
    paddingHorizontal: 12,
    backgroundColor: colors.gray100 || '#F5F7FA',
    borderRadius: 16,
  },
  businessInfoText: {
    fontFamily: typography.fontFamily?.medium || 'Inter-Medium',
    fontSize: 12,
    color: colors.primary || '#1A5F7A',
    marginRight: 4,
  },
  
  monthlyTotalContainer: {
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: colors.gray200 || '#E8E8E8',
    width: '100%',
    alignItems: 'center',
  },
  monthlyTotalText: {
    fontFamily: typography.fontFamily?.medium || 'Inter-Medium',
    fontSize: typography.sizes?.small || 12,
    color: colors.gray600 || '#6B7280',
  },
  
  sectionTitle: {
    fontFamily: typography.fontFamily?.semiBold || 'Inter-SemiBold',
    fontSize: typography.sizes?.heading || 18,
    color: colors.textPrimary || '#1F2937',
    marginHorizontal: spacing.base || 16,
    marginBottom: spacing.md || 12,
  },
  
  confirmButtonWrapper: {
    marginHorizontal: spacing.base || 16,
    marginTop: spacing.xl || 24,
    marginBottom: spacing.xxl || 40,
    alignSelf: 'center',
    width: '90%',
  },
  confirmButtonInner: {
    backgroundColor: colors.primary || '#1A5F7A',
    borderRadius: spacing.radius?.round || 30,
    paddingVertical: spacing.md || 12,
    paddingHorizontal: spacing.xl || 24,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: spacing.sm || 8,
  },
  confirmButtonText: {
    fontFamily: typography.fontFamily?.semiBold || 'Inter-SemiBold',
    fontSize: typography.sizes?.body || 16,
    color: colors.white || '#FFFFFF',
  },
  confirmButtonIcon: {
    marginRight: spacing.xs || 4,
  },
  confirmButtonDisabled: {
    opacity: 0.6,
  },
  
  alreadyPaidContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 48,
    backgroundColor: colors.white || '#FFFFFF',
  },
  alreadyPaidTitle: {
    fontFamily: typography.fontFamily?.bold || 'Inter-Bold',
    fontSize: typography.sizes?.title || 24,
    color: colors.success || '#28a745',
    marginTop: 16,
  },
  alreadyPaidSubtext: {
    fontFamily: typography.fontFamily?.regular || 'Inter-Regular',
    fontSize: typography.sizes?.body || 14,
    color: colors.gray600 || '#6B7280',
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 20,
  },
  
  noBusinessContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 48,
    backgroundColor: colors.white || '#FFFFFF',
  },
  noBusinessTitle: {
    fontFamily: typography.fontFamily?.bold || 'Inter-Bold',
    fontSize: typography.sizes?.title || 24,
    color: colors.textPrimary || '#1F2937',
    marginTop: 16,
  },
  noBusinessText: {
    fontFamily: typography.fontFamily?.regular || 'Inter-Regular',
    fontSize: typography.sizes?.body || 14,
    color: colors.gray600 || '#6B7280',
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
    fontFamily: typography.fontFamily?.semiBold || 'Inter-SemiBold',
    fontSize: typography.sizes?.body || 14,
  },
  
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    backgroundColor: colors.white || '#FFFFFF',
    borderRadius: spacing.radius?.xl || 16,
    width: '85%',
    maxWidth: 400,
    overflow: 'hidden',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.lg || 20,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray200 || '#E5E7EB',
  },
  modalTitle: {
    fontFamily: typography.fontFamily?.semiBold || 'Inter-SemiBold',
    fontSize: typography.sizes?.heading || 18,
    color: colors.textPrimary || '#1F2937',
  },
  modalContent: {
    padding: spacing.lg || 20,
  },
  modalAmountCard: {
    backgroundColor: colors.gray100 || '#F5F7FA',
    borderRadius: spacing.radius?.lg || 12,
    padding: spacing.md || 12,
    alignItems: 'center',
    marginBottom: spacing.md || 12,
  },
  modalAmountLabel: {
    fontFamily: typography.fontFamily?.regular || 'Inter-Regular',
    fontSize: typography.sizes?.small || 14,
    color: colors.gray600 || '#6B7280',
    marginBottom: spacing.xs || 4,
  },
  modalAmount: {
    fontFamily: typography.fontFamily?.bold || 'Inter-Bold',
    fontSize: 24,
    color: colors.primary || '#1A5F7A',
  },
  modalAmountSubtext: {
    fontFamily: typography.fontFamily?.regular || 'Inter-Regular',
    fontSize: typography.sizes?.small || 11,
    color: colors.gray500 || '#9CA3AF',
    marginTop: 4,
  },
  modalMethodCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.md || 12,
    backgroundColor: colors.gray100 || '#F5F7FA',
    borderRadius: spacing.radius?.lg || 12,
    marginBottom: spacing.lg || 20,
  },
  modalMethodLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm || 8,
  },
  modalMethodLogo: {
    width: 30,
    height: 30,
  },
  modalMethodLabel: {
    fontFamily: typography.fontFamily?.regular || 'Inter-Regular',
    fontSize: typography.sizes?.body || 16,
    color: colors.gray600 || '#6B7280',
  },
  modalMethod: {
    fontFamily: typography.fontFamily?.semiBold || 'Inter-SemiBold',
    fontSize: typography.sizes?.body || 16,
    color: colors.primary || '#1A5F7A',
  },
  pinLabel: {
    fontFamily: typography.fontFamily?.medium || 'Inter-Medium',
    fontSize: typography.sizes?.body || 16,
    color: colors.textPrimary || '#1F2937',
    marginBottom: spacing.md || 12,
    textAlign: 'center',
  },
  pinDotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: spacing.lg || 20,
  },
  pinDot: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: colors.gray100 || '#F5F7FA',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: spacing.sm || 8,
    borderWidth: 1,
    borderColor: colors.gray300 || '#D1D5DB',
  },
  pinDotFilled: {
    borderColor: colors.primary || '#1A5F7A',
    backgroundColor: colors.primaryBg || '#E8F4FD',
  },
  pinDotText: {
    fontSize: 28,
    color: colors.primary || '#1A5F7A',
  },
  pinKeyboard: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  pinKey: {
    width: '30%',
    paddingVertical: spacing.md || 12,
    alignItems: 'center',
    margin: 4,
    backgroundColor: colors.gray100 || '#F5F7FA',
    borderRadius: spacing.radius?.md || 8,
  },
  pinKeyText: {
    fontFamily: typography.fontFamily?.semiBold || 'Inter-SemiBold',
    fontSize: 24,
    color: colors.primary || '#1A5F7A',
  },
  pinKeyDisabled: {
    color: colors.gray400 || '#9CA3AF',
  },
  emptyKey: {
    width: 60,
  },
  
  processingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xxxl || 48,
    backgroundColor: colors.white || '#FFFFFF',
  },
  processingTitle: {
    fontFamily: typography.fontFamily?.bold || 'Inter-Bold',
    fontSize: typography.sizes?.title || 24,
    color: colors.primary || '#1A5F7A',
    marginTop: spacing.xl || 24,
    marginBottom: spacing.sm || 8,
    textAlign: 'center',
  },
  processingMessage: {
    fontFamily: typography.fontFamily?.regular || 'Inter-Regular',
    fontSize: typography.sizes?.body || 16,
    color: colors.textSecondary || '#6B7280',
    textAlign: 'center',
    marginBottom: spacing.md || 12,
    paddingHorizontal: spacing.lg || 20,
  },
  processingSubtext: {
    fontFamily: typography.fontFamily?.regular || 'Inter-Regular',
    fontSize: typography.sizes?.small || 14,
    color: colors.gray500 || '#9CA3AF',
    textAlign: 'center',
    marginTop: spacing.sm || 8,
  },
  
  modalFooter: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: colors.gray200 || '#E5E7EB',
  },
  modalButton: {
    flex: 1,
    paddingVertical: spacing.md || 12,
    alignItems: 'center',
  },
  modalButtonCancel: {
    backgroundColor: colors.white || '#FFFFFF',
  },
  modalButtonCancelText: {
    fontFamily: typography.fontFamily?.semiBold || 'Inter-SemiBold',
    fontSize: typography.sizes?.body || 16,
    color: colors.gray600 || '#6B7280',
  },
  modalButtonConfirm: {
    backgroundColor: colors.primary || '#1A5F7A',
  },
  modalButtonConfirmText: {
    fontFamily: typography.fontFamily?.semiBold || 'Inter-SemiBold',
    fontSize: typography.sizes?.body || 16,
    color: colors.white || '#FFFFFF',
  },
  modalButtonDisabled: {
    backgroundColor: colors.gray400 || '#9CA3AF',
  },
});