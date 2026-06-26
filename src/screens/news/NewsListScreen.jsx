import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  RefreshControl,
  ActivityIndicator,
  Image,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { styles } from './NewsListScreen.style';
import Header from '../../components/common/Header';
import { useLanguage } from '../../hooks/useLanguage';
import { colors } from '../../config/colors';
import api from '../../config/api';

const NewsListScreen = ({ navigation }) => {
  const { t } = useLanguage();
  
  const [news, setNews] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  const fetchNews = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await api.get('/news/');
      if (response.data.success) {
        setNews(response.data.news || []);
      }
    } catch (error) {
      console.error('Fetch news error:', error);
      // Mock data for demo
      setNews([
        {
          id: 1,
          title: t('mock_news_title_1'),
          summary: t('mock_news_summary_1'),
          content: 'Full content here...',
          category: 'Announcement',
          image_url: null,
          published_at: '2026-04-25T08:00:00Z',
          view_count: 245,
          is_read: false,
        },
        {
          id: 2,
          title: t('mock_news_title_2'),
          summary: t('mock_news_summary_2'),
          content: 'Full content here...',
          category: 'Opportunity',
          image_url: null,
          published_at: '2026-04-20T10:30:00Z',
          view_count: 189,
          is_read: true,
        },
        {
          id: 3,
          title: t('mock_news_title_3'),
          summary: t('mock_news_summary_3'),
          content: 'Full content here...',
          category: 'Inspection',
          image_url: null,
          published_at: '2026-04-18T14:15:00Z',
          view_count: 432,
          is_read: false,
        },
        {
          id: 4,
          title: t('mock_news_title_4'),
          summary: t('mock_news_summary_4'),
          content: 'Full content here...',
          category: 'Event',
          image_url: null,
          published_at: '2026-04-15T09:00:00Z',
          view_count: 156,
          is_read: true,
        },
        {
          id: 5,
          title: t('mock_news_title_5'),
          summary: t('mock_news_summary_5'),
          content: 'Full content here...',
          category: 'Training',
          image_url: null,
          published_at: '2026-04-10T11:45:00Z',
          view_count: 98,
          is_read: true,
        },
      ]);
    } finally {
      setIsLoading(false);
      setRefreshing(false);
    }
  }, [t]);

  const fetchUnreadCount = useCallback(async () => {
    try {
      const response = await api.get('/news/unread/count/');
      if (response.data.success) {
        setUnreadCount(response.data.unread_count || 0);
      }
    } catch (error) {
      console.error('Fetch unread count error:', error);
    }
  }, []);

  useEffect(() => {
    fetchNews();
    fetchUnreadCount();
  }, [fetchNews, fetchUnreadCount]);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    fetchNews();
    fetchUnreadCount();
  }, [fetchNews, fetchUnreadCount]);

  const handleNewsPress = async (newsItem) => {
    // Mark as read when pressed
    if (!newsItem.is_read) {
      try {
        await api.post(`/news/${newsItem.id}/read/`);
        setUnreadCount(prev => Math.max(0, prev - 1));
      } catch (error) {
        console.error('Mark as read error:', error);
      }
    }
    navigation.navigate('NewsDetail', { newsId: newsItem.id, newsItem });
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffDays = Math.floor((now - date) / (1000 * 60 * 60 * 24));
    const lang = t('language_code') === 'sw' ? 'sw' : 'en';
    
    if (diffDays === 0) {
      return t('today');
    } else if (diffDays === 1) {
      return t('yesterday');
    } else if (diffDays < 7) {
      return t('days_ago', { count: diffDays });
    } else {
      return date.toLocaleDateString(lang === 'sw' ? 'sw-TZ' : 'en-US', { 
        month: 'short', 
        day: 'numeric', 
        year: 'numeric' 
      });
    }
  };

  const getCategoryIcon = (category) => {
    const icons = {
      Announcement: 'bullhorn',
      Opportunity: 'hand-coin',
      Inspection: 'shield-check',
      Event: 'calendar-star',
      Training: 'school',
    };
    return icons[category] || 'newspaper';
  };

  const getCategoryColor = (category) => {
    const colorsMap = {
      Announcement: colors.warning,
      Opportunity: colors.success,
      Inspection: colors.primary,
      Event: colors.secondary,
      Training: colors.info,
    };
    return colorsMap[category] || colors.gray600;
  };

  const getCategoryLabel = (category) => {
    const labels = {
      Announcement: t('announcement'),
      Opportunity: t('opportunity'),
      Inspection: t('inspection'),
      Event: t('event'),
      Training: t('training'),
    };
    return labels[category] || category;
  };

  const renderNewsItem = ({ item }) => (
    <TouchableOpacity
      style={[styles.newsItem, !item.is_read && styles.newsItemUnread]}
      onPress={() => handleNewsPress(item)}
      activeOpacity={0.7}
    >
      {item.image_url ? (
        <Image source={{ uri: item.image_url }} style={styles.newsImage} />
      ) : (
        <View style={[styles.newsImagePlaceholder, { backgroundColor: `${getCategoryColor(item.category)}15` }]}>
          <Icon name={getCategoryIcon(item.category)} size={32} color={getCategoryColor(item.category)} />
        </View>
      )}
      
      <View style={styles.newsContent}>
        <View style={styles.newsHeader}>
          <View style={[styles.categoryBadge, { backgroundColor: `${getCategoryColor(item.category)}15` }]}>
            <Icon name={getCategoryIcon(item.category)} size={10} color={getCategoryColor(item.category)} />
            <Text style={[styles.categoryText, { color: getCategoryColor(item.category) }]}>
              {getCategoryLabel(item.category)}
            </Text>
          </View>
          {!item.is_read && <View style={styles.unreadDot} />}
        </View>
        
        <Text style={styles.newsTitle} numberOfLines={2}>
          {item.title}
        </Text>
        <Text style={styles.newsSummary} numberOfLines={2}>
          {item.summary}
        </Text>
        
        <View style={styles.newsFooter}>
          <Icon name="calendar" size={12} color={colors.gray500} />
          <Text style={styles.newsDate}>{formatDate(item.published_at)}</Text>
          <Icon name="eye" size={12} color={colors.gray500} style={styles.viewIcon} />
          <Text style={styles.newsViews}>{t('views', { count: item.view_count })}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <Icon name="newspaper-variant-outline" size={60} color={colors.gray400} />
      <Text style={styles.emptyTitle}>{t('no_news')}</Text>
      <Text style={styles.emptyText}>
        {t('no_news_description')}
      </Text>
    </View>
  );

  if (isLoading && !refreshing) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={styles.loadingText}>{t('loading_news')}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Header title={t('news')} showBack={true} />

      {/* BANNER - Same as PaymentHistoryScreen */}
      <View style={styles.bannerContainer}>
        <View style={styles.bannerIcon}>
          <Icon name="newspaper-variant" size={24} color={colors.primary} />
        </View>
        <View style={styles.bannerContent}>
          <Text style={styles.bannerTitle}>{t('news') || 'News & Updates'}</Text>
          <Text style={styles.bannerSubtitle}>
            {t('news_banner_message') || 'Stay informed with latest news and announcements'}
          </Text>
        </View>
      </View>

      {/* Unread Count Badge */}
      {unreadCount > 0 && (
        <View style={styles.unreadContainer}>
          <Icon name="bell" size={16} color={colors.white} />
          <Text style={styles.unreadText}>
            {t('unread_news_count', { count: unreadCount })}
          </Text>
        </View>
      )}

      <FlatList
        data={news}
        renderItem={renderNewsItem}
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

export default NewsListScreen;