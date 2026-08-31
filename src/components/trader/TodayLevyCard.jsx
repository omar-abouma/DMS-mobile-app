// src/components/trader/TodayLevyCard.jsx - WITH TODAY LEVY LABEL

import React, { useMemo } from 'react';
import { View, Text } from 'react-native';
import { styles } from './TodayLevyCard.style';
import { colors } from '../../config/colors';

// ============================================
// CATEGORY COLORS
// ============================================
const CATEGORY_COLORS = {
  'A': '#10B981', // Green
  'B': '#F59E0B', // Amber
  'C': '#EF4444', // Red
};

// ============================================
// MAIN COMPONENT
// ============================================
const TodayLevyCard = ({ 
  category, 
  todayLevy,
  businessCount = 1,
  hasMultipleBusinesses = false,
  businesses = [],
}) => {

  // ============================================
  // GET CATEGORY COLOR
  // ============================================
  const getCategoryColor = (cat) => {
    return CATEGORY_COLORS[cat] || colors.primary || '#1A5F7A';
  };

  // ============================================
  // GET UNIQUE CATEGORIES WITH INTERMIXING COLORS
  // ============================================
  const uniqueCategories = useMemo(() => {
    if (!businesses || businesses.length === 0) return [];
    
    const catMap = {};
    businesses.forEach(b => {
      if (!catMap[b.category]) {
        catMap[b.category] = {
          category: b.category,
          color: CATEGORY_COLORS[b.category] || colors.primary,
        };
      }
    });
    
    // Sort: A, B, C order
    const order = ['A', 'B', 'C'];
    return Object.values(catMap).sort((a, b) => {
      return order.indexOf(a.category) - order.indexOf(b.category);
    });
  }, [businesses]);

  // ============================================
  // GET CATEGORY LABELS (A, B, C)
  // ============================================
  const getCategoryLabels = () => {
    if (!uniqueCategories || uniqueCategories.length === 0) {
      return `Category ${category || 'A'}`;
    }
    
    const labels = uniqueCategories.map(cat => cat.category).join(', ');
    return `Categories ${labels}`;
  };

  // ============================================
  // RENDER
  // ============================================
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        {/* ========================================== */}
        {/* CATEGORY COLOR INDICATORS - PROFILE STYLE */}
        {/* ========================================== */}
        <View style={styles.indicatorRow}>
          {(() => {
            if (!hasMultipleBusinesses || uniqueCategories.length <= 1) {
              // Single color - full circle
              return (
                <View style={[styles.profileCircle, { backgroundColor: getCategoryColor(category) }]} />
              );
            }

            if (uniqueCategories.length === 2) {
              // Two colors - split horizontally
              const [cat1, cat2] = uniqueCategories;
              return (
                <View style={styles.profileCircle}>
                  <View style={[styles.halfCircleLeft, { backgroundColor: cat1.color }]} />
                  <View style={[styles.halfCircleRight, { backgroundColor: cat2.color }]} />
                </View>
              );
            }

            if (uniqueCategories.length >= 3) {
              // Three colors - split into thirds
              const [cat1, cat2, cat3] = uniqueCategories.slice(0, 3);
              return (
                <View style={styles.profileCircle}>
                  <View style={[styles.thirdCircleTop, { backgroundColor: cat1.color }]} />
                  <View style={[styles.thirdCircleBottomLeft, { backgroundColor: cat2.color }]} />
                  <View style={[styles.thirdCircleBottomRight, { backgroundColor: cat3.color }]} />
                </View>
              );
            }

            return (
              <View style={[styles.profileCircle, { backgroundColor: colors.primary }]} />
            );
          })()}
          
          {/* Category & Amount */}
          <View style={styles.contentWrapper}>
            <View style={styles.contentRow}>
              <Text style={styles.categoryText}>
                {getCategoryLabels()}
              </Text>
              <View style={styles.amountWrapper}>
                <Text style={styles.amountText}>
                  {todayLevy?.toLocaleString() || 0} TZS
                </Text>
                <Text style={styles.amountLabel}>Today Levy</Text>
              </View>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};

export default TodayLevyCard;