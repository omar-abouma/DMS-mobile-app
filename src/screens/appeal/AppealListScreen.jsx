// src/screens/appeal/AppealListScreen.jsx - ESLINT CLEAN VERSION

import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  RefreshControl,
  ActivityIndicator,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { styles } from './AppealListScreen.style';
import Header from '../../components/common/Header';
import Button from '../../components/common/Button';
import StatusBadge from '../../components/common/StatusBadge';
import { useLanguage } from '../../hooks/useLanguage';
import { colors } from '../../config/colors';
import { appealService } from '../../services/appeal';

const AppealListScreen = ({ navigation }) => {
  const { t } = useLanguage();

  // ============================================
  // STATE
  // ============================================
  const [appeals, setAppeals] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [filter, setFilter] = useState('all');
  const [fetchError, setFetchError] = useState(null);
  const [isFetchingMore, setIsFetchingMore] = useState(false);
  const [nextPage, setNextPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  // ============================================
  // FETCH APPEALS
  // ============================================
  const fetchAppeals = useCallback(
    async (page = 1, shouldAppend = false) => {
      if (page === 1) {
        setIsLoading(true);
        setFetchError(null);
      } else {
        setIsFetchingMore(true);
      }

      try {
        const statusFilter = filter !== 'all' ? filter : null;
        const response = await appealService.getList(statusFilter);

        if (response && response.success) {
          const appealsData = response.appeals || [];
          const count = response.count || appealsData.length;

          if (shouldAppend) {
            setAppeals((prev) => [...prev, ...appealsData]);
          } else {
            setAppeals(appealsData);
          }

          const totalPages = response.total_pages || Math.ceil(count / 20);
          setHasMore(page < totalPages);
          setNextPage(page + 1);
        } else {
          if (Array.isArray(response)) {
            setAppeals(response);
            setHasMore(false);
          } else {
            setAppeals([]);
            setHasMore(false);
          }
        }
      } catch (err) {
        console.error('Fetch appeals error:', err);
        setFetchError(err.message || t('failed_to_load_appeals'));

        Alert.alert(
          t('error') || 'Error',
          err.message || t('failed_to_load_appeals') || 'Failed to load appeals. Please try again.',
          [
            {
              text: t('retry') || 'Retry',
              onPress: () => fetchAppeals(1, false),
            },
            {
              text: t('cancel') || 'Cancel',
              style: 'cancel',
            },
          ]
        );
      } finally {
        setIsLoading(false);
        setRefreshing(false);
        setIsFetchingMore(false);
      }
    },
    [filter, t]
  );

  // ============================================
  // LOAD MORE
  // ============================================
  const loadMore = useCallback(() => {
    if (!isFetchingMore && hasMore && !isLoading) {
      fetchAppeals(nextPage, true);
    }
  }, [fetchAppeals, hasMore, isFetchingMore, isLoading, nextPage]);

  // ============================================
  // EFFECTS
  // ============================================
  useEffect(() => {
    fetchAppeals(1, false);
  }, [fetchAppeals]);

  // ============================================
  // REFRESH
  // ============================================
  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setHasMore(true);
    setNextPage(1);
    fetchAppeals(1, false);
  }, [fetchAppeals]);

  // ============================================
  // FILTER CHANGE
  // ============================================
  const handleFilterChange = useCallback(
    (newFilter) => {
      setFilter(newFilter);
      setHasMore(true);
      setNextPage(1);
      fetchAppeals(1, false);
    },
    [fetchAppeals]
  );

  // ============================================
  // HELPERS
  // ============================================
  const getFilteredAppeals = () => {
    if (filter === 'all') return appeals;
    if (filter === 'pending') {
      return appeals.filter(
        (a) => a.status === 'pending' || a.status === 'under_review'
      );
    }
    if (filter === 'resolved') {
      return appeals.filter(
        (a) =>
          a.status === 'approved' ||
          a.status === 'rejected' ||
          a.status === 'resolved' ||
          a.status === 'auto_resolved'
      );
    }
    return appeals;
  };

  const getAppealTypeIcon = (type) => {
    const icons = {
      excuse_request: 'calendar-check',
      wrong_levy: 'cash-remove',
      wrong_penalty: 'alert-circle',
      payment_not_recorded: 'credit-card-off',
      duplicate_payment: 'cash-multiple',
      wrong_category: 'tag',
      harassment: 'account-alert',
      other: 'help-circle',
    };
    return icons[type] || 'file-document';
  };

  const getAppealTypeLabel = (type) => {
    const labels = {
      excuse_request: t('excuse_request') || 'Excuse Request',
      wrong_levy: t('wrong_levy') || 'Wrong Levy',
      wrong_penalty: t('wrong_penalty') || 'Wrong Penalty',
      payment_not_recorded: t('payment_not_recorded') || 'Payment Not Recorded',
      duplicate_payment: t('duplicate_payment') || 'Duplicate Payment',
      wrong_category: t('wrong_category') || 'Wrong Category',
      harassment: t('harassment') || 'Harassment',
      other: t('other') || 'Other',
    };
    return labels[type] || type;
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    try {
      const date = new Date(dateString);
      const lang = t('language_code') === 'sw' ? 'sw-TZ' : 'en-US';
      return date.toLocaleDateString(lang, {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });
    } catch {
      return dateString;
    }
  };

  // ============================================
  // RENDER FUNCTIONS
  // ============================================
  const renderAppealItem = ({ item }) => {
    const isEscalated = item.escalation_level && item.escalation_level > 0;

    return (
      <TouchableOpacity
        style={styles.appealItem}
        onPress={() => navigation.navigate('AppealDetail', { appealId: item.id })}
        activeOpacity={0.7}
      >
        <View style={styles.appealIcon}>
          <Icon name={getAppealTypeIcon(item.appeal_type)} size={24} color={colors.primary} />
        </View>

        <View style={styles.appealContent}>
          <View style={styles.appealHeader}>
            <Text style={styles.appealType} numberOfLines={1}>
              {getAppealTypeLabel(item.appeal_type)}
            </Text>
            <StatusBadge
              status={item.status}
              size="small"
              customLabel={
                isEscalated ? `Escalated (Lv${item.escalation_level})` : undefined
              }
            />
          </View>

          <Text style={styles.appealReason} numberOfLines={2}>
            {item.written_reason || t('no_reason_provided')}
          </Text>

          <View style={styles.appealMeta}>
            <Text style={styles.appealDate}>
              {t('submitted')}: {formatDate(item.submitted_date)}
            </Text>
            {item.affected_days && item.affected_days.length > 0 && (
              <View style={styles.daysBadge}>
                <Icon name="calendar-multiple" size={12} color={colors.primary} />
                <Text style={styles.daysBadgeText}>
                  {item.affected_days.length} {t('days')}
                </Text>
              </View>
            )}
          </View>
        </View>

        <Icon name="chevron-right" size={20} color={colors.gray400} />
      </TouchableOpacity>
    );
  };

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <Icon name="file-document-outline" size={60} color={colors.gray400} />
      <Text style={styles.emptyTitle}>{t('no_appeals') || 'No Appeals'}</Text>
      <Text style={styles.emptyText}>
        {t('no_appeals_description') || 'You have not submitted any appeals yet.'}
      </Text>
      <Button
        title={t('submit_appeal') || 'Submit Appeal'}
        onPress={() => navigation.navigate('AppealSubmit')}
        style={styles.emptyButton}
        icon="plus"
      />
    </View>
  );

  const renderFilterTabs = () => {
    const pendingCount = appeals.filter(
      (a) => a.status === 'pending' || a.status === 'under_review'
    ).length;
    const resolvedCount = appeals.filter(
      (a) =>
        a.status === 'approved' ||
        a.status === 'rejected' ||
        a.status === 'resolved' ||
        a.status === 'auto_resolved'
    ).length;

    return (
      <View style={styles.filterContainer}>
        <TouchableOpacity
          style={[styles.filterTab, filter === 'all' && styles.filterTabActive]}
          onPress={() => handleFilterChange('all')}
        >
          <Text style={[styles.filterText, filter === 'all' && styles.filterTextActive]}>
            {t('all') || 'All'} ({appeals.length})
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.filterTab, filter === 'pending' && styles.filterTabActive]}
          onPress={() => handleFilterChange('pending')}
        >
          <Text style={[styles.filterText, filter === 'pending' && styles.filterTextActive]}>
            {t('pending') || 'Pending'} ({pendingCount})
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.filterTab, filter === 'resolved' && styles.filterTabActive]}
          onPress={() => handleFilterChange('resolved')}
        >
          <Text style={[styles.filterText, filter === 'resolved' && styles.filterTextActive]}>
            {t('resolved') || 'Resolved'} ({resolvedCount})
          </Text>
        </TouchableOpacity>
      </View>
    );
  };

  const renderFooter = () => {
    if (!isFetchingMore) return null;
    return (
      <View style={styles.footerLoader}>
        <ActivityIndicator size="small" color={colors.primary} />
        <Text style={styles.footerText}>{t('loading_more') || 'Loading more...'}</Text>
      </View>
    );
  };

  // ============================================
  // ERROR STATE
  // ============================================
  if (fetchError && !isLoading && appeals.length === 0) {
    return (
      <View style={styles.container}>
        <Header title={t('my_appeals') || 'My Appeals'} showBack={true} />
        <View style={styles.errorContainer}>
          <Icon name="alert-circle" size={60} color={colors.error} />
          <Text style={styles.errorTitle}>{t('oops') || 'Oops!'}</Text>
          <Text style={styles.errorText}>{fetchError}</Text>
          <Button
            title={t('try_again') || 'Try Again'}
            onPress={() => fetchAppeals(1, false)}
            variant="primary"
            style={styles.errorButton}
          />
        </View>
      </View>
    );
  }

  // ============================================
  // LOADING STATE
  // ============================================
  if (isLoading && !refreshing) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={styles.loadingText}>{t('loading_appeals') || 'Loading appeals...'}</Text>
      </View>
    );
  }

  // ============================================
  // MAIN RENDER
  // ============================================
  const filteredAppeals = getFilteredAppeals();

  return (
    <View style={styles.container}>
      <Header title={t('my_appeals') || 'My Appeals'} showBack={true} />

      {/* BANNER */}
      <View style={styles.bannerContainer}>
        <View style={styles.bannerIcon}>
          <Icon name="file-document-outline" size={24} color={colors.primary} />
        </View>
        <View style={styles.bannerContent}>
          <Text style={styles.bannerTitle}>{t('my_appeals') || 'My Appeals'}</Text>
          <Text style={styles.bannerSubtitle}>
            {t('appeals_banner_message') || 'Submit and track your appeals here'}
          </Text>
        </View>
      </View>

      <View style={styles.headerActions}>
        <Button
          title={t('new_appeal') || 'New Appeal'}
          onPress={() => navigation.navigate('AppealSubmit')}
          variant="primary"
          size="small"
          icon="plus"
        />
      </View>

      {renderFilterTabs()}

      <FlatList
        data={filteredAppeals}
        renderItem={renderAppealItem}
        keyExtractor={(item) => item.id?.toString() || Math.random().toString()}
        contentContainerStyle={[
          styles.listContent,
          filteredAppeals.length === 0 && styles.emptyListContent,
        ]}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={[colors.primary]}
            tintColor={colors.primary}
          />
        }
        ListEmptyComponent={renderEmptyState}
        ListFooterComponent={renderFooter}
        onEndReached={loadMore}
        onEndReachedThreshold={0.3}
        initialNumToRender={10}
        maxToRenderPerBatch={15}
        windowSize={10}
      />
    </View>
  );
};

export default AppealListScreen;