// src/components/common/PinKeyboard.style.js

import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginVertical: 16,
  },
  keyWrapper: {
    width: '33.33%',
    alignItems: 'center',
    marginVertical: 4,
  },
  key: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    justifyContent: 'center',
    margin: 4,
  },
  keyText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 24,
    color: '#1A5F7A',
  },
});