import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  RefreshControl,
  ActivityIndicator
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { styles } from './AppealListScreen.style';
import Header from '../../components/common/Header';
import Button from '../../components/common/Button';
import StatusBadge from '../../components/common/StatusBadge';
import { useLanguage } from '../../hooks/useLanguage';
import { colors } from '../../config/colors';
import api from '../../config/api';

const AppealListScreen = ({ navigation }) => {
  const { t } = useLanguage();
  
  const [appeals, setAppeals] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [filter, setFilter] = useState('all'); // all, pending, resolved

  const fetchAppeals = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await api.get('/appeal/list/');
      if (response.data.success) {
        setAppeals(response.data.appeals || []);
      }
    } catch (error) {
      console.error('Fetch appeals error:', error);
      // Mock data for demo
      setAppeals([
        {
          id: 1,
          appeal_type: 'wrong_levy',
          written_reason: t('mock_wrong_levy_reason'),
          status: 'pending',
          submitted_date: '2026-04-15T10:30:00Z',
          resolution: null,
        },
        {
          id: 2,
          appeal_type: 'harassment',
          written_reason: t('mock_harassment_reason'),
          status: 'under_review',
          submitted_date: '2026-04-10T14:20:00Z',
          resolution: null,
        },
        {
          id: 3,
          appeal_type: 'payment_not_recorded',
          written_reason: t('mock_payment_not_recorded_reason'),
          status: 'resolved',
          submitted_date: '2026-04-01T09:15:00Z',
          resolution: t('mock_resolution'),
        },
      ]);
    } finally {
      setIsLoading(false);
      setRefreshing(false);
    }
  }, [t]);

  useEffect(() => {
    fetchAppeals();
  }, [fetchAppeals]);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    fetchAppeals();
  }, [fetchAppeals]);

  const getFilteredAppeals = () => {
    if (filter === 'all') return appeals;
    if (filter === 'pending') return appeals.filter(a => a.status === 'pending' || a.status === 'under_review');
    if (filter === 'resolved') return appeals.filter(a => a.status === 'resolved' || a.status === 'approved' || a.status === 'rejected');
    return appeals;
  };

  const getAppealTypeIcon = (type) => {
    const icons = {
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
      wrong_levy: t('wrong_levy'),
      wrong_penalty: t('wrong_penalty'),
      payment_not_recorded: t('payment_not_recorded'),
      duplicate_payment: t('duplicate_payment'),
      wrong_category: t('wrong_category'),
      harassment: t('harassment'),
      other: t('other'),
    };
    return labels[type] || type;
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const lang = t('language_code') === 'sw' ? 'sw-TZ' : 'en-US';
    return date.toLocaleDateString(lang, { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const renderAppealItem = ({ item }) => (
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
          <Text style={styles.appealType}>{getAppealTypeLabel(item.appeal_type)}</Text>
          <StatusBadge status={item.status} size="small" />
        </View>
        <Text style={styles.appealReason} numberOfLines={2}>
          {item.written_reason}
        </Text>
        <Text style={styles.appealDate}>{t('submitted')}: {formatDate(item.submitted_date)}</Text>
      </View>
      
      <Icon name="chevron-right" size={20} color={colors.gray400} />
    </TouchableOpacity>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <Icon name="file-document-outline" size={60} color={colors.gray400} />
      <Text style={styles.emptyTitle}>{t('no_appeals')}</Text>
      <Text style={styles.emptyText}>
        {t('no_appeals_description')}
      </Text>
      <Button
        title={t('submit_appeal')}
        onPress={() => navigation.navigate('AppealSubmit')}
        style={styles.emptyButton}
        icon="plus"
      />
    </View>
  );

  const renderFilterTabs = () => (
    <View style={styles.filterContainer}>
      <TouchableOpacity
        style={[styles.filterTab, filter === 'all' && styles.filterTabActive]}
        onPress={() => setFilter('all')}
      >
        <Text style={[styles.filterText, filter === 'all' && styles.filterTextActive]}>
          {t('all')} ({appeals.length})
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.filterTab, filter === 'pending' && styles.filterTabActive]}
        onPress={() => setFilter('pending')}
      >
        <Text style={[styles.filterText, filter === 'pending' && styles.filterTextActive]}>
          {t('pending')} ({appeals.filter(a => a.status === 'pending' || a.status === 'under_review').length})
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.filterTab, filter === 'resolved' && styles.filterTabActive]}
        onPress={() => setFilter('resolved')}
      >
        <Text style={[styles.filterText, filter === 'resolved' && styles.filterTextActive]}>
          {t('resolved')} ({appeals.filter(a => a.status === 'resolved' || a.status === 'approved' || a.status === 'rejected').length})
        </Text>
      </TouchableOpacity>
    </View>
  );

  if (isLoading && !refreshing) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={styles.loadingText}>{t('loading_appeals')}</Text>
      </View>
    );
  }

  const filteredAppeals = getFilteredAppeals();

  return (
    <View style={styles.container}>
      <Header title={t('my_appeals')} showBack={true} />

      {/* BANNER - Same as PaymentHistoryScreen */}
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
          title={t('new_appeal')}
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
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[colors.primary]} />
        }
        ListEmptyComponent={renderEmptyState}
      />
    </View>
  );
};

export default AppealListScreen;