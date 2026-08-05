// src/navigation/navigationConfig.js - PLAIN CODE

import { colors } from '../config/colors';

// Screen names
export const SCREENS = {
  SPLASH: 'Splash',
  LANDING: 'Landing',
  LOGIN: 'Login',
  REGISTER: 'Register',
  OTP_VERIFICATION: 'OtpVerification',
  FORGOT_PIN: 'ForgotPin',
  
  TRADER_HOME: 'TraderHome',
  PAYMENT: 'Payment',
  RECEIPT: 'Receipt',
  PAYMENT_HISTORY: 'PaymentHistory',
  ID_CARD: 'IDCard',
  PROFILE: 'Profile',
  CHANGE_PIN: 'ChangePin',
  NOTIFICATIONS: 'Notifications',
  
  APPEAL_LIST: 'AppealList',
  APPEAL_SUBMIT: 'AppealSubmit',
  APPEAL_DETAIL: 'AppealDetail',
  
  NEWS_LIST: 'NewsList',
  NEWS_DETAIL: 'NewsDetail',
  
  AI_ASSISTANT: 'AIAssistant',
};

// Tab names
export const TABS = {
  HOME: 'Home',
  HISTORY: 'History',
  PAY: 'Pay',
  PROFILE: 'Profile',
};

// Tab icons mapping
export const TAB_ICONS = {
  [TABS.HOME]: { active: 'home', inactive: 'home-outline' },
  [TABS.HISTORY]: { active: 'history', inactive: 'history' },
  [TABS.PAY]: { active: 'cash', inactive: 'cash-outline' },
  [TABS.PROFILE]: { active: 'account', inactive: 'account-outline' },
};

// Header configuration
export const HEADER_CONFIG = {
  headerShown: true,
  headerStyle: {
    backgroundColor: colors.primary,
    elevation: 0,
    shadowOpacity: 0,
  },
  headerTintColor: colors.white,
  headerTitleStyle: {
    fontSize: 18,
    fontWeight: '600',
  },
  headerBackTitleVisible: false,
};

// Auth screens config
export const AUTH_SCREEN_CONFIG = {
  headerShown: false,
};

// Bottom tab configuration
export const BOTTOM_TAB_CONFIG = {
  tabBarActiveTintColor: colors.secondary,
  tabBarInactiveTintColor: colors.white,
  tabBarLabelStyle: {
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