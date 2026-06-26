import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Animated,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { styles } from './ProfileScreen.style';
import Header from '../../components/common/Header';
import AboutModal from '../../components/common/AboutModal';
import { useAuth } from '../../hooks/useAuth';
import { useTrader } from '../../hooks/useTrader';
import { useLanguage } from '../../hooks/useLanguage';
import { colors } from '../../config/colors';

const ProfileScreen = ({ navigation }) => {
  const { user, logout } = useAuth();
  const { getProfile, dashboardData } = useTrader();
  const { language, toggleLanguage, t } = useLanguage();
  
  const [profile, setProfile] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showAboutModal, setShowAboutModal] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [rotateAnim] = useState(new Animated.Value(0));

  const loadProfile = useCallback(async () => {
    setIsLoading(true);
    try {
      const data = await getProfile();
      setProfile(data);
    } catch (error) {
      console.error('Load profile error:', error);
      // Fallback mock data
      setProfile({
        full_name: user?.full_name || 'Ali Hassan',
        phone_number: user?.phone_number || '0712345678',
        email: user?.email || 'ali.hassan@example.com',
        trader_id: user?.trader_id || 'DML-12345-26',
        business_type: 'Machiga (Mobile Vendor)',
        business_type_code: 'machiga',
        physical_setup: 'Makeshift/Street',
        physical_setup_code: 'makeshift',
        estimated_sales: 150000,
        location: 'Stone Town Market Zone A',
        category: 'A',
        registration_date: '2026-01-15',
        status: 'active',
      });
    } finally {
      setIsLoading(false);
    }
  }, [getProfile, user]);

  useEffect(() => {
    loadProfile();
  }, [loadProfile]);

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

  const navigateTo = (screenName, params = {}) => {
    navigation.navigate(screenName, params);
  };

  const toggleDetails = () => {
    setShowDetails(!showDetails);
    Animated.timing(rotateAnim, {
      toValue: showDetails ? 0 : 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  const rotateInterpolate = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg'],
  });

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const getBusinessTypeLabel = (type) => {
    const types = {
      machiga: 'Machiga (Mobile Vendor)',
      market_stall: 'Market Stall',
      food_vendor: 'Food Vendor',
      other: 'Other',
    };
    return types[type] || type;
  };

  const getPhysicalSetupLabel = (setup) => {
    const setups = {
      makeshift: 'Makeshift/Street',
      market_stall: 'Market Stall',
      permanent: 'Permanent Shop',
    };
    return setups[setup] || setup;
  };

  const menuItems = [
    {
      id: 'payment_history',
      icon: 'history',
      label: t('payment_history') || 'Payment History',
      labelEn: 'Payment History',
      screen: 'PaymentHistory',
      color: colors.primary,
    },
    {
      id: 'my_appeals',
      icon: 'file-document-outline',
      label: t('my_appeals') || 'My Appeals',
      labelEn: 'My Appeals',
      screen: 'AppealList',
      color: colors.warning,
    },
    {
      id: 'my_news',
      icon: 'newspaper-variant-outline',
      label: t('news') || 'News',
      labelEn: 'News',
      screen: 'NewsList',
      color: colors.info,
    },
    {
      id: 'my_id_card',
      icon: 'card-account-details-outline',
      label: t('my_id_card') || 'My ID Card',
      labelEn: 'My ID Card',
      screen: 'IDCard',
      color: colors.success,
    },
    {
      id: 'change_pin',
      icon: 'lock-reset',
      label: t('change_pin') || 'Change PIN',
      labelEn: 'Change PIN',
      screen: 'ChangePin',
      color: colors.secondary,
    },
    {
      id: 'language',
      icon: 'translate',
      label: t('language') || 'Language',
      labelEn: 'Language',
      isToggle: true,
      color: colors.primaryLight,
    },
    {
      id: 'about',
      icon: 'information-outline',
      label: t('about') || 'About',
      labelEn: 'About',
      isModal: true,
      color: colors.gray600,
    },
  ];

  const handleMenuItemPress = (item) => {
    if (item.isModal) {
      if (item.id === 'about') {
        setShowAboutModal(true);
      }
    } else if (item.isToggle) {
      toggleLanguage();
    } else {
      navigateTo(item.screen);
    }
  };

  const renderMenuItem = (item) => {
    if (item.isToggle) {
      return (
        <TouchableOpacity
          key={item.id}
          style={styles.menuItem}
          onPress={() => handleMenuItemPress(item)}
          activeOpacity={0.7}
        >
          <View style={[styles.menuIcon, { backgroundColor: `${item.color}15` }]}>
            <Icon name={item.icon} size={24} color={item.color} />
          </View>
          <View style={styles.menuContent}>
            <Text style={styles.menuLabel}>{item.label}</Text>
            <Text style={styles.menuLabelEn}>{item.labelEn}</Text>
          </View>
          <View style={styles.languageToggle}>
            <Text style={[styles.languageText, language === 'en' && styles.languageActive]}>
              EN
            </Text>
            <View style={styles.languageDivider} />
            <Text style={[styles.languageText, language === 'sw' && styles.languageActive]}>
              SW
            </Text>
          </View>
        </TouchableOpacity>
      );
    }

    return (
      <TouchableOpacity
        key={item.id}
        style={styles.menuItem}
        onPress={() => handleMenuItemPress(item)}
        activeOpacity={0.7}
      >
        <View style={[styles.menuIcon, { backgroundColor: `${item.color}15` }]}>
          <Icon name={item.icon} size={24} color={item.color} />
        </View>
        <View style={styles.menuContent}>
          <Text style={styles.menuLabel}>{item.label}</Text>
          <Text style={styles.menuLabelEn}>{item.labelEn}</Text>
        </View>
        <Icon name="chevron-right" size={20} color={colors.gray400} />
      </TouchableOpacity>
    );
  };

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={styles.loadingText}>{t('loading') || 'Loading...'}</Text>
      </View>
    );
  }

  const traderName = user?.full_name || profile?.full_name || 'Trader';
  const traderId = user?.trader_id || profile?.trader_id || 'DML-12345-26';
  const category = dashboardData?.trader?.category || profile?.category || 'A';
  const todayLevy = dashboardData?.today_levy || 500;

  return (
    <View style={styles.container}>
      <Header title={t('my_profile') || 'My Profile'} showBack={false} showLogout={false} />

      {/* BANNER */}
      <View style={styles.bannerContainer}>
        <View style={styles.bannerIcon}>
          <Icon name="account-circle" size={24} color={colors.primary} />
        </View>
        <View style={styles.bannerContent}>
          <Text style={styles.bannerTitle}>{t('my_profile') || 'My Profile'}</Text>
          <Text style={styles.bannerSubtitle}>
            {t('profile_banner_message') || 'View and manage your account information'}
          </Text>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Profile Header */}
        <View style={styles.profileHeader}>
          <View style={styles.avatarContainer}>
            <Icon name="account-circle" size={80} color={colors.primary} />
          </View>
          <Text style={styles.userName}>{traderName}</Text>
          <Text style={styles.userId}>{traderId}</Text>
          
          <View style={styles.userStats}>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>{t('category') || 'Category'}</Text>
              <Text style={styles.statValue}>{category}</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>{t('today_levy') || 'Today\'s Levy'}</Text>
              <Text style={styles.statValue}>{todayLevy?.toLocaleString()} TZS</Text>
            </View>
          </View>

          <TouchableOpacity 
            style={styles.viewDetailsBtn}
            onPress={toggleDetails}
            activeOpacity={0.8}
          >
            <Text style={styles.viewDetailsText}>
              {showDetails ? (t('hide_details') || 'Hide Details') : (t('view_details') || 'View Details')}
            </Text>
            <Animated.View style={{ transform: [{ rotate: rotateInterpolate }] }}>
              <Icon name="chevron-down" size={20} color={colors.primary} />
            </Animated.View>
          </TouchableOpacity>
        </View>

        {/* Expandable Details Section */}
        {showDetails && (
          <View style={styles.detailsCard}>
            <Text style={styles.detailsTitle}>
              <Icon name="information-outline" size={18} color={colors.primary} /> 
              {' '}{t('trader_details') || 'Trader Details'}
            </Text>

            <View style={styles.detailRow}>
              <View style={styles.detailIcon}>
                <Icon name="store" size={18} color={colors.primary} />
              </View>
              <View style={styles.detailInfo}>
                <Text style={styles.detailLabel}>
                  {t('business_type') || 'Business Type'}
                </Text>
                <Text style={styles.detailValue}>
                  {getBusinessTypeLabel(profile?.business_type_code) || profile?.business_type || 'N/A'}
                </Text>
              </View>
            </View>

            <View style={styles.detailRow}>
              <View style={styles.detailIcon}>
                <Icon name="home-outline" size={18} color={colors.primary} />
              </View>
              <View style={styles.detailInfo}>
                <Text style={styles.detailLabel}>
                  {t('physical_setup') || 'Physical Setup'}
                </Text>
                <Text style={styles.detailValue}>
                  {getPhysicalSetupLabel(profile?.physical_setup_code) || profile?.physical_setup || 'N/A'}
                </Text>
              </View>
            </View>

            <View style={styles.detailRow}>
              <View style={styles.detailIcon}>
                <Icon name="cash" size={18} color={colors.primary} />
              </View>
              <View style={styles.detailInfo}>
                <Text style={styles.detailLabel}>
                  {t('estimated_sales') || 'Estimated Monthly Sales'}
                </Text>
                <Text style={styles.detailValue}>
                  {profile?.estimated_sales?.toLocaleString()} TZS
                </Text>
              </View>
            </View>

            <View style={styles.detailRow}>
              <View style={styles.detailIcon}>
                <Icon name="map-marker" size={18} color={colors.primary} />
              </View>
              <View style={styles.detailInfo}>
                <Text style={styles.detailLabel}>
                  {t('location') || 'Trading Location'}
                </Text>
                <Text style={styles.detailValue}>
                  {profile?.location || 'N/A'}
                </Text>
              </View>
            </View>

            <View style={styles.detailRow}>
              <View style={styles.detailIcon}>
                <Icon name="phone" size={18} color={colors.primary} />
              </View>
              <View style={styles.detailInfo}>
                <Text style={styles.detailLabel}>
                  {t('phone_number') || 'Phone Number'}
                </Text>
                <Text style={styles.detailValue}>
                  {profile?.phone_number || user?.phone_number || 'N/A'}
                </Text>
              </View>
            </View>

            <View style={styles.detailRow}>
              <View style={styles.detailIcon}>
                <Icon name="email" size={18} color={colors.primary} />
              </View>
              <View style={styles.detailInfo}>
                <Text style={styles.detailLabel}>
                  {t('email') || 'Email Address'}
                </Text>
                <Text style={styles.detailValue}>
                  {profile?.email || user?.email || 'N/A'}
                </Text>
              </View>
            </View>

            <View style={styles.detailRow}>
              <View style={styles.detailIcon}>
                <Icon name="calendar" size={18} color={colors.primary} />
              </View>
              <View style={styles.detailInfo}>
                <Text style={styles.detailLabel}>
                  {t('registration_date') || 'Registration Date'}
                </Text>
                <Text style={styles.detailValue}>
                  {formatDate(profile?.registration_date)}
                </Text>
              </View>
            </View>

            <View style={styles.detailRow}>
              <View style={styles.detailIcon}>
                <Icon name="badge-account" size={18} color={colors.primary} />
              </View>
              <View style={styles.detailInfo}>
                <Text style={styles.detailLabel}>
                  {t('status') || 'Status'}
                </Text>
                <View style={profile?.status === 'active' ? styles.statusBadgeActive : styles.statusBadgeInactive}>
                  <Text style={profile?.status === 'active' ? styles.statusTextActive : styles.statusTextInactive}>
                    {profile?.status === 'active' ? 'ACTIVE' : 'INACTIVE'}
                  </Text>
                </View>
              </View>
            </View>
          </View>
        )}

        {/* Menu Section */}
        <View style={styles.menuSection}>
          <Text style={styles.menuSectionTitle}>{t('menu') || 'Menu'}</Text>
          {menuItems.map(renderMenuItem)}
        </View>

        {/* Logout Button - Custom styled centered */}
        <TouchableOpacity 
          style={styles.logoutButton} 
          onPress={handleLogout}
          activeOpacity={0.8}
        >
          <View style={styles.logoutButtonInner}>
            <Icon name="logout" size={20} color={colors.white} />
            <Text style={styles.logoutButtonText}>
              {t('logout') || 'Logout'} / Logout
            </Text>
          </View>
        </TouchableOpacity>
      </ScrollView>

      {/* About Modal */}
      <AboutModal visible={showAboutModal} onClose={() => setShowAboutModal(false)} />
    </View>
  );
};

export default ProfileScreen;