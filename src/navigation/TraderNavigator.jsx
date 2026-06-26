// src/navigation/TraderNavigator.jsx

import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { TABS, TAB_ICONS, BOTTOM_TAB_CONFIG, HEADER_CONFIG, SCREENS } from './navigationConfig';
import { useLanguage } from '../hooks/useLanguage';
import { colors } from '../config/colors';

// Import Main Tab Screens
import DashboardScreen from '../screens/trader/DashboardScreen';
import DeclarationScreen from '../screens/trader/DeclarationScreen';
import PaymentScreen from '../screens/trader/PaymentScreen';
import ProfileScreen from '../screens/trader/ProfileScreen';

// Import Stack Screens
import DeclarationSuccessScreen from '../screens/trader/DeclarationSuccessScreen';
import ReceiptScreen from '../screens/trader/ReceiptScreen';
import PaymentHistoryScreen from '../screens/trader/PaymentHistoryScreen';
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

// Home Stack (Dashboard + AI + ID Card + Notifications)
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

// Declare Stack
const DeclareStack = () => {
  return (
    <Stack.Navigator screenOptions={HEADER_CONFIG}>
      <Stack.Screen name="DeclarationMain" component={DeclarationScreen} options={{ title: 'Declare Sales' }} />
      <Stack.Screen name={SCREENS.DECLARATION_SUCCESS} component={DeclarationSuccessScreen} options={{ title: 'Success', headerBackVisible: false }} />
    </Stack.Navigator>
  );
};

// Pay Stack
const PayStack = () => {
  return (
    <Stack.Navigator screenOptions={HEADER_CONFIG}>
      <Stack.Screen name="PaymentMain" component={PaymentScreen} options={{ title: 'Pay Levy' }} />
      <Stack.Screen name={SCREENS.RECEIPT} component={ReceiptScreen} options={{ title: 'Receipt', headerBackVisible: false }} />
      <Stack.Screen name={SCREENS.PAYMENT_HISTORY} component={PaymentHistoryScreen} options={{ title: 'Payment History' }} />
    </Stack.Navigator>
  );
};

// Profile Stack
const ProfileStack = () => {
  const { t } = useLanguage();
  
  return (
    <Stack.Navigator screenOptions={HEADER_CONFIG}>
      <Stack.Screen name="ProfileMain" component={ProfileScreen} options={{ title: t('profile') || 'Profile' }} />
      <Stack.Screen name={SCREENS.ID_CARD} component={IDCardScreen} options={{ title: 'ID Card' }} />
      <Stack.Screen name={SCREENS.CHANGE_PIN} component={ChangePinScreen} options={{ title: 'Change PIN' }} />
      <Stack.Screen name={SCREENS.PAYMENT_HISTORY} component={PaymentHistoryScreen} options={{ title: 'Payment History' }} />
      <Stack.Screen name={SCREENS.APPEAL_LIST} component={AppealListScreen} options={{ title: 'My Appeals' }} />
      <Stack.Screen name={SCREENS.APPEAL_SUBMIT} component={AppealSubmitScreen} options={{ title: 'Submit Appeal' }} />
      <Stack.Screen name={SCREENS.APPEAL_DETAIL} component={AppealDetailScreen} options={{ title: 'Appeal Details' }} />
      <Stack.Screen name={SCREENS.NEWS_LIST} component={NewsListScreen} options={{ title: 'News' }} />
      <Stack.Screen name={SCREENS.NEWS_DETAIL} component={NewsDetailScreen} options={{ title: 'News Details' }} />
      <Stack.Screen name={SCREENS.AI_ASSISTANT} component={AIAssistantScreen} options={HEADER_CONFIG} />
    </Stack.Navigator>
  );
};

const TraderNavigator = () => {
  const { t } = useLanguage();

  const getTabIcon = (routeName, focused) => {
    const iconSet = TAB_ICONS[routeName];
    const iconName = focused ? iconSet?.active : iconSet?.inactive;
    return <Icon name={iconName || 'circle'} size={24} color={focused ? colors.secondary : colors.white} />;
  };

  const tabLabels = {
    [TABS.HOME]: t('home') || 'Nyumbani',
    [TABS.DECLARE]: t('declare') || 'Tangaza',
    [TABS.PAY]: t('pay') || 'Lipa',
    [TABS.PROFILE]: t('profile') || 'Wasifu',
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
      <Tab.Screen name={TABS.DECLARE} component={DeclareStack} />
      <Tab.Screen name={TABS.PAY} component={PayStack} />
      <Tab.Screen name={TABS.PROFILE} component={ProfileStack} />
    </Tab.Navigator>
  );
};

export default TraderNavigator;