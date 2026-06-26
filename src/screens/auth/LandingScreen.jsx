import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  StatusBar,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import { storage } from '../../services/storage';
import { STORAGE_KEYS } from '../../config/constants';
import { useLanguage } from '../../hooks/useLanguage';
import { styles } from './LandingScreen.style';

const LandingScreen = () => {
  const navigation = useNavigation();
  const { t, language } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef(null);

  // Onboarding Data with language support
  const getOnboardingData = () => {
    if (language === 'sw') {
      return [
        {
          id: '1',
          title: 'Karibu DMS',
          description: 'Mfumo wa Kukusanya Tozo Ndogo kwa Mfanyabiashara Wadogo',
          image: require('../../assets/images/onboarding1.png'),
          backgroundColor: '#0ba08c',
        },
        {
          id: '2',
          title: 'Jisajili Kwa Urahisi',
          description: 'Jisajili kwa kutumia namba yako ya simu na uanze biashara yako',
          image: require('../../assets/images/onboarding2.png'),
          backgroundColor: '#e9cc11',
        },
        {
          id: '3',
          title: 'Lipa Tozo Kwa Urahisi',
          description: 'Lipa tozo yako kwa kutumia Levypesa, Airtel, au M-Pesa',
          image: require('../../assets/images/onboarding3.png'),
          backgroundColor: '#4caf6bf3',
        },
        {
          id: '4',
          title: 'Pata Kitambulisho Chako',
          description: 'Pata kitambulisho chako cha kidijitali baada ya kujisajili',
          image: require('../../assets/images/onboarding4.png'),
          backgroundColor: '#ce7c08f3',
        },
      ];
    }
    
    // English content
    return [
      {
        id: '1',
        title: t('onboarding_title_1') || 'Welcome to DMS',
        description: t('onboarding_desc_1') || 'Digital Micro-Levy System for Small Traders',
        image: require('../../assets/images/onboarding1.png'),
        backgroundColor: '#0ba08c',
      },
      {
        id: '2',
        title: t('onboarding_title_2') || 'Easy Registration',
        description: t('onboarding_desc_2') || 'Register using your phone number and start your business',
        image: require('../../assets/images/onboarding2.png'),
        backgroundColor: '#e9cc11',
      },
      {
        id: '3',
        title: t('onboarding_title_3') || 'Pay Levy Easily',
        description: t('onboarding_desc_3') || 'Pay your levy using Levypesa, Airtel, or M-Pesa',
        image: require('../../assets/images/onboarding3.png'),
        backgroundColor: '#4caf6bf3',
      },
      {
        id: '4',
        title: t('onboarding_title_4') || 'Get Your ID Card',
        description: t('onboarding_desc_4') || 'Get your digital ID card after registration',
        image: require('../../assets/images/onboarding4.png'),
        backgroundColor: '#ce7c08f3',
      },
    ];
  };

  const onboardingData = getOnboardingData();

  const handleNext = () => {
    if (currentIndex < onboardingData.length - 1) {
      flatListRef.current.scrollToIndex({
        index: currentIndex + 1,
        animated: true,
      });
      setCurrentIndex(currentIndex + 1);
    } else {
      handleGetStarted();
    }
  };

  const handleSkip = () => {
    handleGetStarted();
  };

  const handleGetStarted = async () => {
    await storage.set(STORAGE_KEYS.HAS_SEEN_ONBOARDING, true);
    navigation.replace('Login');
  };

  // Slide with soft edge blending
  const renderItem = ({ item }) => (
    <View style={[styles.slide, { backgroundColor: item.backgroundColor }]}>
      <View style={styles.imageContainer}>
        <Image
          source={item.image}
          style={styles.image}
          resizeMode="contain"
        />

        {/* Soft Edge Overlay (ALL SIDES) */}
        <LinearGradient
          colors={[
            item.backgroundColor,
            'transparent',
            'transparent',
            'transparent',
            item.backgroundColor,
          ]}
          locations={[0, 0.15, 0.5, 0.85, 1]}
          style={styles.imageOverlay}
        />
      </View>

      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.description}>{item.description}</Text>
    </View>
  );

  const renderPagination = () => (
    <View style={styles.paginationContainer}>
      {onboardingData.map((_, index) => (
        <View
          key={index}
          style={[
            styles.paginationDot,
            currentIndex === index && styles.paginationDotActive,
          ]}
        />
      ))}
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

      {/* Skip Button */}
      <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
        <Text style={styles.skipText}>{t('skip') || 'Ruka'}</Text>
      </TouchableOpacity>

      {/* Slides */}
      <FlatList
        ref={flatListRef}
        data={onboardingData}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={(event) => {
          const index = Math.round(
            event.nativeEvent.contentOffset.x /
              event.nativeEvent.layoutMeasurement.width
          );
          setCurrentIndex(index);
        }}
      />

      {/* Pagination */}
      {renderPagination()}

      {/* Next/Get Started Button */}
      <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
        <Text style={styles.nextButtonText}>
          {currentIndex === onboardingData.length - 1 
            ? (t('get_started') || 'Anza') 
            : (t('next') || 'Ifuatayo')}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default LandingScreen;