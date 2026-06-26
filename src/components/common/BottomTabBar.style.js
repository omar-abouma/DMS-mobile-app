import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#1A5F7A', // Primary color
    paddingTop: 12,        // Increased top padding
    paddingBottom: 16,     // Increased bottom padding
    paddingHorizontal: 8,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontFamily: 'Inter-Medium',
    fontSize: 11,
    marginTop: 4,
  },
  labelActive: {
    color: '#E8B30F', // Secondary color (Gold/Yellow)
  },
  labelInactive: {
    color: 'rgba(255, 255, 255, 0.7)', // White with opacity
  },
});