import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  Alert,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { styles } from './NotificationScreen.style';
import { colors } from '../../config/colors';
import { useTrader } from '../../context/TraderContext';

const NotificationScreen = ({ navigation }) => {
  const {
    notifications,
    getNotifications,
    markNotificationRead,
    deleteReadNotifications,
    isLoading: contextLoading,
  } = useTrader();

  const [refreshing, setRefreshing] = useState(false);
  const [localLoading, setLocalLoading] = useState(true);

  // Auto-delete read notifications older than 24 hours
  const autoDeleteOldReadNotifications = useCallback(async () => {
    try {
      const now = new Date();
      const readNotifications = notifications.filter(n => n.is_read === true);
      
      const oldReadNotifications = readNotifications.filter(notification => {
        if (!notification.read_at && !notification.updated_at) return false;
        
        const readDate = new Date(notification.read_at || notification.updated_at);
        const hoursDiff = (now - readDate) / (1000 * 60 * 60);
        
        return hoursDiff >= 24; // Older than 24 hours
      });
      
      if (oldReadNotifications.length > 0) {
        console.log(`Auto-deleting ${oldReadNotifications.length} old read notifications`);
        await deleteReadNotifications();
        await getNotifications(); // Refresh after deletion
      }
    } catch (error) {
      console.error('Auto-delete error:', error);
    }
  }, [notifications, deleteReadNotifications, getNotifications]);

  // Check for auto-delete when component mounts and when notifications change
  useEffect(() => {
    autoDeleteOldReadNotifications();
  }, [notifications, autoDeleteOldReadNotifications]);

  const loadNotifications = useCallback(async () => {
    try {
      await getNotifications();
    } catch (error) {
      console.error('Notifications error:', error);
    } finally {
      setLocalLoading(false);
    }
  }, [getNotifications]);

  useEffect(() => {
    loadNotifications();
  }, [loadNotifications]);

  // Auto-refresh every 5 minutes to clean old notifications
  useEffect(() => {
    const interval = setInterval(() => {
      autoDeleteOldReadNotifications();
    }, 5 * 60 * 1000); // Check every 5 minutes

    return () => clearInterval(interval);
  }, [autoDeleteOldReadNotifications]);

  const onRefresh = async () => {
    setRefreshing(true);
    await getNotifications();
    setRefreshing(false);
  };

  const handleMarkAsRead = async (notificationId) => {
    try {
      await markNotificationRead(notificationId);
      // After marking as read, check for auto-delete
      setTimeout(() => autoDeleteOldReadNotifications(), 1000);
    } catch (error) {
      console.error('Mark read error:', error);
      Alert.alert('Error', 'Failed to mark notification as read');
    }
  };

  const handleDeleteAllRead = () => {
    const readCount = notifications.filter(n => n.is_read).length;
    
    if (readCount === 0) {
      Alert.alert('No Read Notifications', 'You have no read notifications to delete.');
      return;
    }

    Alert.alert(
      'Delete Read Notifications',
      `Are you sure you want to delete ${readCount} read notification(s)? This action cannot be undone.`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteReadNotifications();
              await getNotifications();
            } catch (error) {
              console.error('Delete read error:', error);
              Alert.alert('Error', 'Failed to delete read notifications');
            }
          }
        }
      ]
    );
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    const now = new Date();
    const diff = now - date;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor(diff / (1000 * 60));
    
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes} min ago`;
    if (hours < 24) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    if (days === 1) return 'Yesterday';
    if (days < 7) return `${days} days ago`;
    return date.toLocaleDateString('en-US', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'success': return 'check-circle';
      case 'warning': return 'alert';
      case 'error': return 'close-circle';
      case 'payment': return 'cash';
      default: return 'bell';
    }
  };

  const getNotificationColor = (type) => {
    switch (type) {
      case 'success': return colors.success || '#4CAF50';
      case 'warning': return colors.warning || '#FF9800';
      case 'error': return colors.error || '#F44336';
      case 'payment': return '#2196F3';
      default: return colors.primary || '#1A5F7A';
    }
  };

  if (localLoading || contextLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primary || '#1A5F7A'} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.white || '#FFFFFF'} />

      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Icon name="arrow-left" size={24} color={colors.primary || '#1A5F7A'} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Notifications</Text>
        
        {/* Delete button only */}
        {notifications.filter(n => n.is_read).length > 0 && (
          <TouchableOpacity onPress={handleDeleteAllRead} style={styles.deleteButton}>
            <Icon name="delete-outline" size={22} color={colors.error || '#F44336'} />
          </TouchableOpacity>
        )}
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl 
            refreshing={refreshing} 
            onRefresh={onRefresh}
            colors={[colors.primary || '#1A5F7A']}
          />
        }
      >
        <View style={styles.content}>
          {notifications.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Icon name="bell-off-outline" size={80} color={colors.gray300 || '#CCCCCC'} />
              <Text style={styles.emptyTitle}>No Notifications</Text>
              <Text style={styles.emptyText}>
                You don't have any notifications yet.
              </Text>
            </View>
          ) : (
            notifications.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={[styles.notificationCard, !item.is_read && styles.unreadCard]}
                onPress={() => {
                  if (!item.is_read) {
                    handleMarkAsRead(item.id);
                  }
                  if (item.action_url) {
                    // navigation.navigate(item.action_url);
                  }
                }}
                activeOpacity={0.7}
              >
                <View style={[styles.notificationIcon, { backgroundColor: getNotificationColor(item.type || item.notification_type) + '20' }]}>
                  <Icon name={getNotificationIcon(item.type || item.notification_type)} size={24} color={getNotificationColor(item.type || item.notification_type)} />
                </View>
                <View style={styles.notificationContent}>
                  <Text style={[styles.notificationTitle, !item.is_read && styles.unreadTitle]}>
                    {item.title}
                  </Text>
                  <Text style={styles.notificationMessage} numberOfLines={2}>
                    {item.message}
                  </Text>
                  <Text style={styles.notificationDate}>{formatDate(item.created_at)}</Text>
                </View>
                {!item.is_read && <View style={styles.unreadDot} />}
              </TouchableOpacity>
            ))
          )}
        </View>
      </ScrollView>
    </View>
  );
};

export default NotificationScreen;