// src/components/trader/NewsItem.jsx

import React from 'react';
import { TouchableOpacity, Text, View, Image } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { styles } from './NewsItem.style';

const NewsItem = ({ news, onPress }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.7}>
      {news.image_url ? (
        <Image source={{ uri: news.image_url }} style={styles.image} />
      ) : (
        <View style={styles.imagePlaceholder}>
          <Icon name="newspaper" size={24} color="#9E9E9E" />
        </View>
      )}
      
      <View style={styles.contentContainer}>
        <Text style={styles.title} numberOfLines={2}>
          {news.title}
        </Text>
        <Text style={styles.summary} numberOfLines={2}>
          {news.summary}
        </Text>
        <View style={styles.metaContainer}>
          <Icon name="calendar" size={12} color="#9E9E9E" />
          <Text style={styles.date}>{formatDate(news.published_at || news.created_at)}</Text>
          <Icon name="eye" size={12} color="#9E9E9E" style={styles.viewIcon} />
          <Text style={styles.views}>{news.view_count || 0} views</Text>
        </View>
      </View>
      
      {!news.is_read && <View style={styles.unreadDot} />}
    </TouchableOpacity>
  );
};

export default NewsItem;