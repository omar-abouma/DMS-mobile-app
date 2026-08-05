// src/components/common/Header.jsx - FIXED ESLINT ERRORS

import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, TouchableOpacity, StatusBar, Alert } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { useLanguage } from '../../hooks/useLanguage';
import { useAuth } from '../../hooks/useAuth';
import { get } from '../../services/fetchClient';
import { styles } from './Header.style';

const Header = ({
  showBack = false,
  showLanguage = true,
  showNotification = true,
  showLogout = true,
  onNotificationPress,
}) => {
  const navigation = useNavigation();
  const { language, toggleLanguage } = useLanguage();
  const { logout } = useAuth();
  
  // Direct state for unread count - independent from context
  const [unreadCount, setUnreadCount] = useState(0);
  const [isAuthenticated, setIsAuthenticated] = useState(true);

  // Function to fetch unread count directly from API
  const fetchUnreadCount = useCallback(async () => {
    try {
      // Only fetch if user is authenticated
      if (!isAuthenticated) {
        return;
      }
      
      console.log('[Header] Fetching unread count...');
      const response = await get('/trader/notifications/unread/');
      console.log('[Header] API Response:', response);
      
      if (response && response.success !== false) {
        const count = response.count || response.unread_count || 0;
        setUnreadCount(count);
        console.log('[Header] Unread count set to:', count);
      }
    } catch (error) {
      console.error('[Header] Error fetching unread count:', error);
      
      // Handle 401 - user not authenticated
      if (error.status === 401) {
        setIsAuthenticated(false);
        setUnreadCount(0);
      }
    }
  }, [isAuthenticated]); // ✅ Added dependency

  // Fetch when screen is focused
  useFocusEffect(
    useCallback(() => {
      if (showNotification) {
        fetchUnreadCount();
      }
    }, [showNotification, fetchUnreadCount]) // ✅ Added fetchUnreadCount dependency
  );

  // Fetch when component mounts
  useEffect(() => {
    if (showNotification) {
      fetchUnreadCount();
      // Refresh every 30 seconds
      const interval = setInterval(fetchUnreadCount, 30000);
      return () => clearInterval(interval);
    }
  }, [showNotification, fetchUnreadCount]); // ✅ Added fetchUnreadCount dependency

  const handleBack = () => {
    navigation.goBack();
  };

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Logout', 
          style: 'destructive',
          onPress: async () => {
            setIsAuthenticated(false);
            await logout();
            navigation.replace('Login');
          }
        }
      ]
    );
  };

  const handleLanguageToggle = () => {
    toggleLanguage();
  };

  const handleNotificationPress = () => {
    // Reset badge count immediately when opened
    setUnreadCount(0);
    
    if (onNotificationPress) {
      onNotificationPress();
    } else {
      navigation.navigate('Notifications');
    }
  };

  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor="#1A5F7A" />
      <View style={styles.header}>
        <View style={styles.leftSection}>
          {showBack && (
            <TouchableOpacity 
              onPress={handleBack} 
              style={styles.iconButton}
              activeOpacity={0.7}
            >
              <Icon name="arrow-left" size={24} color="#FFFFFF" />
            </TouchableOpacity>
          )}
          {showLanguage && (
            <TouchableOpacity 
              onPress={handleLanguageToggle} 
              style={styles.languageButton}
              activeOpacity={0.7}
            >
              <Text style={styles.languageText}>{language === 'en' ? 'EN' : 'SW'}</Text>
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.rightSection}>
          {showNotification && (
            <TouchableOpacity 
              onPress={handleNotificationPress} 
              style={styles.iconButton}
              activeOpacity={0.7}
            >
              <View>
                <Icon name="bell-outline" size={24} color="#FFFFFF" />
                {unreadCount > 0 && (
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>
                      {unreadCount > 99 ? '99+' : unreadCount}
                    </Text>
                  </View>
                )}
              </View>
            </TouchableOpacity>
          )}
          {showLogout && (
            <TouchableOpacity 
              onPress={handleLogout} 
              style={styles.iconButton}
              activeOpacity={0.7}
            >
              <Icon name="logout" size={24} color="#FFFFFF" />
            </TouchableOpacity>
          )}
        </View>
      </View>
    </>
  );
};

export default Header;