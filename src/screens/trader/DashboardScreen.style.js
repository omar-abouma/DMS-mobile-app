// src/screens/trader/DashboardScreen.style.js - COMPLETE

import { StyleSheet } from 'react-native';
import { colors } from '../../config/colors';
import { typography } from '../../config/typography';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.gray100 || '#F5F7FA',
  },
  
  greetingCard: {
    backgroundColor: colors.primary || '#1A5F7A',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 20,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  
  greetingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  
  greetingText: {
    fontFamily: typography.fontFamily?.semiBold || 'Inter-SemiBold',
    fontSize: 20,
    color: colors.white || '#FFFFFF',
    marginBottom: 2,
  },
  
  traderIdText: {
    fontFamily: typography.fontFamily?.regular || 'Inter-Regular',
    fontSize: 13,
    color: 'rgba(255,255,255,0.8)',
  },
  
  businessBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.25)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  businessBadgeText: {
    fontFamily: typography.fontFamily?.medium || 'Inter-Medium',
    fontSize: 14,
    color: colors.white || '#FFFFFF',
    fontWeight: '600',
    marginLeft: 6,
  },
  businessBadgePaid: {
    backgroundColor: 'rgba(76, 175, 80, 0.8)',
    borderColor: '#4CAF50',
  },
  businessBadgePartial: {
    backgroundColor: 'rgba(255, 193, 7, 0.8)',
    borderColor: '#FFC107',
  },
  businessBadgeUnpaid: {
    backgroundColor: 'rgba(239, 68, 68, 0.7)',
    borderColor: '#EF4444',
  },
  
  paymentBoxContainer: {
    marginHorizontal: 16,
    marginTop: 8,
  },
  
  quickActionsSection: {
    paddingHorizontal: 16,
    marginTop: 16,
    marginBottom: 8,
  },
  
  sectionTitle: {
    fontFamily: typography.fontFamily?.semiBold || 'Inter-SemiBold',
    fontSize: 16,
    color: colors.textPrimary || '#1F2937',
    marginBottom: 12,
  },
  
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  
  bottomSpacer: {
    height: 20,
  },
});