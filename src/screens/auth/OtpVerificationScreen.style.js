import { StyleSheet } from 'react-native';
import { colors } from '../../config/colors';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.gray100,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 50,
    marginLeft: 20,
  },
  
  content: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 20,
  },
  
  iconContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.secondaryBg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  
  title: {
    fontFamily: 'Inter-Bold',
    fontSize: 24,
    color: colors.primary,
    textAlign: 'center',
    marginBottom: 12,
    textDecorationLine: 'none',
  },
  
  subtitle: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: colors.gray600,
    textAlign: 'center',
    marginBottom: 40,
    paddingHorizontal: 20,
    lineHeight: 20,
    textDecorationLine: 'none',
  },
  
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 32,
  },
  
  otpInput: {
    width: 50,
    height: 50,
    borderWidth: 1,
    borderColor: colors.gray300,
    borderRadius: 8,
    fontSize: 20,
    fontFamily: 'Inter-SemiBold',
    color: colors.primary,
    marginHorizontal: 6,
    backgroundColor: colors.white,
    textAlign: 'center',
  },
  
  verifyButton: {
    backgroundColor: colors.primary,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    width: '100%',
    marginBottom: 20,
  },
  
  verifyButtonText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 16,
    color: colors.white,
    textDecorationLine: 'none',
  },
  
  resendContainer: {
    alignItems: 'center',
  },
  
  resendText: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: colors.gray600,
    textDecorationLine: 'none',
  },
  
  resendLink: {
    fontFamily: 'Inter-SemiBold',
    color: colors.primary,
    textDecorationLine: 'none',
  },
  
  disabled: {
    color: colors.gray400,
  },
});