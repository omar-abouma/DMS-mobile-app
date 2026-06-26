// src/components/trader/TodayLevyCard.style.js

import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 8,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  categoryContainer: {
    flex: 1,
  },
  levyContainer: {
    flex: 1,
    alignItems: 'flex-end',
  },
  levyLabel: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#757575',
    marginBottom: 4,
  },
  levyAmount: {
    fontFamily: 'Inter-Bold',
    fontSize: 18,
    color: '#1A5F7A',
  },
  divider: {
    height: 1,
    backgroundColor: '#EEEEEE',
    marginVertical: 12,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  infoText: {
    fontFamily: 'Inter-Regular',
    fontSize: 11,
    color: '#757575',
  },
});