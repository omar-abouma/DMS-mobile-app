// src/components/trader/PaymentBox.jsx - COMPLETE WITH PARTIAL PAYMENT SUPPORT

import React, { useRef, useEffect } from 'react';
import { View, Text, TouchableOpacity, Animated } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useLanguage } from '../../hooks/useLanguage';
import { styles } from './PaymentBox.style';

const PaymentBox = ({ 
  amount, 
  onPress, 
  isLoading, 
  isPaid = false,
  isPartial = false,      // ✅ NEW
  partialMessage = '',    // ✅ NEW
  showBusinessBadge = false,
}) => {
  const { t } = useLanguage();
  const arrowTranslateY = useRef(new Animated.Value(0)).current;
  const arrowOpacity = useRef(new Animated.Value(1)).current;
  const scale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (isPaid) return;
    
    const bounceAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(arrowTranslateY, { 
          toValue: -8, 
          duration: 800, 
          useNativeDriver: true 
        }),
        Animated.timing(arrowTranslateY, { 
          toValue: 0, 
          duration: 800, 
          useNativeDriver: true 
        }),
      ])
    );

    const pulseAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(arrowOpacity, { 
          toValue: 0.5, 
          duration: 1000, 
          useNativeDriver: true 
        }),
        Animated.timing(arrowOpacity, { 
          toValue: 1, 
          duration: 1000, 
          useNativeDriver: true 
        }),
      ])
    );

    bounceAnimation.start();
    pulseAnimation.start();

    return () => {
      bounceAnimation.stop();
      pulseAnimation.stop();
    };
  }, [isPaid, arrowTranslateY, arrowOpacity]);

  const handlePressIn = () => {
    if (isPaid || isPartial) return;
    Animated.spring(scale, { 
      toValue: 1.02, 
      friction: 3, 
      useNativeDriver: true 
    }).start();
  };

  const handlePressOut = () => {
    if (isPaid || isPartial) return;
    Animated.spring(scale, { 
      toValue: 1, 
      friction: 3, 
      useNativeDriver: true 
    }).start();
  };

  // ============================================
  // ✅ STATE 1: FULLY PAID
  // ============================================
  if (isPaid) {
    return (
      <View style={[styles.container, styles.paidContainer]}>
        <View style={styles.paidContent}>
          <Icon name="check-circle" size={48} color="#4CAF50" />
          <Text style={styles.paidTitle}>✓ Imelipwa</Text>
          <Text style={styles.paidSubtitle}>Tozo ya leo imekamilika</Text>
          <Text style={styles.paidAmount}>{amount?.toLocaleString()} TZS</Text>
        </View>
      </View>
    );
  }

  // ============================================
  // ✅ STATE 2: PARTIALLY PAID (NEW)
  // ============================================
  if (isPartial) {
    return (
      <View style={[styles.container, styles.partialContainer]}>
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={onPress}
          disabled={isLoading}
          style={styles.touchable}
        >
          <View style={styles.partialBadge}>
            <Icon name="clock" size={16} color="#1A5F7A" />
            <Text style={styles.partialBadgeText}>LIPA TOZO SASA</Text>
          </View>
          
          <Text style={styles.partialTitle}>KIASI KILICHOBAKIA</Text>
          
          <Text style={styles.amount}>{amount?.toLocaleString()} TZS</Text>
          
          <Text style={styles.partialMessage}>{partialMessage}</Text>
          
          <View style={[styles.button, styles.partialButton]}>
            <Text style={styles.partialButtonText}>
              {isLoading ? (t('processing') || 'Inasindikiza...') : 'Bonyeza Kulipa'}
            </Text>
          </View>
        </TouchableOpacity>
      </View>
    );
  }

  // ============================================
  // ✅ STATE 3: NOT PAID (Default)
  // ============================================
  return (
    <Animated.View style={[styles.container, { transform: [{ scale }] }]}>
      <TouchableOpacity
        activeOpacity={0.9}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onPress={onPress}
        disabled={isLoading || isPaid}
        style={styles.touchable}
      >
        <Animated.View style={[
          styles.arrowContainer, 
          { 
            transform: [{ translateY: arrowTranslateY }], 
            opacity: arrowOpacity 
          }
        ]}>
          <Icon name="arrow-down" size={24} color="#E8B30F" />
        </Animated.View>
        
        <Text style={styles.title}>{t('pay_levy_now') || 'LIPA TOZO SASA'}</Text>
        
        <Text style={styles.amount}>{amount?.toLocaleString()} TZS</Text>
        
        <View style={styles.button}>
          <Text style={styles.buttonText}>
            {isLoading ? (t('processing') || 'Inasindikiza...') : (t('tap_to_pay') || 'Bonyeza Kulipa')}
          </Text>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
};

export default PaymentBox;