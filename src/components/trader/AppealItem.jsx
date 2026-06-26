// src/components/trader/AppealItem.jsx

import React from 'react';
import { TouchableOpacity, Text, View } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import StatusBadge from '../common/StatusBadge';
import { styles } from './AppealItem.style';

const AppealItem = ({ appeal, onPress }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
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
      wrong_levy: 'Wrong Levy',
      wrong_penalty: 'Wrong Penalty',
      payment_not_recorded: 'Payment Not Recorded',
      duplicate_payment: 'Duplicate Payment',
      wrong_category: 'Wrong Category',
      harassment: 'Harassment',
      other: 'Other',
    };
    return labels[type] || type;
  };

  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.iconContainer}>
        <Icon name={getAppealTypeIcon(appeal.appeal_type)} size={24} color="#1A5F7A" />
      </View>
      
      <View style={styles.detailsContainer}>
        <View style={styles.headerRow}>
          <Text style={styles.type}>{getAppealTypeLabel(appeal.appeal_type)}</Text>
          <StatusBadge status={appeal.status} size="small" />
        </View>
        
        <Text style={styles.reason} numberOfLines={2}>
          {appeal.written_reason}
        </Text>
        
        <Text style={styles.date}>Submitted: {formatDate(appeal.submitted_date)}</Text>
      </View>
      
      <Icon name="chevron-right" size={20} color="#BDBDBD" />
    </TouchableOpacity>
  );
};

export default AppealItem;