import { StyleSheet } from 'react-native';
import { colors } from '../../config/colors';

export const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
  },
  watermark: {
    opacity: 0.9,
    resizeMode: 'contain',
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    width: '100%',
    height: '100%',
  },
  container: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.76)',
  },
  
  // Header - WITH CENTERED ICON
  header: {
    paddingTop: 30,
    paddingHorizontal: 20,
    paddingBottom: 20,
    backgroundColor: colors.primary,
    borderBottomWidth: 1,
    borderBottomColor: colors.secondaryDark,
    alignItems: 'center',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    left: 20,
    top: 50,
    zIndex: 1,
  },
  headerIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
    marginTop: 10,
  },
  headerTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 30,
    color: colors.white,
    textAlign: 'center',
    textDecorationLine: 'none',
  },
  headerSubtitle: {
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    color: 'rgba(255,255,255,0.9)',
    marginTop: 5,
    textAlign: 'center',
    textDecorationLine: 'none',
  },
  
  scrollContent: {
    paddingBottom: 40,
  },
  formContainer: {
    padding: 20,
    alignItems: 'center',
  },
  
  iconContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.secondaryBg,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
    marginBottom: 20,
  },
  
  title: {
    fontFamily: 'Inter-Bold',
    fontSize: 24,
    color: colors.primary,
    textAlign: 'center',
    marginBottom: 10,
    textDecorationLine: 'none',
  },
  
  subtitle: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: colors.gray600,
    textAlign: 'center',
    marginBottom: 30,
    paddingHorizontal: 20,
    lineHeight: 20,
    textDecorationLine: 'none',
  },
  
  // OTP Container - Like OtpVerificationScreen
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
  
  inputContainer: {
    width: '100%',
    marginBottom: 20,
  },
  
  inputLabel: {
    fontFamily: 'Inter-Medium',
    fontSize: 14,
    color: colors.gray700,
    marginBottom: 8,
    textDecorationLine: 'none',
  },
  
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.gray300,
    borderRadius: 12,
    backgroundColor: colors.white,
    paddingHorizontal: 12,
  },
  
  inputIcon: {
    marginRight: 10,
  },
  
  input: {
    flex: 1,
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    color: colors.gray900,
    paddingVertical: 14,
  },
  
  sendButton: {
    backgroundColor: colors.primary,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    width: '100%',
    marginTop: 10,
  },
  
  sendButtonText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 16,
    color: colors.white,
    textDecorationLine: 'none',
  },
  
  resendContainer: {
    marginTop: 20,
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
});