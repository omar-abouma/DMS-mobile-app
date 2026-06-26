import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
  Animated,
  ActivityIndicator,
  Platform,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Share from 'react-native-share';
import RNFS from 'react-native-fs';
import ViewShot from 'react-native-view-shot';
import { useTrader } from '../../hooks/useTrader';
import { useLanguage } from '../../hooks/useLanguage';
import { colors } from '../../config/colors';
import { API_BASE_URL } from '../../config/constants';
import Header from '../../components/common/Header';  // ✅ Header iko hapa
import { styles } from './IDCardScreen.style';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const IDCardScreen = ({ navigation }) => {
  const { getIDCard } = useTrader();
  const { t } = useLanguage();
  
  const [cardData, setCardData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isCapturing, setIsCapturing] = useState(false);
  const [frontImageError, setFrontImageError] = useState(false);
  const [backImageError, setBackImageError] = useState(false);
  const flipAnim = useRef(new Animated.Value(0)).current;
  const viewShotRef = useRef(null);

  // Calculate card size - Large size that fits center
  const cardWidth = SCREEN_WIDTH - 48;
  const cardHeight = cardWidth * (680 / 1080);

  const getFullImageUrl = useCallback((url) => {
    if (!url) return null;
    if (url.startsWith('http://') || url.startsWith('https://')) {
      return url;
    }
    const baseUrl = API_BASE_URL.replace('/api/v1', '');
    const cleanUrl = url.startsWith('/') ? url : '/' + url;
    const fullUrl = `${baseUrl}${cleanUrl}`;
    return fullUrl;
  }, []);

  const fetchIDCard = useCallback(async () => {
    setIsLoading(true);
    setFrontImageError(false);
    setBackImageError(false);
    try {
      const response = await getIDCard();
      let cardDataValue = null;
      
      if (response && response.success && response.data) {
        cardDataValue = response.data;
      } else if (response && response.front_image_url) {
        cardDataValue = response;
      } else if (response && response.data && response.data.front_image_url) {
        cardDataValue = response.data;
      } else if (response && response.card_number) {
        cardDataValue = response;
      }
      
      if (cardDataValue) {
        setCardData(cardDataValue);
      } else {
        Alert.alert(t('error') || 'Error', t('failed_to_load_id_card') || 'Failed to load ID card');
      }
    } catch (error) {
      console.error('Fetch ID card error:', error);
      Alert.alert(t('error') || 'Error', error.message || t('failed_to_load_id_card') || 'Failed to load ID card');
    } finally {
      setIsLoading(false);
    }
  }, [getIDCard, t]);

  useEffect(() => {
    fetchIDCard();
  }, [fetchIDCard]);

  const flipCard = useCallback(() => {
    setIsFlipped(!isFlipped);
    Animated.spring(flipAnim, {
      toValue: isFlipped ? 0 : 1,
      friction: 8,
      tension: 10,
      useNativeDriver: true,
    }).start();
  }, [isFlipped, flipAnim]);

  const frontInterpolate = flipAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg'],
  });

  const backInterpolate = flipAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['180deg', '360deg'],
  });

  const frontAnimatedStyle = { transform: [{ rotateY: frontInterpolate }] };
  const backAnimatedStyle = { transform: [{ rotateY: backInterpolate }] };

  const requestStoragePermission = useCallback(async () => {
    if (Platform.OS === 'android') {
      try {
        const { PermissionsAndroid } = await import('react-native');
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
          {
            title: t('storage_permission_title') || 'Storage Permission',
            message: t('storage_permission_message') || 'App needs access to storage to save ID card',
            buttonNeutral: t('ask_later') || 'Ask Me Later',
            buttonNegative: t('cancel') || 'Cancel',
            buttonPositive: t('ok') || 'OK',
          }
        );
        return granted === PermissionsAndroid.RESULTS.GRANTED;
      } catch (err) {
        console.warn(err);
        return false;
      }
    }
    return true;
  }, [t]);

  const handleDownload = useCallback(async () => {
    if (!viewShotRef.current) {
      Alert.alert(t('error') || 'Error', t('cannot_capture') || 'Cannot capture card');
      return;
    }

    const hasPermission = await requestStoragePermission();
    if (!hasPermission) {
      Alert.alert(t('error') || 'Error', t('storage_permission_required') || 'Storage permission required');
      return;
    }

    setIsCapturing(true);
    try {
      const uri = await viewShotRef.current.capture();
      const fileName = `DMS_ID_Card_${cardData?.trader?.trader_id_code || 'trader'}.png`;
      const downloadPath = Platform.OS === 'android'
        ? `${RNFS.DownloadDirectoryPath}/${fileName}`
        : `${RNFS.DocumentDirectoryPath}/${fileName}`;
      
      await RNFS.copyFile(uri, downloadPath);
      Alert.alert(t('success') || 'Success', t('card_saved') || 'ID Card saved successfully!');
    } catch (error) {
      console.error('Download error:', error);
      Alert.alert(t('error') || 'Error', t('download_failed') || 'Failed to download ID card');
    } finally {
      setIsCapturing(false);
    }
  }, [t, requestStoragePermission, cardData]);

  const handleShare = useCallback(async () => {
    if (!viewShotRef.current) {
      Alert.alert(t('error') || 'Error', t('cannot_capture') || 'Cannot capture card');
      return;
    }

    setIsCapturing(true);
    try {
      const uri = await viewShotRef.current.capture();
      await Share.open({
        title: t('share_title') || 'DMS ID Card',
        message: `${t('share_message') || 'DMS Trader ID Card'}\n${t('trader_id') || 'Trader ID'}: ${cardData?.trader?.trader_id_code}\n${t('name') || 'Name'}: ${cardData?.trader?.full_name}`,
        url: Platform.OS === 'android' ? `file://${uri}` : uri,
        type: 'image/png',
        failOnCancel: false,
      });
    } catch (error) {
      if (error !== 'User did not share') {
        Alert.alert(t('error') || 'Error', t('share_failed') || 'Failed to share ID card');
      }
    } finally {
      setIsCapturing(false);
    }
  }, [t, cardData]);

  const handleFrontImageError = useCallback(() => setFrontImageError(true), []);
  const handleBackImageError = useCallback(() => setBackImageError(true), []);
  const handleImageLoad = useCallback((side) => console.log(`${side} image loaded successfully`), []);

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={styles.loadingText}>{t('loading_id_card') || 'Loading ID Card...'}</Text>
      </View>
    );
  }

  if (!cardData) {
    return (
      <View style={styles.loadingContainer}>
        <Icon name="card-account-details" size={60} color={colors.gray400} />
        <Text style={styles.loadingText}>{t('no_id_card') || 'No ID card found'}</Text>
        <TouchableOpacity style={styles.retryButton} onPress={fetchIDCard}>
          <Text style={styles.retryButtonText}>{t('retry') || 'Retry'}</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const frontImageUrl = getFullImageUrl(cardData.front_image_url);
  const backImageUrl = getFullImageUrl(cardData.back_image_url);

  return (
    <View style={styles.container}>
      {/* ✅ Header IKO - Kama ya payment screen */}
      <Header title={t('my_id_card') || 'My ID Card'} showBack={true} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Banner Section - EXACTLY like Payment Screen */}
        <View style={styles.bannerContainer}>
          <View style={styles.bannerIcon}>
            <Icon name="card-account-details" size={24} color={colors.primary} />
          </View>
          <View style={styles.bannerContent}>
            <Text style={styles.bannerTitle}>{t('my_id_card') || 'My ID Card'}</Text>
            <Text style={styles.bannerSubtitle}>
              {t('id_card_message') || 'Your official digital identification card'}
            </Text>
          </View>
        </View>

        {/* Card Container - CENTERED */}
        <View style={styles.cardWrapper}>
          <ViewShot ref={viewShotRef} style={[styles.cardShotContainer, { width: cardWidth, height: cardHeight }]}>
            <View style={[styles.cardContainer, { width: cardWidth, height: cardHeight }]}>
              
              {/* FRONT SIDE */}
              <Animated.View style={[styles.card, frontAnimatedStyle, { width: cardWidth, height: cardHeight }]}>
                {frontImageUrl && !frontImageError ? (
                  <Image 
                    source={{ uri: frontImageUrl }} 
                    style={[styles.cardImage, { width: cardWidth, height: cardHeight }]} 
                    resizeMode="contain"
                    onError={handleFrontImageError}
                    onLoad={() => handleImageLoad('Front')}
                  />
                ) : (
                  <View style={[styles.placeholderCard, { width: cardWidth, height: cardHeight }]}>
                    <Icon name="card-account-details" size={50} color={colors.gray400} />
                    <Text style={styles.placeholderText}>
                      {t('front_image_not_available') || 'Front image not available'}
                    </Text>
                  </View>
                )}
              </Animated.View>

              {/* BACK SIDE */}
              <Animated.View style={[styles.card, styles.cardBack, backAnimatedStyle, { width: cardWidth, height: cardHeight }]}>
                {backImageUrl && !backImageError ? (
                  <Image 
                    source={{ uri: backImageUrl }} 
                    style={[styles.cardImage, { width: cardWidth, height: cardHeight }]} 
                    resizeMode="contain"
                    onError={handleBackImageError}
                    onLoad={() => handleImageLoad('Back')}
                  />
                ) : (
                  <View style={[styles.placeholderCard, { width: cardWidth, height: cardHeight }]}>
                    <Icon name="card-account-details" size={50} color={colors.gray400} />
                    <Text style={styles.placeholderText}>
                      {t('back_image_not_available') || 'Back image not available'}
                    </Text>
                  </View>
                )}
              </Animated.View>
              
            </View>
          </ViewShot>
        </View>

        {/* Flip Button */}
        <TouchableOpacity style={styles.flipButton} onPress={flipCard}>
          <Icon name="swap-horizontal" size={20} color={colors.white} />
          <Text style={styles.flipButtonText}>
            {isFlipped ? (t('flip_back') || 'Flip Back') : (t('flip') || 'Flip')}
          </Text>
        </TouchableOpacity>

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <TouchableOpacity 
            style={[styles.actionButton, isCapturing && styles.actionButtonDisabled]} 
            onPress={handleDownload}
            disabled={isCapturing}
          >
            <Icon name="download" size={22} color={colors.primary} />
            <Text style={styles.actionButtonText}>{t('download') || 'Download'}</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.actionButton, isCapturing && styles.actionButtonDisabled]} 
            onPress={handleShare}
            disabled={isCapturing}
          >
            <Icon name="share-variant" size={22} color={colors.primary} />
            <Text style={styles.actionButtonText}>{t('share') || 'Share'}</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </View>
  );
};

export default IDCardScreen;