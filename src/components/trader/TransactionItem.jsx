// src/components/trader/TransactionItem.jsx

import React from 'react';
import { TouchableOpacity, Text, View } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import StatusBadge from '../common/StatusBadge';
import { styles } from './TransactionItem.style';

const TransactionItem = ({ transaction, onPress }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const formatCurrency = (amount) => {
    return `${amount.toLocaleString()} TZS`;
  };

  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.iconContainer}>
        <Icon name="cash" size={24} color="#1A5F7A" />
      </View>
      
      <View style={styles.detailsContainer}>
        <Text style={styles.amount}>{formatCurrency(transaction.amount)}</Text>
        <Text style={styles.date}>{formatDate(transaction.payment_date)}</Text>
        <Text style={styles.reference}>{transaction.reference}</Text>
      </View>
      
      <View style={styles.statusContainer}>
        <StatusBadge status={transaction.status} size="small" />
      </View>
      
      <Icon name="chevron-right" size={20} color="#BDBDBD" />
    </TouchableOpacity>
  );
};

export default TransactionItem;