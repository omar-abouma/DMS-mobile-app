// src/screens/trader/ProfileScreen.jsx - CLEAN VERSION WITH ESLINT FIXES

import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  TextInput,
  Modal,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { styles } from './ProfileScreen.style';
import Header from '../../components/common/Header';
import AboutModal from '../../components/common/AboutModal';
import { useAuth } from '../../hooks/useAuth';
import { useLanguage } from '../../hooks/useLanguage';
import { colors } from '../../config/colors';
import { traderService } from '../../services/trader';

const ProfileScreen = ({ navigation }) => {
  const { user, logout, updateUser } = useAuth();
  const { language, toggleLanguage, t } = useLanguage();
  
  const [profile, setProfile] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [showAboutModal, setShowAboutModal] = useState(false);
  const [editData, setEditData] = useState({});
  const [isSaving, setIsSaving] = useState(false);

  // LOAD PROFILE FROM API
  const loadProfile = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await traderService.getProfile();
      // console.log('Profile API Response:', response); // Removed for production
      
      if (response && response.success) {
        setProfile(response.data || response.trader || response);
      } else {
        setProfile({
          full_name: user?.full_name || 'Trader',
          phone_number: user?.phone_number || '0712345678',
          email: user?.email || 'trader@example.com',
          trader_id: user?.trader_id || 'DML-12345-26',
          category: user?.category || 'A',
          business_type: user?.business_type || 'Machiga (Mobile Vendor)',
          physical_setup: user?.physical_setup || 'Makeshift/Street',
          location: user?.location || 'Stone Town Market Zone A',
          estimated_sales: user?.estimated_sales || 150000,
          registration_date: user?.registration_date || '2026-01-15',
          status: user?.status || 'active',
          assigned_zone: user?.assigned_zone || 'Zone A',
          payment_mode: user?.payment_mode || 'daily',
        });
      }
    } catch (error) {
      // console.error('Load profile error:', error); // Removed for production
      setProfile({
        full_name: user?.full_name || 'Trader',
        phone_number: user?.phone_number || '0712345678',
        email: user?.email || 'trader@example.com',
        trader_id: user?.trader_id || 'DML-12345-26',
        category: user?.category || 'A',
        business_type: 'Machiga (Mobile Vendor)',
        physical_setup: 'Makeshift/Street',
        location: 'Stone Town Market Zone A',
        estimated_sales: 150000,
        registration_date: '2026-01-15',
        status: 'active',
        assigned_zone: 'Zone A',
        payment_mode: 'daily',
      });
    } finally {
      setIsLoading(false);
    }
  }, [user]);

  useEffect(() => {
    loadProfile();
  }, [loadProfile]);

  // UPDATE PROFILE API
  const handleUpdateProfile = async () => {
    setIsSaving(true);
    try {
      const response = await traderService.updateProfile(editData);
      // console.log('Update Profile Response:', response); // Removed for production
      
      if (response && response.success) {
        setProfile(prev => ({ ...prev, ...editData }));
        if (updateUser) {
          updateUser(editData);
        }
        setIsEditing(false);
        Alert.alert(
          t('success') || 'Success',
          t('profile_updated') || 'Profile updated successfully'
        );
      } else {
        Alert.alert(
          t('error') || 'Error',
          response?.error || t('update_failed') || 'Failed to update profile'
        );
      }
    } catch (error) {
      // console.error('Update profile error:', error); // Removed for production
      Alert.alert(
        t('error') || 'Error',
        error?.message || t('update_failed') || 'Failed to update profile'
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handleLogout = () => {
    Alert.alert(
      t('logout') || 'Logout',
      t('logout_confirm') || 'Are you sure you want to logout?',
      [
        { text: t('cancel') || 'Cancel', style: 'cancel' },
        { 
          text: t('logout') || 'Logout', 
          style: 'destructive',
          onPress: async () => {
            await logout();
            navigation.replace('Login');
          }
        }
      ]
    );
  };

  // SETTINGS MENU
  const settingsItems = [
    {
      id: 'change_pin',
      icon: 'lock-reset',
      label: t('change_pin') || 'Change PIN',
      screen: 'ChangePin',
      color: colors.secondary || '#E8B30F',
    },
    {
      id: 'language',
      icon: 'translate',
      label: t('language') || 'Language',
      isToggle: true,
      color: colors.primaryLight || '#4A90D9',
    },
    {
      id: 'about',
      icon: 'information-outline',
      label: t('about') || 'About',
      color: colors.gray600 || '#666',
    },
  ];

  const handleMenuItemPress = (item) => {
    if (item.isToggle) {
      toggleLanguage();
    } else if (item.id === 'about') {
      setShowAboutModal(true);
    } else {
      navigation.navigate(item.screen);
    }
  };

  // EDIT MODE
  const startEditing = () => {
    setEditData({
      full_name: profile?.full_name || '',
      phone_number: profile?.phone_number || '',
      email: profile?.email || '',
      location: profile?.location || '',
      business_type: profile?.business_type || '',
      physical_setup: profile?.physical_setup || '',
      estimated_sales: String(profile?.estimated_sales || ''),
    });
    setIsEditing(true);
  };

  const cancelEditing = () => {
    setIsEditing(false);
    setEditData({});
  };

  // FORMAT FUNCTIONS
  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      });
    } catch {
      return 'N/A';
    }
  };

  const formatCurrency = (amount) => {
    if (!amount) return '0';
    return Number(amount).toLocaleString();
  };

  const getStatusColor = (status) => {
    return status === 'active' ? '#28a745' : '#dc3545';
  };

  const getStatusText = (status) => {
    return status === 'active' ? 'Active' : 'Inactive';
  };

  // ============================================
  // RENDER EDIT MODAL
  // ============================================
  const renderEditModal = () => (
    <Modal
      visible={isEditing}
      transparent
      animationType="slide"
      onRequestClose={cancelEditing}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>
              {t('edit_profile') || 'Edit Profile'}
            </Text>
            <TouchableOpacity onPress={cancelEditing} style={styles.modalClose}>
              <Icon name="close" size={24} color="#666" />
            </TouchableOpacity>
          </View>

          <ScrollView showsVerticalScrollIndicator={false}>
            <View style={styles.modalField}>
              <Text style={styles.modalLabel}>{t('full_name') || 'Full Name'}</Text>
              <TextInput
                style={styles.modalInput}
                value={editData.full_name}
                onChangeText={(text) => setEditData(prev => ({ ...prev, full_name: text }))}
                placeholder="Enter full name"
                placeholderTextColor="#999"
              />
            </View>

            <View style={styles.modalField}>
              <Text style={styles.modalLabel}>{t('phone_number') || 'Phone Number'}</Text>
              <TextInput
                style={styles.modalInput}
                value={editData.phone_number}
                onChangeText={(text) => setEditData(prev => ({ ...prev, phone_number: text }))}
                placeholder="Enter phone number"
                placeholderTextColor="#999"
                keyboardType="phone-pad"
              />
            </View>

            <View style={styles.modalField}>
              <Text style={styles.modalLabel}>{t('email') || 'Email'}</Text>
              <TextInput
                style={styles.modalInput}
                value={editData.email}
                onChangeText={(text) => setEditData(prev => ({ ...prev, email: text }))}
                placeholder="Enter email"
                placeholderTextColor="#999"
                keyboardType="email-address"
              />
            </View>

            <View style={styles.modalField}>
              <Text style={styles.modalLabel}>{t('location') || 'Location'}</Text>
              <TextInput
                style={styles.modalInput}
                value={editData.location}
                onChangeText={(text) => setEditData(prev => ({ ...prev, location: text }))}
                placeholder="Enter location"
                placeholderTextColor="#999"
              />
            </View>

            <View style={styles.modalField}>
              <Text style={styles.modalLabel}>{t('business_type') || 'Business Type'}</Text>
              <TextInput
                style={styles.modalInput}
                value={editData.business_type}
                onChangeText={(text) => setEditData(prev => ({ ...prev, business_type: text }))}
                placeholder="Enter business type"
                placeholderTextColor="#999"
              />
            </View>

            <View style={styles.modalField}>
              <Text style={styles.modalLabel}>{t('physical_setup') || 'Physical Setup'}</Text>
              <TextInput
                style={styles.modalInput}
                value={editData.physical_setup}
                onChangeText={(text) => setEditData(prev => ({ ...prev, physical_setup: text }))}
                placeholder="Enter physical setup"
                placeholderTextColor="#999"
              />
            </View>

            <View style={styles.modalField}>
              <Text style={styles.modalLabel}>{t('estimated_sales') || 'Estimated Sales (TZS)'}</Text>
              <TextInput
                style={styles.modalInput}
                value={String(editData.estimated_sales)}
                onChangeText={(text) => setEditData(prev => ({ ...prev, estimated_sales: text }))}
                placeholder="Enter estimated sales"
                placeholderTextColor="#999"
                keyboardType="numeric"
              />
            </View>

            <View style={styles.modalActions}>
              <TouchableOpacity
                style={[styles.modalButton, styles.modalButtonCancel]}
                onPress={cancelEditing}
              >
                <Text style={styles.modalButtonCancelText}>
                  {t('cancel') || 'Cancel'}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalButton, styles.modalButtonSave]}
                onPress={handleUpdateProfile}
                disabled={isSaving}
              >
                {isSaving ? (
                  <ActivityIndicator size="small" color="#FFFFFF" />
                ) : (
                  <Text style={styles.modalButtonSaveText}>
                    {t('save') || 'Save'}
                  </Text>
                )}
              </TouchableOpacity>
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );

  // ============================================
  // MAIN RENDER
  // ============================================
  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primary || '#1A5F7A'} />
        <Text style={styles.loadingText}>{t('loading') || 'Loading...'}</Text>
      </View>
    );
  }

  const p = profile || {};

  return (
    <View style={styles.container}>
      <Header title={t('profile') || 'Profile'} showBack={false} showLogout={false} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* ============================================
            SIMPLE BANNER - CLEAN BACKGROUND
            ============================================ */}
        <View style={styles.bannerContainer}>
          <View style={styles.bannerIcon}>
            <Icon name="account-circle" size={24} color={colors.primary || '#1A5F7A'} />
          </View>
          <View style={styles.bannerContent}>
            <Text style={styles.bannerTitle}>{t('my_profile') || 'My Profile'}</Text>
            <Text style={styles.bannerSubtitle}>
              {t('profile_banner_message') || 'View and manage your account information'}
            </Text>
          </View>
          <TouchableOpacity onPress={startEditing} style={styles.editIconButton}>
            <Icon name="pencil" size={20} color={colors.primary || '#1A5F7A'} />
          </TouchableOpacity>
        </View>

        {/* ============================================
            PROFILE HEADER - NO CARD BACKGROUND
            ============================================ */}
        <View style={styles.profileHeader}>
          <View style={styles.avatarContainer}>
            <Icon name="account-circle" size={80} color={colors.primary || '#1A5F7A'} />
          </View>
          <Text style={styles.userName}>{p.full_name || 'Trader'}</Text>
          <Text style={styles.userId}>ID: {p.trader_id || 'N/A'}</Text>
          
          <View style={styles.userStats}>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>{t('category') || 'Category'}</Text>
              <Text style={styles.statValue}>{p.category || 'N/A'}</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>{t('status') || 'Status'}</Text>
              <View style={[styles.statusBadge, { backgroundColor: getStatusColor(p.status) + '20' }]}>
                <Text style={[styles.statusText, { color: getStatusColor(p.status) }]}>
                  {getStatusText(p.status)}
                </Text>
              </View>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>{t('payment_mode') || 'Payment Mode'}</Text>
              <Text style={styles.statValue}>{p.payment_mode || 'daily'}</Text>
            </View>
          </View>
        </View>

        {/* ============================================
            ALL DETAILS - NO CARD, JUST CONTENT
            ============================================ */}
        <View style={styles.detailsSection}>
          <Text style={styles.detailsTitle}>
            <Icon name="information-outline" size={18} color={colors.primary || '#1A5F7A'} />{' '}
            {t('trader_details') || 'Trader Details'}
          </Text>

          {/* Business Type */}
          <View style={styles.detailRow}>
            <View style={styles.detailIcon}>
              <Icon name="store" size={18} color={colors.primary || '#1A5F7A'} />
            </View>
            <View style={styles.detailInfo}>
              <Text style={styles.detailLabel}>{t('business_type') || 'Business Type'}</Text>
              <Text style={styles.detailValue}>{p.business_type || 'N/A'}</Text>
            </View>
          </View>

          {/* Physical Setup */}
          <View style={styles.detailRow}>
            <View style={styles.detailIcon}>
              <Icon name="home-outline" size={18} color={colors.primary || '#1A5F7A'} />
            </View>
            <View style={styles.detailInfo}>
              <Text style={styles.detailLabel}>{t('physical_setup') || 'Physical Setup'}</Text>
              <Text style={styles.detailValue}>{p.physical_setup || 'N/A'}</Text>
            </View>
          </View>

          {/* Location */}
          <View style={styles.detailRow}>
            <View style={styles.detailIcon}>
              <Icon name="map-marker" size={18} color={colors.primary || '#1A5F7A'} />
            </View>
            <View style={styles.detailInfo}>
              <Text style={styles.detailLabel}>{t('location') || 'Location'}</Text>
              <Text style={styles.detailValue}>{p.location || 'N/A'}</Text>
            </View>
          </View>

          {/* Zone */}
          <View style={styles.detailRow}>
            <View style={styles.detailIcon}>
              <Icon name="map" size={18} color={colors.primary || '#1A5F7A'} />
            </View>
            <View style={styles.detailInfo}>
              <Text style={styles.detailLabel}>{t('assigned_zone') || 'Assigned Zone'}</Text>
              <Text style={styles.detailValue}>{p.assigned_zone || 'N/A'}</Text>
            </View>
          </View>

          {/* Phone */}
          <View style={styles.detailRow}>
            <View style={styles.detailIcon}>
              <Icon name="phone" size={18} color={colors.primary || '#1A5F7A'} />
            </View>
            <View style={styles.detailInfo}>
              <Text style={styles.detailLabel}>{t('phone_number') || 'Phone Number'}</Text>
              <Text style={styles.detailValue}>{p.phone_number || 'N/A'}</Text>
            </View>
          </View>

          {/* Email */}
          <View style={styles.detailRow}>
            <View style={styles.detailIcon}>
              <Icon name="email" size={18} color={colors.primary || '#1A5F7A'} />
            </View>
            <View style={styles.detailInfo}>
              <Text style={styles.detailLabel}>{t('email') || 'Email Address'}</Text>
              <Text style={styles.detailValue}>{p.email || 'N/A'}</Text>
            </View>
          </View>

          {/* Estimated Sales */}
          <View style={styles.detailRow}>
            <View style={styles.detailIcon}>
              <Icon name="cash" size={18} color={colors.primary || '#1A5F7A'} />
            </View>
            <View style={styles.detailInfo}>
              <Text style={styles.detailLabel}>{t('estimated_sales') || 'Estimated Monthly Sales'}</Text>
              <Text style={styles.detailValue}>TZS {formatCurrency(p.estimated_sales)}</Text>
            </View>
          </View>

          {/* Registration Date */}
          <View style={styles.detailRow}>
            <View style={styles.detailIcon}>
              <Icon name="calendar" size={18} color={colors.primary || '#1A5F7A'} />
            </View>
            <View style={styles.detailInfo}>
              <Text style={styles.detailLabel}>{t('registration_date') || 'Registration Date'}</Text>
              <Text style={styles.detailValue}>{formatDate(p.registration_date)}</Text>
            </View>
          </View>
        </View>

        {/* ============================================
            SETTINGS SECTION
            ============================================ */}
        <View style={styles.menuSection}>
          <Text style={styles.menuSectionTitle}>{t('settings') || 'Settings'}</Text>
          
          {settingsItems.map((item, index) => (
            <TouchableOpacity
              key={item.id}
              style={[
                styles.menuItem,
                index === settingsItems.length - 1 && styles.menuItemLast
              ]}
              onPress={() => handleMenuItemPress(item)}
              activeOpacity={0.7}
            >
              <View style={[styles.menuIcon, { backgroundColor: `${item.color}15` }]}>
                <Icon name={item.icon} size={24} color={item.color} />
              </View>
              <View style={styles.menuContent}>
                <Text style={styles.menuLabel}>{item.label}</Text>
              </View>
              {item.isToggle ? (
                <View style={styles.languageToggle}>
                  <Text style={[styles.languageText, language === 'en' && styles.languageActive]}>EN</Text>
                  <View style={styles.languageDivider} />
                  <Text style={[styles.languageText, language === 'sw' && styles.languageActive]}>SW</Text>
                </View>
              ) : (
                <Icon name="chevron-right" size={20} color="#CCCCCC" />
              )}
            </TouchableOpacity>
          ))}
        </View>

        {/* Logout Button */}
        <TouchableOpacity 
          style={styles.logoutButton} 
          onPress={handleLogout}
          activeOpacity={0.8}
        >
          <View style={styles.logoutButtonInner}>
            <Icon name="logout" size={20} color="#FFFFFF" />
            <Text style={styles.logoutButtonText}>
              {t('logout') || 'Logout'}
            </Text>
          </View>
        </TouchableOpacity>
      </ScrollView>

      {/* About Modal */}
      <AboutModal 
        visible={showAboutModal} 
        onClose={() => setShowAboutModal(false)} 
      />

      {/* Edit Profile Modal */}
      {renderEditModal()}
    </View>
  );
};

export default ProfileScreen;