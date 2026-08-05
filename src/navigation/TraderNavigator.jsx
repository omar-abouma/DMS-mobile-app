// src/navigation/TraderNavigator.jsx - FIXED

import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
// ============================================
// ✅ REMOVED: TAB_ICONS (not used anymore)
// ============================================
import { TABS, BOTTOM_TAB_CONFIG, HEADER_CONFIG, SCREENS } from './navigationConfig';
import { useLanguage } from '../hooks/useLanguage';
import { colors } from '../config/colors';

// Import Main Tab Screens
import DashboardScreen from '../screens/trader/DashboardScreen';
import PaymentHistoryScreen from '../screens/trader/PaymentHistoryScreen';
import PaymentScreen from '../screens/trader/PaymentScreen';
import ProfileScreen from '../screens/trader/ProfileScreen';

// Import Stack Screens
import ReceiptScreen from '../screens/trader/ReceiptScreen';
import IDCardScreen from '../screens/trader/IDCardScreen';
import ChangePinScreen from '../screens/trader/ChangePinScreen';
import NotificationScreen from '../screens/trader/NotificationScreen';

// Import Appeal Screens
import AppealListScreen from '../screens/appeal/AppealListScreen';
import AppealSubmitScreen from '../screens/appeal/AppealSubmitScreen';
import AppealDetailScreen from '../screens/appeal/AppealDetailScreen';

// Import News Screens
import NewsListScreen from '../screens/news/NewsListScreen';
import NewsDetailScreen from '../screens/news/NewsDetailScreen';

// Import AI Screen
import AIAssistantScreen from '../screens/ai/AIAssistantScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// Home Stack
const HomeStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="DashboardMain" component={DashboardScreen} />
      <Stack.Screen name={SCREENS.AI_ASSISTANT} component={AIAssistantScreen} options={HEADER_CONFIG} />
      <Stack.Screen name={SCREENS.ID_CARD} component={IDCardScreen} options={HEADER_CONFIG} />
      <Stack.Screen name={SCREENS.NOTIFICATIONS} component={NotificationScreen} options={HEADER_CONFIG} />
    </Stack.Navigator>
  );
};

// History Stack
const HistoryStack = () => {
  const { t } = useLanguage();
  
  return (
    <Stack.Navigator screenOptions={HEADER_CONFIG}>
      <Stack.Screen 
        name="HistoryMain" 
        component={PaymentHistoryScreen} 
        options={{ title: t('payment_history') || 'Historia ya Malipo' }} 
      />
      <Stack.Screen 
        name={SCREENS.RECEIPT} 
        component={ReceiptScreen} 
        options={{ title: 'Receipt' }} 
      />
    </Stack.Navigator>
  );
};

// Pay Stack
const PayStack = () => {
  return (
    <Stack.Navigator screenOptions={HEADER_CONFIG}>
      <Stack.Screen name="PaymentMain" component={PaymentScreen} options={{ title: 'Lipa' }} />
      <Stack.Screen name={SCREENS.RECEIPT} component={ReceiptScreen} options={{ title: 'Receipt' }} />
    </Stack.Navigator>
  );
};

// Profile Stack
const ProfileStack = () => {
  const { t } = useLanguage();
  
  return (
    <Stack.Navigator screenOptions={HEADER_CONFIG}>
      <Stack.Screen name="ProfileMain" component={ProfileScreen} options={{ title: t('profile') || 'Wasifu' }} />
      <Stack.Screen name={SCREENS.ID_CARD} component={IDCardScreen} options={{ title: 'Kitambulisho' }} />
      <Stack.Screen name={SCREENS.CHANGE_PIN} component={ChangePinScreen} options={{ title: 'Badilisha Namba Siri' }} />
      <Stack.Screen name={SCREENS.APPEAL_LIST} component={AppealListScreen} options={{ title: 'Rufaa Zangu' }} />
      <Stack.Screen name={SCREENS.APPEAL_SUBMIT} component={AppealSubmitScreen} options={{ title: 'Wasilisha Rufaa' }} />
      <Stack.Screen name={SCREENS.APPEAL_DETAIL} component={AppealDetailScreen} options={{ title: 'Maelezo ya Rufaa' }} />
      <Stack.Screen name={SCREENS.NEWS_LIST} component={NewsListScreen} options={{ title: 'Habari' }} />
      <Stack.Screen name={SCREENS.NEWS_DETAIL} component={NewsDetailScreen} options={{ title: 'Maelezo ya Habari' }} />
      <Stack.Screen name={SCREENS.AI_ASSISTANT} component={AIAssistantScreen} options={{ headerShown: false }} />
    </Stack.Navigator>
  );
};

const TraderNavigator = () => {
  const { t } = useLanguage();

  const getTabIcon = (routeName, focused) => {
    const icons = {
      Home: focused ? 'home' : 'home-outline',
      History: 'history',
      Pay: focused ? 'cash' : 'cash-outline',
      Profile: focused ? 'account' : 'account-outline',
    };
    return <Icon name={icons[routeName] || 'circle'} size={24} color={focused ? colors.secondary : colors.white} />;
  };

  const tabLabels = {
    Home: t('home') || 'Nyumbani',
    History: t('history') || 'Historia',
    Pay: t('pay') || 'Lipa',
    Profile: t('profile') || 'Wasifu',
  };

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        ...BOTTOM_TAB_CONFIG,
        tabBarIcon: ({ focused }) => getTabIcon(route.name, focused),
        tabBarLabel: tabLabels[route.name] || route.name,
      })}
    >
      <Tab.Screen name={TABS.HOME} component={HomeStack} />
      <Tab.Screen name={TABS.HISTORY} component={HistoryStack} />
      <Tab.Screen name={TABS.PAY} component={PayStack} />
      <Tab.Screen name={TABS.PROFILE} component={ProfileStack} />
    </Tab.Navigator>
  );
};

export default TraderNavigator;