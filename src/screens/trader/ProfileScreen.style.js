// src/screens/trader/ProfileScreen.style.js - WITH BUSINESS SUPPORT (NO ERRORS)

import { StyleSheet } from 'react-native';
import { colors } from '../../config/colors';
import { typography } from '../../config/typography';
import { spacing } from '../../config/spacing';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background || '#F5F7FA',
  },

  // ============================================
  // BANNER
  // ============================================
  bannerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.base || 16,
    paddingVertical: spacing.md || 12,
    backgroundColor: colors.white || '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: colors.border || '#E8E8E8',
    marginBottom: spacing.sm || 8,
  },
  bannerIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primaryBg || '#E8F0F3',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md || 12,
  },
  bannerContent: {
    flex: 1,
  },
  bannerTitle: {
    fontSize: typography.sizes?.heading || 18,
    fontWeight: '600',
    color: colors.textPrimary || '#212121',
  },
  bannerSubtitle: {
    fontSize: typography.sizes?.small || 12,
    color: colors.gray500 || '#999',
  },
  editIconButton: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: colors.primaryBg || '#E8F0F3',
  },

  // ============================================
  // LOADING
  // ============================================
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.white || '#FFFFFF',
  },
  loadingText: {
    marginTop: spacing.md || 12,
    fontSize: typography.sizes?.body || 14,
    color: colors.gray500 || '#999',
  },
  scrollContent: {
    paddingBottom: spacing.xxxl || 40,
  },

  // ============================================
  // PROFILE HEADER
  // ============================================
  profileHeader: {
    alignItems: 'center',
    paddingVertical: spacing.lg || 16,
    paddingHorizontal: spacing.base || 16,
    backgroundColor: 'transparent',
  },
  avatarContainer: {
    marginBottom: spacing.sm || 8,
  },
  userName: {
    fontSize: typography.sizes?.h2 || 22,
    fontWeight: 'bold',
    color: colors.textPrimary || '#212121',
  },
  userId: {
    fontSize: typography.sizes?.small || 14,
    color: colors.gray500 || '#999',
    marginBottom: spacing.md || 12,
  },
  userStats: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl || 32,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statLabel: {
    fontSize: typography.sizes?.caption || 10,
    color: colors.gray500 || '#999',
    marginBottom: 2,
  },
  statValue: {
    fontSize: typography.sizes?.body || 14,
    fontWeight: '600',
    color: colors.textPrimary || '#212121',
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: colors.border || '#E0E0E0',
    marginHorizontal: spacing.md || 12,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },

  // ============================================
  // BUSINESS SECTION
  // ============================================
  businessSection: {
    backgroundColor: colors.white || '#FFFFFF',
    marginHorizontal: spacing.base || 16,
    marginTop: spacing.md || 12,
    paddingHorizontal: spacing.lg || 16,
    paddingVertical: spacing.md || 12,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 3,
    elevation: 1,
  },
  businessHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md || 10,
  },
  businessTitle: {
    fontSize: typography.sizes?.body || 14,
    fontWeight: '600',
    color: colors.textPrimary || '#212121',
  },
  businessViewAll: {
    fontSize: typography.sizes?.small || 12,
    color: colors.primary || '#1A5F7A',
    fontWeight: '500',
  },
  businessStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: spacing.sm || 8,
    backgroundColor: colors.gray50 || '#F8FAFC',
    borderRadius: 8,
    marginBottom: spacing.md || 10,
  },
  businessStatItem: {
    alignItems: 'center',
  },
  businessStatNumber: {
    fontSize: typography.sizes?.heading || 16,
    fontWeight: 'bold',
    color: colors.textPrimary || '#212121',
  },
  businessStatNumberPaid: {
    color: '#10B981',
  },
  businessStatNumberExcused: {
    color: '#F59E0B',
  },
  businessStatNumberUnpaid: {
    color: '#EF4444',
  },
  businessStatNumberLevy: {
    color: '#1A5F7A',
  },
  businessStatLabel: {
    fontSize: typography.sizes?.caption || 10,
    color: colors.gray500 || '#999',
    marginTop: 2,
  },
  businessLevyInfo: {
    backgroundColor: colors.primaryBg || '#E8F0F3',
    borderRadius: 8,
    paddingVertical: 6,
    paddingHorizontal: 12,
    marginBottom: 10,
    alignItems: 'center',
  },
  businessLevyText: {
    fontSize: typography.sizes?.body || 13,
    fontWeight: '500',
    color: colors.primary || '#1A5F7A',
  },
  noBusinessText: {
    fontSize: typography.sizes?.body || 14,
    color: colors.gray500 || '#999',
    textAlign: 'center',
    paddingVertical: spacing.md || 12,
  },
  businessPreview: {
    borderTopWidth: 1,
    borderTopColor: colors.border || '#F0F0F0',
    paddingTop: spacing.sm || 8,
  },
  businessPreviewItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.xs || 4,
  },
  businessPreviewLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  businessDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 10,
  },
  businessPreviewName: {
    fontSize: typography.sizes?.body || 13,
    fontWeight: '500',
    color: colors.textPrimary || '#212121',
  },
  businessPreviewCategory: {
    fontSize: typography.sizes?.caption || 10,
    color: colors.gray500 || '#999',
  },
  businessPreviewStatus: {
    fontSize: 14,
    marginLeft: 8,
  },
  businessMore: {
    fontSize: typography.sizes?.caption || 11,
    color: colors.gray500 || '#999',
    textAlign: 'center',
    marginTop: spacing.xs || 4,
  },

  // ============================================
  // DETAILS SECTION
  // ============================================
  detailsSection: {
    paddingHorizontal: spacing.base || 16,
    paddingVertical: spacing.md || 12,
    backgroundColor: 'transparent',
  },
  detailsTitle: {
    fontSize: typography.sizes?.body || 14,
    fontWeight: '600',
    color: colors.textPrimary || '#212121',
    marginBottom: spacing.md || 12,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm || 8,
    borderBottomWidth: 1,
    borderBottomColor: colors.border || '#F0F0F0',
  },
  detailIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.primaryBg || '#E8F0F3',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md || 12,
  },
  detailInfo: {
    flex: 1,
  },
  detailLabel: {
    fontSize: typography.sizes?.caption || 10,
    color: colors.gray500 || '#999',
  },
  detailValue: {
    fontSize: typography.sizes?.body || 14,
    color: colors.textPrimary || '#212121',
    fontWeight: '500',
  },

  // ============================================
  // MENU SECTION
  // ============================================
  menuSection: {
    backgroundColor: colors.white || '#FFFFFF',
    marginHorizontal: spacing.base || 16,
    marginTop: spacing.base || 12,
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 3,
    elevation: 1,
  },
  menuSectionTitle: {
    fontSize: typography.sizes?.small || 12,
    fontWeight: '600',
    color: colors.gray500 || '#999',
    paddingHorizontal: spacing.lg || 16,
    paddingTop: spacing.md || 12,
    paddingBottom: spacing.sm || 8,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg || 16,
    paddingVertical: spacing.md || 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border || '#F0F0F0',
  },
  menuItemLast: {
    borderBottomWidth: 0,
  },
  menuIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md || 12,
  },
  menuContent: {
    flex: 1,
  },
  menuLabel: {
    fontSize: typography.sizes?.body || 14,
    color: colors.textPrimary || '#212121',
  },
  languageToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.gray100 || '#F5F5F5',
    borderRadius: 16,
    paddingHorizontal: 6,
    paddingVertical: 3,
  },
  languageText: {
    fontSize: 12,
    fontWeight: '500',
    color: colors.gray500 || '#999',
    paddingHorizontal: 6,
  },
  languageActive: {
    color: colors.primary || '#1A5F7A',
    fontWeight: '600',
  },
  languageDivider: {
    width: 1,
    height: 14,
    backgroundColor: colors.border || '#DDD',
  },

  // ============================================
  // LOGOUT BUTTON
  // ============================================
  logoutButton: {
    marginHorizontal: spacing.base || 16,
    marginTop: spacing.md || 12,
    marginBottom: spacing.xl || 32,
    borderRadius: 12,
    overflow: 'hidden',
  },
  logoutButtonInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.error || '#dc3545',
    paddingVertical: spacing.md || 14,
    borderRadius: 12,
  },
  logoutButtonText: {
    fontSize: typography.sizes?.body || 14,
    fontWeight: '600',
    color: colors.white || '#FFFFFF',
    marginLeft: spacing.sm || 8,
  },

  // ============================================
  // MODAL STYLES
  // ============================================
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 24,
    width: '90%',
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#212121',
  },
  modalClose: {
    padding: 4,
  },
  modalField: {
    marginBottom: 16,
  },
  modalLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#666',
    marginBottom: 6,
  },
  modalInput: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: '#212121',
    backgroundColor: '#F8F9FA',
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  modalButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalButtonCancel: {
    backgroundColor: '#F5F5F5',
    marginRight: 8,
  },
  modalButtonCancelText: {
    fontSize: 15,
    fontWeight: '500',
    color: '#666',
  },
  modalButtonSave: {
    backgroundColor: '#1A5F7A',
    marginLeft: 8,
  },
  modalButtonSaveText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});