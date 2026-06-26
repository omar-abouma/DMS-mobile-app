// src/components/trader/PaymentMethodCard.style.js

import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  containerSelected: {
    borderColor: '#1A5F7A',
    backgroundColor: '#E6F0F3',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logo: {
    width: 40,
    height: 40,
    marginRight: 12,
  },
  name: {
    fontFamily: 'Inter-Medium',
    fontSize: 16,
    color: '#212121',
  },
  nameSelected: {
    color: '#1A5F7A',
    fontWeight: '600',
  },
  checkIcon: {
    marginLeft: 8,
  },
});