import { StyleSheet } from 'react-native';
import { colors } from '../../config/colors';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  
  scrollContent: {
    flexGrow: 1,
  },
  
  // Header
  header: {
    alignItems: 'center',
    paddingTop: 60,
    paddingBottom: 30,
  },
  
  logo: {
    width: 200,
    height: 200,
    marginBottom: 20,
  },
  
  welcomeText: {
    fontFamily: 'Inter-Bold',
    fontSize: 28,
    color: colors.primary,
    textAlign: 'center',
    textDecorationLine: 'none',
  },
  
  subtitle: {
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    color: colors.black,
    textAlign: 'center',
    marginTop: 8,
    textDecorationLine: 'none',
  },
  
  // Form Container
  formContainer: {
    padding: 20,
    marginTop: 20,
  },
  
  // Input Fields
  inputContainer: {
    marginBottom: 16,
  },
  
  inputLabel: {
    fontFamily: 'Inter-Medium',
    fontSize: 14,
    color: colors.black,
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
  
  // Login Button
  loginButton: {
    backgroundColor: colors.primary,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 16,
  },
  
  loginButtonText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 16,
    color: colors.white,
    textDecorationLine: 'none',
  },
  
  // Forgot PIN
  forgotContainer: {
    alignItems: 'center',
    marginTop: 20,
  },
  
  forgotText: {
    fontFamily: 'Inter-Medium',
    fontSize: 14,
    color: colors.primary,
    textDecorationLine: 'none',
  },
  
  // Register Link
  registerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 30,
    paddingVertical: 20,
  },
  
  registerText: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: colors.black,
    textDecorationLine: 'none',
  },
  
  registerLink: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 14,
    color: colors.primary,
    textDecorationLine: 'none',
  },
});