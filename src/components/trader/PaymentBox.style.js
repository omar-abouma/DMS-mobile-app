// src/components/trader/PaymentBox.style.js - COMPLETE WITH PARTIAL PAYMENT STYLES

import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: '#1A5F7A',
    borderRadius: 16,
    marginHorizontal: 16,
    marginVertical: 12,
    overflow: 'hidden',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  touchable: {
    padding: 24,
    alignItems: 'center',
  },
  arrowContainer: {
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontFamily: 'Inter-Bold',
    fontSize: 20,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 8,
  },
  amount: {
    fontFamily: 'Inter-Bold',
    fontSize: 32,
    color: '#E8B30F',
    textAlign: 'center',
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#E8B30F',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 30,
    minWidth: 150,
  },
  buttonText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 14,
    color: '#1A5F7A',
    textAlign: 'center',
  },

  // ============================================
  // ✅ FULLY PAID STATE
  // ============================================
  paidContainer: {
    backgroundColor: '#E8F5E9',
    borderWidth: 2,
    borderColor: '#4CAF50',
  },
  paidContent: {
    padding: 24,
    alignItems: 'center',
  },
  paidTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 20,
    color: '#4CAF50',
    marginTop: 12,
    marginBottom: 4,
  },
  paidSubtitle: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: '#4CAF50',
    marginBottom: 12,
  },
  paidAmount: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 16,
    color: '#1A5F7A',
  },

  // ============================================
  // ✅ PARTIALLY PAID STATE (NEW)
  // ============================================
  partialContainer: {
    backgroundColor: '#FFF8E1',
    borderWidth: 2,
    borderColor: '#FFC107',
    borderRadius: 16,
    marginHorizontal: 16,
    marginVertical: 12,
    overflow: 'hidden',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  partialBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFC107',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 8,
    alignSelf: 'center',
  },
  partialBadgeText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12,
    color: '#1A5F7A',
    marginLeft: 6,
  },
  partialTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 18,
    color: '#D32F2F',
    textAlign: 'center',
    marginBottom: 4,
  },
  partialMessage: {
    fontFamily: 'Inter-Regular',
    fontSize: 13,
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 16,
  },
  partialButton: {
    backgroundColor: '#FFC107',
  },
  partialButtonText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 14,
    color: '#1A5F7A',
    textAlign: 'center',
  },
});