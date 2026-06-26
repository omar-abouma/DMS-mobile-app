import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  ActivityIndicator,
  Share,
  Linking,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { styles } from './NewsDetailScreen.style';
import Header from '../../components/common/Header';
import Button from '../../components/common/Button';
import { useLanguage } from '../../hooks/useLanguage';
import { colors } from '../../config/colors';
import api from '../../config/api';

const NewsDetailScreen = ({ navigation, route }) => {
  const { newsId, newsItem: initialNewsItem } = route.params;
  const { t } = useLanguage();
  
  const [news, setNews] = useState(initialNewsItem || null);
  const [isLoading, setIsLoading] = useState(!initialNewsItem);

  const fetchNewsDetail = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await api.get(`/news/${newsId}/`);
      if (response.data.success) {
        setNews(response.data.news);
      }
    } catch (error) {
      console.error('Fetch news detail error:', error);
      // Mock data for demo
      setNews({
        id: newsId,
        title: t('mock_news_title_1'),
        summary: t('mock_news_summary_1'),
        content: t('mock_news_content_1'),
        category: 'Announcement',
        image_url: null,
        published_at: '2026-04-25T08:00:00Z',
        view_count: 245,
        author_name: t('tax_authority'),
      });
    } finally {
      setIsLoading(false);
    }
  }, [newsId, t]);

  useEffect(() => {
    if (!initialNewsItem) {
      fetchNewsDetail();
    }
  }, [fetchNewsDetail, initialNewsItem]);

  const handleShare = async () => {
    try {
      await Share.share({
        message: t('share_news_message', { 
          title: news?.title, 
          summary: news?.summary 
        }),
        title: news?.title,
      });
    } catch (error) {
      console.error('Share error:', error);
    }
  };

  const handleContact = () => {
    Linking.openURL('tel:0800123456');
  };

  const formatDate = (dateString) => {
    if (!dateString) return t('na');
    const date = new Date(dateString);
    const lang = t('language_code') === 'sw' ? 'sw-TZ' : 'en-US';
    return date.toLocaleDateString(lang, { 
      month: 'long', 
      day: 'numeric', 
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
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

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={styles.loadingText}>{t('loading_news_detail')}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Header title={t('news')} showBack={true} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Hero Section */}
        {news?.image_url ? (
          <Image source={{ uri: news.image_url }} style={styles.heroImage} />
        ) : (
          <View style={[styles.heroPlaceholder, { backgroundColor: `${getCategoryColor(news?.category)}15` }]}>
            <Icon name={getCategoryIcon(news?.category)} size={60} color={getCategoryColor(news?.category)} />
          </View>
        )}

        {/* Content Section */}
        <View style={styles.contentContainer}>
          {/* Category and Date */}
          <View style={styles.metaRow}>
            <View style={[styles.categoryBadge, { backgroundColor: `${getCategoryColor(news?.category)}15` }]}>
              <Icon name={getCategoryIcon(news?.category)} size={12} color={getCategoryColor(news?.category)} />
              <Text style={[styles.categoryText, { color: getCategoryColor(news?.category) }]}>
                {getCategoryLabel(news?.category)}
              </Text>
            </View>
            <Text style={styles.dateText}>{formatDate(news?.published_at)}</Text>
          </View>

          {/* Title */}
          <Text style={styles.title}>{news?.title}</Text>

          {/* Author and Views */}
          <View style={styles.authorRow}>
            <Icon name="account" size={14} color={colors.gray500} />
            <Text style={styles.authorText}>{news?.author_name || t('dms_authority')}</Text>
            <Icon name="eye" size={14} color={colors.gray500} style={styles.viewIcon} />
            <Text style={styles.viewsText}>{t('views', { count: news?.view_count })}</Text>
          </View>

          {/* Summary */}
          <View style={styles.summaryBox}>
            <Text style={styles.summaryText}>{news?.summary}</Text>
          </View>

          {/* Full Content */}
          <Text style={styles.contentText}>{news?.content}</Text>

          {/* Action Buttons */}
          <View style={styles.actionButtons}>
            <Button
              title={t('share')}
              onPress={handleShare}
              variant="outline"
              icon="share-variant"
              style={styles.actionButton}
            />
            <Button
              title={t('contact')}
              onPress={handleContact}
              variant="outline"
              icon="phone"
              style={styles.actionButton}
            />
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default NewsDetailScreen;