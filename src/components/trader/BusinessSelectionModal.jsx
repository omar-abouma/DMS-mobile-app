// src/components/trader/BusinessSelectionModal.jsx - COMPLETE WITH SWAHILI

import React from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { styles } from './BusinessSelectionModal.style';
import { colors, CATEGORY_COLORS } from '../../config/colors';

const BusinessSelectionModal = ({
  visible,
  businesses = [],
  selectedIds = [],
  onToggle,
  onSelectAll,
  onClear,
  onConfirm,
  onClose,
  totalAmount = 0,
  partialMessage = '',  // ✅ NEW
  isPartial = false,    // ✅ NEW
}) => {
  const renderBusinessItem = ({ item }) => {
    if (!item) return null;
    
    const isSelected = selectedIds?.includes(item.id) || false;
    const categoryColor = CATEGORY_COLORS?.[item?.category] || colors?.primary || '#1A5F7A';

    return (
      <TouchableOpacity
        style={[styles.businessItem, isSelected && styles.businessItemSelected]}
        onPress={() => onToggle?.(item.id)}
        activeOpacity={0.7}
      >
        <View style={styles.businessItemLeft}>
          <View style={[styles.categoryDot, { backgroundColor: categoryColor }]} />
          <View>
            <Text style={styles.businessItemName}>{item?.business_name || item?.name || 'Business'}</Text>
            <Text style={styles.businessItemCategory}>
              {item?.business_type_display || 'Business'} • Cat {item?.category || 'A'} • 
              {item?.fixed_daily_levy?.toLocaleString() || item?.daily_levy?.toLocaleString() || 0} TZS/day
            </Text>
          </View>
        </View>
        <View style={[styles.checkbox, isSelected && styles.checkboxSelected]}>
          {isSelected && <Icon name="check" size={14} color="#fff" />}
        </View>
      </TouchableOpacity>
    );
  };

  const hasBusinesses = businesses && Array.isArray(businesses) && businesses.length > 0;
  const allSelected = hasBusinesses && selectedIds?.length === businesses.length;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContainer}>
          {/* Header */}
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>
              {isPartial ? 'Chagua Biashara Zilizobakia' : 'Chagua Biashara'}
            </Text>
            <TouchableOpacity onPress={onClose}>
              <Icon name="close" size={24} color="#6B7280" />
            </TouchableOpacity>
          </View>

          {/* ✅ Partial message */}
          {isPartial && partialMessage && (
            <View style={styles.partialMessageContainer}>
              <Icon name="info" size={16} color="#F59E0B" />
              <Text style={styles.partialMessageText}>{partialMessage}</Text>
            </View>
          )}

          {/* Actions */}
          <View style={styles.modalActions}>
            <TouchableOpacity style={styles.actionButton} onPress={onSelectAll}>
              <Text style={styles.actionButtonText}>
                {allSelected ? 'Ondoa Zote' : 'Chagua Zote'}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton} onPress={onClear}>
              <Text style={styles.actionButtonText}>Ondoa Chaguo</Text>
            </TouchableOpacity>
          </View>

          {/* Business List */}
          {hasBusinesses ? (
            <FlatList
              data={businesses}
              keyExtractor={(item) => item?.id?.toString() || Math.random().toString()}
              renderItem={renderBusinessItem}
              contentContainerStyle={styles.businessList}
              showsVerticalScrollIndicator={false}
            />
          ) : (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>Hakuna biashara</Text>
            </View>
          )}

          {/* Footer */}
          <View style={styles.modalFooter}>
            <View style={styles.footerInfo}>
              <Text style={styles.footerSelected}>
                {selectedIds?.length || 0} kati ya {businesses?.length || 0} zimechaguliwa
              </Text>
              <Text style={styles.footerTotal}>
                Jumla: {totalAmount?.toLocaleString() || 0} TZS
              </Text>
            </View>
            <TouchableOpacity
              style={[
                styles.confirmButton, 
                (!selectedIds || selectedIds.length === 0) && styles.confirmButtonDisabled
              ]}
              onPress={onConfirm}
              disabled={!selectedIds || selectedIds.length === 0}
            >
              <Text style={styles.confirmButtonText}>Thibitisha</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default BusinessSelectionModal;