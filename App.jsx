// App.jsx - FIXED HOOKS ORDER

// ============================================
// ✅ COMPLETE CONSOLE SILENCING
// ============================================
console.log = () => {};
console.info = () => {};
console.debug = () => {};
console.warn = () => {};
console.error = () => {};
console.trace = () => {};
console.dir = () => {};
console.table = () => {};
console.group = () => {};
console.groupEnd = () => {};
console.time = () => {};
console.timeEnd = () => {};
console.assert = () => {};
// ============================================

import React, { useEffect } from 'react';
import { StatusBar, SafeAreaView, StyleSheet, View, ActivityIndicator } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

// Context Providers
import { AuthProvider, useAuth } from './src/context/AuthContext';
import { LanguageProvider } from './src/context/LanguageContext';
import { TraderProvider } from './src/context/TraderContext';
import { AIProvider } from './src/context/AIContext';

// Hooks
import { useLanguage } from './src/hooks/useLanguage';

// Styles
import { colors } from './src/config/colors';

// Location Tracking
import { storage } from './src/services/storage';
import locationService from './src/services/locationService';

// Auth Screens
import SplashScreen from './src/screens/auth/SplashScreen';
import LandingScreen from './src/screens/auth/LandingScreen';
import LoginScreen from './src/screens/auth/LoginScreen';
import RegisterScreen from './src/screens/auth/RegisterScreen';
import OtpVerificationScreen from './src/screens/auth/OtpVerificationScreen';
import ForgotPinScreen from './src/screens/auth/ForgotPinScreen';

// Trader Main Screens (Bottom Tab)
import DashboardScreen from './src/screens/trader/DashboardScreen';
import PaymentHistoryScreen from './src/screens/trader/PaymentHistoryScreen';
import PaymentScreen from './src/screens/trader/PaymentScreen';
import ProfileScreen from './src/screens/trader/ProfileScreen';

// Trader Stack Screens
import ReceiptScreen from './src/screens/trader/ReceiptScreen';
import IDCardScreen from './src/screens/trader/IDCardScreen';
import ChangePinScreen from './src/screens/trader/ChangePinScreen';
import NotificationScreen from './src/screens/trader/NotificationScreen';

// Appeal Screens
import AppealListScreen from './src/screens/appeal/AppealListScreen';
import AppealSubmitScreen from './src/screens/appeal/AppealSubmitScreen';
import AppealDetailScreen from './src/screens/appeal/AppealDetailScreen';

// News Screens
import NewsListScreen from './src/screens/news/NewsListScreen';
import NewsDetailScreen from './src/screens/news/NewsDetailScreen';

// AI Screen
import AIAssistantScreen from './src/screens/ai/AIAssistantScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Auth Screens Config
const AUTH_SCREEN_CONFIG = {
  headerShown: false,
};

// Bottom Tab Configuration
const BOTTOM_TAB_CONFIG = {
  tabBarActiveTintColor: '#E8B30F',
  tabBarInactiveTintColor: '#1A5F7A',
  tabBarLabelStyle: {
    fontSize: 13,
    marginTop: 4,
    paddingBottom: 4,
  },
  tabBarStyle: {
    backgroundColor: '#e6f0f395',
    borderTopWidth: 0,
    elevation: 0,
    height: 80,
    paddingTop: 8,
    paddingBottom: 12,
  },
  headerShown: false,
};

// Tab Icons
const getTabIcon = (routeName, focused, color) => {
  const icons = {
    Home: focused ? 'home' : 'home-outline',
    History: 'history',
    Pay: focused ? 'cash' : 'cash-outline',
    Profile: focused ? 'account' : 'account-outline',
  };
  return <Icon name={icons[routeName] || 'circle'} size={24} color={color} />;
};

// Bottom Tab Navigator with Language Support
const TraderTabs = () => {
  const { t } = useLanguage();
  
  const getTabLabel = (tabName) => {
    const labels = {
      Home: t('home') || 'Nyumbani',
      History: t('history') || 'Historia',
      Pay: t('pay') || 'Lipa',
      Profile: t('profile') || 'Wasifu',
    };
    return labels[tabName];
  };

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        ...BOTTOM_TAB_CONFIG,
        tabBarIcon: ({ focused, color }) => getTabIcon(route.name, focused, color),
        tabBarLabel: getTabLabel(route.name),
      })}
    >
      <Tab.Screen name="Home" component={DashboardScreen} />
      <Tab.Screen name="History" component={PaymentHistoryScreen} />
      <Tab.Screen name="Pay" component={PaymentScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
};

// ============================================
// ✅ APP NAVIGATOR - FIXED HOOKS ORDER
// ============================================
const AppNavigator = () => {
  // ✅ ALL HOOKS MUST BE CALLED BEFORE ANY CONDITIONAL RETURNS
  const { isAuthenticated, isLoading, sessionExpired, clearSessionExpired } = useAuth();

  // Handle session expiration - auto logout
  useEffect(() => {
    if (sessionExpired) {
      clearSessionExpired();
    }
  }, [sessionExpired, clearSessionExpired]);

  // ✅ AFTER all hooks, we can do conditional rendering
  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primary || '#1A5F7A'} />
      </View>
    );
  }

  return (
    <Stack.Navigator>
      {isAuthenticated ? (
        // ✅ AUTHENTICATED - Show Main App
        <>
          <Stack.Screen name="TraderHome" component={TraderTabs} options={AUTH_SCREEN_CONFIG} />
          <Stack.Screen name="Receipt" component={ReceiptScreen} options={AUTH_SCREEN_CONFIG} />
          <Stack.Screen name="IDCard" component={IDCardScreen} options={AUTH_SCREEN_CONFIG} />
          <Stack.Screen name="ChangePin" component={ChangePinScreen} options={AUTH_SCREEN_CONFIG} />
          <Stack.Screen name="Notifications" component={NotificationScreen} options={AUTH_SCREEN_CONFIG} />
          <Stack.Screen name="AppealList" component={AppealListScreen} options={AUTH_SCREEN_CONFIG} />
          <Stack.Screen name="AppealSubmit" component={AppealSubmitScreen} options={AUTH_SCREEN_CONFIG} />
          <Stack.Screen name="AppealDetail" component={AppealDetailScreen} options={AUTH_SCREEN_CONFIG} />
          <Stack.Screen name="NewsList" component={NewsListScreen} options={AUTH_SCREEN_CONFIG} />
          <Stack.Screen name="NewsDetail" component={NewsDetailScreen} options={AUTH_SCREEN_CONFIG} />
          <Stack.Screen name="AIAssistant" component={AIAssistantScreen} options={AUTH_SCREEN_CONFIG} />
        </>
      ) : (
        // ❌ UNAUTHENTICATED - Show Auth Screens
        <>
          <Stack.Screen name="Splash" component={SplashScreen} options={AUTH_SCREEN_CONFIG} />
          <Stack.Screen name="Landing" component={LandingScreen} options={AUTH_SCREEN_CONFIG} />
          <Stack.Screen name="Login" component={LoginScreen} options={AUTH_SCREEN_CONFIG} />
          <Stack.Screen name="Register" component={RegisterScreen} options={AUTH_SCREEN_CONFIG} />
          <Stack.Screen name="OtpVerification" component={OtpVerificationScreen} options={AUTH_SCREEN_CONFIG} />
          <Stack.Screen name="ForgotPin" component={ForgotPinScreen} options={AUTH_SCREEN_CONFIG} />
        </>
      )}
    </Stack.Navigator>
  );
};

// ============================================
// ✅ ROOT APP COMPONENT
// ============================================
const App = () => {
  useEffect(() => {
    const initLocationTracking = async () => {
      try {
        const isLoggedIn = await storage.isLoggedIn();
        if (isLoggedIn) {
          await locationService.initialize();
        }
      } catch (error) {
        // Silent error
      }
    };
    initLocationTracking();
    return () => {};
  }, []);

  return (
    <LanguageProvider>
      <AuthProvider>
        <TraderProvider>
          <AIProvider>
            <StatusBar barStyle="light-content" backgroundColor="#1A5F7A" />
            <SafeAreaView style={styles.container}>
              <NavigationContainer>
                <AppNavigator />
              </NavigationContainer>
            </SafeAreaView>
          </AIProvider>
        </TraderProvider>
      </AuthProvider>
    </LanguageProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white || '#FFFFFF',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.white || '#FFFFFF',
  },
});

export default App;