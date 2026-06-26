// src/navigation/navigationConfig.js

import { colors } from '../config/colors';

// Screen names
export const SCREENS = {
  // Auth Screens
  SPLASH: 'Splash',
  LANDING: 'Landing',
  LOGIN: 'Login',
  REGISTER: 'Register',
  OTP_VERIFICATION: 'OtpVerification',
  FORGOT_PIN: 'ForgotPin',
  
  // Trader Screens (Main)
  TRADER_HOME: 'TraderHome',
  DECLARATION: 'Declaration',
  DECLARATION_SUCCESS: 'DeclarationSuccess',
  PAYMENT: 'Payment',
  RECEIPT: 'Receipt',
  PAYMENT_HISTORY: 'PaymentHistory',
  ID_CARD: 'IDCard',
  PROFILE: 'Profile',
  CHANGE_PIN: 'ChangePin',
  NOTIFICATIONS: 'Notifications',
  
  // Appeal Screens
  APPEAL_LIST: 'AppealList',
  APPEAL_SUBMIT: 'AppealSubmit',
  APPEAL_DETAIL: 'AppealDetail',
  
  // News Screens
  NEWS_LIST: 'NewsList',
  NEWS_DETAIL: 'NewsDetail',
  
  // AI Screens
  AI_ASSISTANT: 'AIAssistant',
};

// Tab names
export const TABS = {
  HOME: 'Home',
  DECLARE: 'Declare',
  PAY: 'Pay',
  PROFILE: 'Profile',
};

// Tab icons mapping (using MaterialCommunityIcons)
export const TAB_ICONS = {
  [TABS.HOME]: { active: 'home', inactive: 'home-outline' },
  [TABS.DECLARE]: { active: 'file-document', inactive: 'file-document-outline' },
  [TABS.PAY]: { active: 'cash', inactive: 'cash' },
  [TABS.PROFILE]: { active: 'account', inactive: 'account-outline' },
};

// Header configuration for stack screens
export const HEADER_CONFIG = {
  headerShown: true,
  headerStyle: {
    backgroundColor: colors.primary,
    elevation: 0,
    shadowOpacity: 0,
  },
  headerTintColor: colors.white,
  headerTitleStyle: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 18,
  },
  headerBackTitleVisible: false,
};

// Auth screens config (no header)
export const AUTH_SCREEN_CONFIG = {
  headerShown: false,
};

// Bottom tab configuration
export const BOTTOM_TAB_CONFIG = {
  tabBarActiveTintColor: colors.secondary,
  tabBarInactiveTintColor: colors.white,
  tabBarLabelStyle: {
    fontFamily: 'Inter-Medium',
    fontSize: 11,
    marginTop: 4,
    paddingBottom: 4,
  },
  tabBarStyle: {
    backgroundColor: colors.primary,
    borderTopWidth: 0,
    elevation: 0,
    height: 70,
    paddingTop: 8,
    paddingBottom: 12,
  },
  headerShown: false,
};