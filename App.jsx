// App.jsx

import React, { useEffect } from 'react';
import { StatusBar, SafeAreaView, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

// Context Providers
import { AuthProvider } from './src/context/AuthContext';
import { LanguageProvider } from './src/context/LanguageContext';
import { TraderProvider } from './src/context/TraderContext';
import { AIProvider } from './src/context/AIContext';

// Hooks
import { useLanguage } from './src/hooks/useLanguage';

// Styles
import { colors } from './src/config/colors';

// ============================================
// LOCATION TRACKING SERVICE
// ============================================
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
import DeclarationScreen from './src/screens/trader/DeclarationScreen';
import PaymentScreen from './src/screens/trader/PaymentScreen';
import ProfileScreen from './src/screens/trader/ProfileScreen';

// Trader Stack Screens
import DeclarationSuccessScreen from './src/screens/trader/DeclarationSuccessScreen';
import ReceiptScreen from './src/screens/trader/ReceiptScreen';
import PaymentHistoryScreen from './src/screens/trader/PaymentHistoryScreen';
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

// Auth Screens (No Header)
const AUTH_SCREEN_CONFIG = {
  headerShown: false,
};

// Bottom Tab Configuration
const BOTTOM_TAB_CONFIG = {
  tabBarActiveTintColor: '#E8B30F',
  tabBarInactiveTintColor: '#1A5F7A',
  tabBarLabelStyle: {
    fontFamily: 'Inter-Medium',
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
    Declare: focused ? 'file-document' : 'file-document-outline',
    Pay: focused ? 'cash' : 'cash',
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
      Declare: t('declare') || 'Tangaza',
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
      <Tab.Screen name="Declare" component={DeclarationScreen} />
      <Tab.Screen name="Pay" component={PaymentScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
};

// Main App Navigator
const AppNavigator = () => {
  return (
    <Stack.Navigator>
      {/* Auth Screens - No Header */}
      <Stack.Screen name="Splash" component={SplashScreen} options={AUTH_SCREEN_CONFIG} />
      <Stack.Screen name="Landing" component={LandingScreen} options={AUTH_SCREEN_CONFIG} />
      <Stack.Screen name="Login" component={LoginScreen} options={AUTH_SCREEN_CONFIG} />
      <Stack.Screen name="Register" component={RegisterScreen} options={AUTH_SCREEN_CONFIG} />
      <Stack.Screen name="OtpVerification" component={OtpVerificationScreen} options={AUTH_SCREEN_CONFIG} />
      <Stack.Screen name="ForgotPin" component={ForgotPinScreen} options={AUTH_SCREEN_CONFIG} />

      {/* Trader Main - Bottom Tabs */}
      <Stack.Screen name="TraderHome" component={TraderTabs} options={AUTH_SCREEN_CONFIG} />

      {/* Trader Stack Screens - NO HEADER */}
      <Stack.Screen name="DeclarationSuccess" component={DeclarationSuccessScreen} options={AUTH_SCREEN_CONFIG} />
      <Stack.Screen name="Receipt" component={ReceiptScreen} options={AUTH_SCREEN_CONFIG} />
      
      {/* Menu Screens - NO HEADER */}
      <Stack.Screen name="PaymentHistory" component={PaymentHistoryScreen} options={AUTH_SCREEN_CONFIG} />
      <Stack.Screen name="IDCard" component={IDCardScreen} options={AUTH_SCREEN_CONFIG} />
      <Stack.Screen name="ChangePin" component={ChangePinScreen} options={AUTH_SCREEN_CONFIG} />
      <Stack.Screen name="Notifications" component={NotificationScreen} options={AUTH_SCREEN_CONFIG} />

      {/* Appeal Screens */}
      <Stack.Screen name="AppealList" component={AppealListScreen} options={AUTH_SCREEN_CONFIG} />
      <Stack.Screen name="AppealSubmit" component={AppealSubmitScreen} options={AUTH_SCREEN_CONFIG} />
      <Stack.Screen name="AppealDetail" component={AppealDetailScreen} options={AUTH_SCREEN_CONFIG} />

      {/* News Screens */}
      <Stack.Screen name="NewsList" component={NewsListScreen} options={AUTH_SCREEN_CONFIG} />
      <Stack.Screen name="NewsDetail" component={NewsDetailScreen} options={AUTH_SCREEN_CONFIG} />

      {/* AI Assistant Screen */}
      <Stack.Screen name="AIAssistant" component={AIAssistantScreen} options={AUTH_SCREEN_CONFIG} />
    </Stack.Navigator>
  );
};

// ============================================
// Root App Component
// ============================================
const App = () => {
  // ============================================
  // AUTO-START LOCATION TRACKING ON APP LAUNCH
  // ============================================
  useEffect(() => {
    const initLocationTracking = async () => {
      try {
        // Check if user is logged in
        const isLoggedIn = await storage.isLoggedIn();
        console.log('📍 App launch - isLoggedIn:', isLoggedIn);
        
        if (isLoggedIn) {
          // Initialize location tracking silently
          await locationService.initialize();
        }
      } catch (error) {
        console.error('📍 Location init error:', error);
      }
    };

    // Start location tracking when app loads
    initLocationTracking();

    // Optional: Cleanup on app unmount
    return () => {
      // Don't stop tracking on unmount - keep running in background
    };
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
    backgroundColor: colors.white,
  },
});

export default App;