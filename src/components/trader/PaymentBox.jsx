import React, { useRef, useEffect } from 'react';
import { View, Text, TouchableOpacity, Animated } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useLanguage } from '../../hooks/useLanguage';
import { styles } from './PaymentBox.style';

const PaymentBox = ({ amount, onPress, isLoading, isPaid = false }) => {
  const { t } = useLanguage();
  const arrowTranslateY = useRef(new Animated.Value(0)).current;
  const arrowOpacity = useRef(new Animated.Value(1)).current;
  const scale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // Only animate if not paid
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
    if (isPaid) return;
    Animated.spring(scale, { 
      toValue: 1.02, 
      friction: 3, 
      useNativeDriver: true 
    }).start();
  };

  const handlePressOut = () => {
    if (isPaid) return;
    Animated.spring(scale, { 
      toValue: 1, 
      friction: 3, 
      useNativeDriver: true 
    }).start();
  };

  // If paid, show paid state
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
          <Text style={styles.buttonText}>{t('tap_to_pay') || 'Bonyeza Kulipa'}</Text>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
};

export default PaymentBox;