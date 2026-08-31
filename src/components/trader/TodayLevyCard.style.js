// src/components/trader/TodayLevyCard.style.js - UPDATED

import { StyleSheet } from 'react-native';
import { colors } from '../../config/colors';

export const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    marginTop: 12,
  },
  
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },

  // ==========================================
  // INDICATOR ROW
  // ==========================================
  indicatorRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  // ==========================================
  // PROFILE CIRCLE - SINGLE COLOR
  // ==========================================
  profileCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    overflow: 'hidden',
    marginRight: 14,
    borderWidth: 2,
    borderColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },

  // ==========================================
  // SPLIT CIRCLE - TWO COLORS
  // ==========================================
  halfCircleLeft: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: 22,
    height: 44,
  },
  halfCircleRight: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 22,
    height: 44,
  },

  // ==========================================
  // SPLIT CIRCLE - THREE COLORS
  // ==========================================
  thirdCircleTop: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: 44,
    height: 22,
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
  },
  thirdCircleBottomLeft: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    width: 22,
    height: 22,
    borderBottomLeftRadius: 22,
  },
  thirdCircleBottomRight: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 22,
    height: 22,
    borderBottomRightRadius: 22,
  },

  // ==========================================
  // CONTENT WRAPPER
  // ==========================================
  contentWrapper: {
    flex: 1,
  },

  contentRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  // ==========================================
  // CATEGORY TEXT
  // ==========================================
  categoryText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPrimary || '#1F2937',
  },

  // ==========================================
  // AMOUNT WRAPPER
  // ==========================================
  amountWrapper: {
    alignItems: 'flex-end',
  },

  amountText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.primary || '#1A5F7A',
  },

  amountLabel: {
    fontSize: 10,
    color: colors.textSecondary || '#6B7280',
    marginTop: 1,
  },
});