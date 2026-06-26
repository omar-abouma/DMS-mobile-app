import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  Image,
  Animated,
  StatusBar,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { storage } from '../../services/storage';
import { STORAGE_KEYS } from '../../config/constants';
import { useLanguage } from '../../hooks/useLanguage';
import { styles } from './SplashScreen.style';
import { colors } from '../../config/colors';

const SplashScreen = () => {
  const navigation = useNavigation();
  const { t } = useLanguage();
  
  const logoScale = useRef(new Animated.Value(0.3)).current;
  const logoOpacity = useRef(new Animated.Value(0)).current;
  const titleOpacity = useRef(new Animated.Value(0)).current;
  const progressWidth = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animations = Animated.sequence([
      Animated.parallel([
        Animated.timing(logoScale, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(logoOpacity, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
      ]),
      Animated.timing(titleOpacity, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
      Animated.timing(progressWidth, {
        toValue: 280,
        duration: 1500,
        useNativeDriver: false,
      }),
    ]);

    animations.start(async () => {
      setTimeout(async () => {
        try {
          const hasSeenOnboarding = await storage.get(STORAGE_KEYS.HAS_SEEN_ONBOARDING);
          const isLoggedIn = await storage.isLoggedIn();

          if (isLoggedIn) {
            navigation.replace('TraderHome');
          } else if (hasSeenOnboarding) {
            navigation.replace('Login');
          } else {
            navigation.replace('Landing');
          }
        } catch (error) {
          console.error('Splash screen navigation error:', error);
          navigation.replace('Landing');
        }
      }, 500);
    });

    return () => {
      // Stop all animations on cleanup
      animations.stop();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Empty dependency array is intentional - animations should only run once

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.primary} />
      
      <Animated.View
        style={[
          styles.logoContainer,
          {
            transform: [{ scale: logoScale }],
            opacity: logoOpacity,
          },
        ]}
      >
        <Image
          source={require('../../assets/images/dms_logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />
      </Animated.View>
      
      <Animated.View style={[styles.titleContainer, { opacity: titleOpacity }]}>
        <Text style={styles.title}>Digital Micro-Levy</Text>
        <Text style={styles.titleHighlight}>System</Text>
      </Animated.View>
      
      <Text style={styles.subtitle}>{t('formalize_pay_grow') || 'Formalize. Pay. Grow.'}</Text>
      
      <View style={styles.progressContainer}>
        <Animated.View
          style={[
            styles.progressBar,
            { width: progressWidth },
          ]}
        />
      </View>
      
      <Text style={styles.versionText}>Version 1.0.0</Text>
    </View>
  );
};

export default SplashScreen;