// src/components/common/StatusBadge.jsx

import React from 'react';
import { View, Text } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { styles } from './StatusBadge.style';

const StatusBadge = ({ status, size = 'small', showIcon = true }) => {
  const getStatusConfig = () => {
    const configs = {
      active: { color: '#4CAF50', bg: '#E8F5E9', icon: 'check-circle', label: 'Active' },
      paid: { color: '#4CAF50', bg: '#E8F5E9', icon: 'check-circle', label: 'Paid' },
      completed: { color: '#4CAF50', bg: '#E8F5E9', icon: 'check-circle', label: 'Completed' },
      approved: { color: '#4CAF50', bg: '#E8F5E9', icon: 'check-circle', label: 'Approved' },
      resolved: { color: '#4CAF50', bg: '#E8F5E9', icon: 'check-circle', label: 'Resolved' },
      pending: { color: '#FFC107', bg: '#FFF8E1', icon: 'clock-outline', label: 'Pending' },
      suspended: { color: '#FF9800', bg: '#FFF3E0', icon: 'pause-circle', label: 'Suspended' },
      overdue: { color: '#F44336', bg: '#FFEBEE', icon: 'alert-circle', label: 'Overdue' },
      failed: { color: '#F44336', bg: '#FFEBEE', icon: 'close-circle', label: 'Failed' },
      rejected: { color: '#F44336', bg: '#FFEBEE', icon: 'close-circle', label: 'Rejected' },
      inactive: { color: '#9E9E9E', bg: '#F5F5F5', icon: 'minus-circle', label: 'Inactive' },
      under_review: { color: '#03A9F4', bg: '#E1F5FE', icon: 'eye', label: 'Under Review' },
    };
    return configs[status?.toLowerCase()] || { color: '#9E9E9E', bg: '#F5F5F5', icon: 'help-circle', label: status || 'Unknown' };
  };

  const config = getStatusConfig();
  const isSmall = size === 'small';
  const fontSize = isSmall ? 10 : 12;

  return (
    <View style={[styles.badge, { backgroundColor: config.bg }]}>
      {showIcon && <Icon name={config.icon} size={isSmall ? 12 : 14} color={config.color} style={styles.icon} />}
      <Text style={[styles.text, { color: config.color, fontSize }]}>{config.label}</Text>
    </View>
  );
};

export default StatusBadge;