// src/components/trader/TodayLevyCard.style.js - SIMPLE CLEAN

import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    marginTop: 12,
  },
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  categoryBadge: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  categoryText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  categoryLabel: {
    fontSize: 13,
    fontWeight: '500',
    color: '#212121',
  },
  levyLabel: {
    fontSize: 11,
    color: '#999',
    marginTop: 2,
  },
  rightSection: {
    alignItems: 'flex-end',
  },
  levyAmount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1A5F7A',
  },
});