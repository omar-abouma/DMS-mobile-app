// src/components/common/Input.style.js

import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    fontFamily: 'Inter-Medium',
    fontSize: 12,
    color: '#616161',
    marginBottom: 4,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
  },
  inputWrapperFocused: {
    borderColor: '#1A5F7A',
    borderWidth: 2,
  },
  inputWrapperError: {
    borderColor: '#F44336',
  },
  inputWrapperDisabled: {
    backgroundColor: '#F5F5F5',
  },
  input: {
    flex: 1,
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: '#212121',
    paddingVertical: 14,
    paddingHorizontal: 8,
  },
  inputMultiline: {
    textAlignVertical: 'top',
    paddingTop: 14,
    minHeight: 80,
  },
  iconContainer: {
    marginRight: 8,
  },
  errorText: {
    fontFamily: 'Inter-Regular',
    fontSize: 10,
    color: '#F44336',
    marginTop: 4,
  },
});