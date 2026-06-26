// src/navigation/AuthNavigator.jsx

import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SCREENS, AUTH_SCREEN_CONFIG } from './navigationConfig';

// Import Auth Screens
import SplashScreen from '../screens/auth/SplashScreen';
import LandingScreen from '../screens/auth/LandingScreen';
import LoginScreen from '../screens/auth/LoginScreen';
import RegisterScreen from '../screens/auth/RegisterScreen';
import OtpVerificationScreen from '../screens/auth/OtpVerificationScreen';
import ForgotPinScreen from '../screens/auth/ForgotPinScreen';

const Stack = createNativeStackNavigator();

const AuthNavigator = () => {
  return (
    <Stack.Navigator
      initialRouteName={SCREENS.SPLASH}
      screenOptions={AUTH_SCREEN_CONFIG}
    >
      <Stack.Screen name={SCREENS.SPLASH} component={SplashScreen} />
      <Stack.Screen name={SCREENS.LANDING} component={LandingScreen} />
      <Stack.Screen name={SCREENS.LOGIN} component={LoginScreen} />
      <Stack.Screen name={SCREENS.REGISTER} component={RegisterScreen} />
      <Stack.Screen name={SCREENS.OTP_VERIFICATION} component={OtpVerificationScreen} />
      <Stack.Screen name={SCREENS.FORGOT_PIN} component={ForgotPinScreen} />
    </Stack.Navigator>
  );
};

export default AuthNavigator;