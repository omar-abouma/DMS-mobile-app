// src/screens/trader/BusinessDetails.jsx - SIMPLE FIX

import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  RefreshControl,
  ActivityIndicator,
  TouchableOpacity,
  Dimensions,
  Animated,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Header from '../../components/common/Header';
import { useTrader } from '../../hooks/useTrader';
import { useLanguage } from '../../hooks/useLanguage';
import { colors } from '../../config/colors';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const NUMBER_ITEM_SIZE = 48;
const NUMBER_ITEM_GAP = 14;
const NUMBER_ITEM_STRIDE = NUMBER_ITEM_SIZE + NUMBER_ITEM_GAP;
const CARD_WIDTH = SCREEN_WIDTH - 32;
const CARD_GAP = 16;
const CARD_STRIDE = CARD_WIDTH + CARD_GAP;

const CATEGORY_COLORS = {
  A: colors.categoryA || '#4CAF50',
  B: colors.categoryB || '#FFC107',
  C: colors.categoryC || '#F44336',
};

const getCategoryColor = (cat) => CATEGORY_COLORS[cat] || colors.primary;
const getStatusColor = (status) => {
  if (status === 'active') return colors.success;
  if (status === 'suspended') return colors.warning;
  return colors.error;
};
const getStatusBg = (status) => {
  if (status === 'active') return colors.successBg;
  if (status === 'suspended') return colors.warningBg;
  return colors.errorBg;
};
const getStatusText = (status) => {
  if (status === 'active') return 'Active';
  if (status === 'suspended') return 'Suspended';
  return 'Inactive';
};

// ============================================
// BUSINESS CARD
// ============================================
const BusinessCard = ({ business, index, scrollX, t }) => {
  const inputRange = [
    (index - 1) * CARD_STRIDE,
    index * CARD_STRIDE,
    (index + 1) * CARD_STRIDE,
  ];

  const scale = scrollX.interpolate({
    inputRange,
    outputRange: [0.93, 1, 0.93],
    extrapolate: 'clamp',
  });

  const opacity = scrollX.interpolate({
    inputRange,
    outputRange: [0.55, 1, 0.55],
    extrapolate: 'clamp',
  });

  const isPaid = business.has_paid_today === true;

  return (
    <Animated.View
      style={[
        styles.detailCard,
        { transform: [{ scale }], opacity },
      ]}
    >
      <View style={[styles.cardAccentBar, { backgroundColor: getCategoryColor(business.category) }]} />

      {business.is_primary && (
        <View style={styles.primaryBadge}>
          <Icon name="star" size={12} color={colors.textOnSecondary} />
          <Text style={styles.primaryBadgeText}>PRIMARY</Text>
        </View>
      )}

      <Text style={styles.detailBusinessName}>
        {business.business_name || business.name}
      </Text>

      <View style={styles.statusPillRow}>
        <View style={[styles.statusPill, { backgroundColor: getStatusBg(business.status) }]}>
          <View style={[styles.statusPillDot, { backgroundColor: getStatusColor(business.status) }]} />
          <Text style={[styles.statusPillText, { color: getStatusColor(business.status) }]}>
            {getStatusText(business.status)}
          </Text>
        </View>
      </View>

      <View style={styles.detailCategoryAmountRow}>
        <View style={styles.detailCategoryAmountItem}>
          <View style={[styles.categoryDot, { backgroundColor: getCategoryColor(business.category) }]} />
          <View>
            <Text style={styles.detailCategoryAmountLabel}>Category</Text>
            <Text style={styles.detailCategoryAmountValue}>{business.category}</Text>
          </View>
        </View>
        <View style={styles.detailDivider} />
        <View style={styles.detailCategoryAmountItem}>
          <View style={styles.iconCircle}>
            <Icon name="cash" size={15} color={colors.primary} />
          </View>
          <View>
            <Text style={styles.detailCategoryAmountLabel}>Daily Levy</Text>
            <Text style={styles.detailCategoryAmountValue}>
              {(business.fixed_daily_levy || business.daily_levy || 0).toLocaleString()} TZS
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.detailInfoGrid}>
        <View style={styles.detailInfoItem}>
          <View style={styles.infoIconWrap}>
            <Icon name="store-outline" size={15} color={colors.primary} />
          </View>
          <Text style={styles.detailInfoLabel}>Type</Text>
          <Text style={styles.detailInfoValue}>
            {business.business_type_display || business.business_type || 'N/A'}
          </Text>
        </View>

        <View style={styles.detailInfoItem}>
          <View style={styles.infoIconWrap}>
            <Icon name="home-outline" size={15} color={colors.primary} />
          </View>
          <Text style={styles.detailInfoLabel}>Setup</Text>
          <Text style={styles.detailInfoValue}>
            {business.physical_setup_display || business.physical_setup || 'N/A'}
          </Text>
        </View>

        <View style={styles.detailInfoItem}>
          <View style={styles.infoIconWrap}>
            <Icon name="map-marker" size={15} color={colors.primary} />
          </View>
          <Text style={styles.detailInfoLabel}>Location</Text>
          <Text style={styles.detailInfoValue} numberOfLines={2}>
            {business.location || 'N/A'}
          </Text>
        </View>

        <View style={styles.detailInfoItem}>
          <View style={styles.infoIconWrap}>
            <Icon name="calendar-month" size={15} color={colors.primary} />
          </View>
          <Text style={styles.detailInfoLabel}>Monthly</Text>
          <Text style={styles.detailInfoValue}>
            {(business.fixed_monthly_levy || business.monthly_levy || 0).toLocaleString()} TZS
          </Text>
        </View>

        <View style={[styles.detailInfoItem, styles.detailInfoItemLast]}>
          <View style={styles.infoIconWrap}>
            <Icon name="shield-check" size={15} color={colors.primary} />
          </View>
          <Text style={styles.detailInfoLabel}>ID</Text>
          <Text style={styles.detailInfoValue}>{business.id}</Text>
        </View>
      </View>

      <View style={styles.detailPaymentStatus}>
        {isPaid ? (
          <View style={styles.paymentStatusPaid}>
            <View style={[styles.paymentIconCircle, { backgroundColor: colors.success }]}>
              <Icon name="check" size={16} color={colors.white} />
            </View>
            <View style={styles.paymentTextWrap}>
              <Text style={styles.paymentStatusPaidText}>✓ Paid Today</Text>
              <Text style={styles.paymentStatusPaidSubtext}>Payment completed</Text>
            </View>
          </View>
        ) : (
          <View style={styles.paymentStatusUnpaid}>
            <View style={[styles.paymentIconCircle, { backgroundColor: colors.error }]}>
              <Icon name="clock-outline" size={16} color={colors.white} />
            </View>
            <View style={styles.paymentTextWrap}>
              <Text style={styles.paymentStatusUnpaidText}>Not Paid Today</Text>
              <Text style={styles.paymentStatusUnpaidSubtext}>Payment pending</Text>
            </View>
          </View>
        )}
      </View>
    </Animated.View>
  );
};

// ============================================
// MAIN COMPONENT - FIXED
// ============================================
const BusinessDetails = ({ navigation }) => {
  const { businesses, isLoading, fetchBusinesses,  } = useTrader();
  const { t } = useLanguage();
  const [refreshing, setRefreshing] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  
  // ✅ FIX: Use ref to track if data is already loaded
  const hasLoadedRef = useRef(false);

  const numbersScrollRef = useRef(null);
  const cardsScrollRef = useRef(null);
  const indicatorAnim = useRef(new Animated.Value(0)).current;
  const cardsScrollX = useRef(new Animated.Value(0)).current;

  // ============================================
  // ✅ FIXED: Load data ONCE on mount
  // ============================================
  useEffect(() => {
    if (!hasLoadedRef.current && businesses.length === 0) {
      hasLoadedRef.current = true;
      fetchBusinesses();
    }
  }, [fetchBusinesses, businesses.length]);

  // ============================================
  // ✅ Update selected index when businesses change
  // ============================================
  useEffect(() => {
    if (businesses && businesses.length > 0) {
      setSelectedIndex(0);
      indicatorAnim.setValue(0);
      cardsScrollX.setValue(0);
    }
  }, [businesses, indicatorAnim, cardsScrollX]);

  // ============================================
  // ✅ Refresh on pull
  // ============================================
  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await fetchBusinesses();
    setRefreshing(false);
  }, [fetchBusinesses]);

  const handleBack = () => {
    navigation.goBack();
  };

  const handleSelectBusiness = (index) => {
    setSelectedIndex(index);
    cardsScrollRef.current?.scrollTo({
      x: index * CARD_STRIDE,
      animated: true,
    });
  };

  const handleCardsMomentumScrollEnd = (event) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(offsetX / CARD_STRIDE);
    if (index !== selectedIndex && index >= 0 && index < businesses.length) {
      setSelectedIndex(index);
    }
  };

  // ============================================
  // RENDER
  // ============================================
  if (isLoading && businesses.length === 0) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  if (!businesses || businesses.length === 0) {
    return (
      <View style={styles.container}>
        <Header title="My Registered Businesses" showBack={true} onBackPress={handleBack} />
        <View style={styles.emptyContainer}>
          <Icon name="store-off" size={60} color={colors.gray400} />
          <Text style={styles.emptyTitle}>No Businesses Found</Text>
          <Text style={styles.emptyText}>You don't have any active businesses.</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Header
        title="My Registered Businesses"
        showBack={true}
        showLogout={false}
        showNotification={false}
        showLanguage={false}
        onBackPress={handleBack}
      />

      <Animated.ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[colors.primary]} />
        }
      >
        <View style={styles.headingSection}>
          <Text style={styles.headingTitle}>My Registered Businesses</Text>
          <Text style={styles.headingSubtitle}>Swipe left or right to view your businesses</Text>
        </View>

        {/* Business Numbers */}
        <View style={styles.businessNumbersContainer}>
          <Animated.ScrollView
            ref={numbersScrollRef}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.businessNumbersContent}
          >
            <Animated.View
              pointerEvents="none"
              style={[
                styles.slidingPill,
                {
                  transform: [
                    {
                      translateX: indicatorAnim.interpolate({
                        inputRange: [0, Math.max(businesses.length - 1, 1)],
                        outputRange: [0, NUMBER_ITEM_STRIDE * Math.max(businesses.length - 1, 1)],
                      }),
                    },
                  ],
                },
              ]}
            />

            {businesses.map((item, index) => {
              const isSelected = selectedIndex === index;
              const isPaid = item.has_paid_today === true;

              return (
                <TouchableOpacity
                  key={item.id}
                  style={styles.businessNumberItem}
                  onPress={() => handleSelectBusiness(index)}
                  activeOpacity={0.7}
                >
                  <Text
                    style={[
                      styles.businessNumberText,
                      isSelected && styles.businessNumberTextActive,
                    ]}
                  >
                    {index + 1}
                  </Text>
                  <View
                    style={[
                      styles.paidDot,
                      { backgroundColor: isPaid ? colors.success : colors.gray300 },
                    ]}
                  />
                </TouchableOpacity>
              );
            })}
          </Animated.ScrollView>
        </View>

        {/* Cards Carousel */}
        <Animated.ScrollView
          ref={cardsScrollRef}
          horizontal
          pagingEnabled
          decelerationRate="fast"
          snapToInterval={CARD_STRIDE}
          snapToAlignment="start"
          showsHorizontalScrollIndicator={false}
          scrollEventThrottle={16}
          onScroll={Animated.event(
            [{ nativeEvent: { contentOffset: { x: cardsScrollX } } }],
            { useNativeDriver: true }
          )}
          onMomentumScrollEnd={handleCardsMomentumScrollEnd}
          contentContainerStyle={styles.cardsCarouselContent}
        >
          {businesses.map((business, index) => (
            <View key={business.id} style={styles.cardSlot}>
              <BusinessCard business={business} index={index} scrollX={cardsScrollX} t={t} />
            </View>
          ))}
        </Animated.ScrollView>

        <View style={styles.dotsRow}>
          {businesses.map((_, index) => {
            const isActive = index === selectedIndex;
            return <View key={index} style={[styles.dot, isActive && styles.dotActive]} />;
          })}
        </View>
      </Animated.ScrollView>
    </View>
  );
};

// ============================================
// STYLES
// ============================================
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.background },
  loadingText: { fontSize: 16, color: colors.textSecondary, marginTop: 12 },
  scrollContent: { paddingTop: 16, paddingBottom: 32 },
  headingSection: { marginBottom: 16, paddingHorizontal: 16 },
  headingTitle: { fontSize: 19, fontWeight: 'bold', color: colors.textPrimary },
  headingSubtitle: { fontSize: 13, color: colors.textSecondary, marginTop: 2 },
  businessNumbersContainer: { marginBottom: 18, paddingVertical: 4 },
  businessNumbersContent: { paddingHorizontal: 16, alignItems: 'center' },
  slidingPill: {
    position: 'absolute',
    left: 16,
    width: NUMBER_ITEM_SIZE,
    height: NUMBER_ITEM_SIZE,
    borderRadius: NUMBER_ITEM_SIZE / 2,
    backgroundColor: colors.primary,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.35,
    shadowRadius: 6,
    elevation: 4,
  },
  businessNumberItem: {
    width: NUMBER_ITEM_SIZE,
    height: NUMBER_ITEM_SIZE,
    borderRadius: NUMBER_ITEM_SIZE / 2,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: NUMBER_ITEM_GAP,
  },
  businessNumberText: { fontSize: 16, fontWeight: '600', color: colors.textSecondary },
  businessNumberTextActive: { color: colors.white, fontWeight: '700' },
  paidDot: { position: 'absolute', bottom: 2, width: 6, height: 6, borderRadius: 3 },
  cardsCarouselContent: { paddingHorizontal: 16 },
  cardSlot: { width: CARD_WIDTH, marginRight: CARD_GAP },
  dotsRow: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginTop: 14 },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.gray300, marginHorizontal: 3 },
  dotActive: { width: 18, backgroundColor: colors.primary },
  detailCard: {
    backgroundColor: colors.cardBackground,
    borderRadius: 18,
    padding: 20,
    paddingTop: 22,
    overflow: 'hidden',
    shadowColor: colors.primaryDark,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 4,
  },
  cardAccentBar: { position: 'absolute', top: 0, left: 0, right: 0, height: 5 },
  primaryBadge: {
    position: 'absolute',
    top: 16,
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.secondary,
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  primaryBadgeText: { fontSize: 10, fontWeight: '700', color: colors.textOnSecondary, marginLeft: 4, letterSpacing: 0.5 },
  detailBusinessName: {
    fontSize: 19,
    fontWeight: 'bold',
    color: colors.textPrimary,
    textAlign: 'center',
    marginTop: 4,
    marginBottom: 8,
    paddingRight: 8,
  },
  statusPillRow: { alignItems: 'center', marginBottom: 16 },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
  },
  statusPillDot: { width: 6, height: 6, borderRadius: 3, marginRight: 6 },
  statusPillText: { fontSize: 12, fontWeight: '700' },
  detailCategoryAmountRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primaryBg,
    borderRadius: 14,
    padding: 14,
    marginBottom: 16,
  },
  detailCategoryAmountItem: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  detailDivider: { width: 1, height: 32, backgroundColor: colors.border, marginHorizontal: 10 },
  categoryDot: { width: 14, height: 14, borderRadius: 7, marginRight: 8 },
  iconCircle: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  detailCategoryAmountLabel: { fontSize: 11, color: colors.textSecondary, marginBottom: 1 },
  detailCategoryAmountValue: { fontSize: 15, fontWeight: '700', color: colors.primaryDark },
  detailInfoGrid: { marginBottom: 16 },
  detailInfoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  detailInfoItemLast: { borderBottomWidth: 0 },
  infoIconWrap: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: colors.primaryBg,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  detailInfoLabel: { fontSize: 12, color: colors.textSecondary, width: 82 },
  detailInfoValue: { fontSize: 13, fontWeight: '600', color: colors.textPrimary, flex: 1, textAlign: 'right' },
  detailPaymentStatus: { marginBottom: 4 },
  paymentStatusPaid: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.successBg,
    borderRadius: 14,
    padding: 14,
  },
  paymentStatusUnpaid: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.errorBg,
    borderRadius: 14,
    padding: 14,
  },
  paymentIconCircle: { width: 34, height: 34, borderRadius: 17, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  paymentTextWrap: { flex: 1 },
  paymentStatusPaidText: { fontSize: 15, fontWeight: '700', color: colors.successDark },
  paymentStatusPaidSubtext: { fontSize: 12, color: colors.success, marginTop: 1 },
  paymentStatusUnpaidText: { fontSize: 15, fontWeight: '700', color: colors.errorDark },
  paymentStatusUnpaidSubtext: { fontSize: 12, color: colors.error, marginTop: 1 },
  emptyContainer: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingVertical: 60 },
  emptyTitle: { fontSize: 18, fontWeight: '600', color: colors.textPrimary, marginTop: 16 },
  emptyText: { fontSize: 14, color: colors.textSecondary, textAlign: 'center', marginTop: 8, paddingHorizontal: 32 },
});

export default BusinessDetails;