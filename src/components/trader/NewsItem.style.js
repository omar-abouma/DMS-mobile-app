// src/components/trader/NewsItem.style.js

import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    padding: 12,
    borderRadius: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#EEEEEE',
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 12,
  },
  imagePlaceholder: {
    width: 80,
    height: 80,
    borderRadius: 8,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  contentContainer: {
    flex: 1,
  },
  title: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 14,
    color: '#212121',
    marginBottom: 4,
  },
  summary: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#757575',
    marginBottom: 6,
  },
  metaContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  date: {
    fontFamily: 'Inter-Regular',
    fontSize: 10,
    color: '#9E9E9E',
    marginLeft: 4,
  },
  viewIcon: {
    marginLeft: 12,
  },
  views: {
    fontFamily: 'Inter-Regular',
    fontSize: 10,
    color: '#9E9E9E',
    marginLeft: 4,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#1A5F7A',
    marginLeft: 8,
    alignSelf: 'center',
  },
});