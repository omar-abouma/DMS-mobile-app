// src/screens/trader/ReceiptScreen.jsx - Complete with auto download

import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
  Share,
  ActivityIndicator,
  Platform,
  PermissionsAndroid,
} from 'react-native';
import { WebView } from 'react-native-webview';
import RNFS from 'react-native-fs';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { styles } from './ReceiptScreen.style';
import Header from '../../components/common/Header';
import Button from '../../components/common/Button';
import { useLanguage } from '../../hooks/useLanguage';
import { colors } from '../../config/colors';
import { paymentService } from '../../services/payment';

const ReceiptScreen = ({ navigation, route }) => {
  const { t } = useLanguage();
  const { receiptNumber } = route.params || {};
  
  const [receipt, setReceipt] = useState(null);
  const [receiptHtml, setReceiptHtml] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isDownloading, setIsDownloading] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);
  const [useWebView, setUseWebView] = useState(false);
  
  const webviewRef = useRef(null);

  // Request storage permission for Android
  const requestStoragePermission = async () => {
    if (Platform.OS === 'android') {
      try {
        if (Platform.Version >= 33) {
          const granted = await PermissionsAndroid.requestMultiple([
            PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES,
            PermissionsAndroid.PERMISSIONS.READ_MEDIA_VIDEO,
          ]);
          return granted[PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES] === PermissionsAndroid.RESULTS.GRANTED;
        } else {
          const granted = await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
            {
              title: 'Storage Permission Required',
              message: 'DMS needs access to save PDF receipts',
              buttonPositive: 'OK',
            }
          );
          return granted === PermissionsAndroid.RESULTS.GRANTED;
        }
      } catch (err) {
        console.warn('Permission error:', err);
        return false;
      }
    }
    return true;
  };

  const fetchReceipt = useCallback(async () => {
    setIsLoading(true);
    setErrorMsg(null);
    
    try {
      const response = await paymentService.getReceipt(receiptNumber);
      
      if (response && response.success) {
        setReceipt(response.receipt?.data || response.receipt);
        setReceiptHtml(response.receipt?.html || null);
        if (response.receipt?.html) {
          setUseWebView(true);
        }
      } else {
        setErrorMsg(response?.error || t('failed_to_load_receipt'));
      }
    } catch (err) {
      console.error('Fetch receipt error:', err);
      setErrorMsg(err.message || t('network_error'));
    } finally {
      setIsLoading(false);
    }
  }, [receiptNumber, t]);

  useEffect(() => {
    if (receiptNumber) {
      fetchReceipt();
    } else {
      setErrorMsg(t('no_receipt_number'));
      setIsLoading(false);
    }
  }, [fetchReceipt, receiptNumber, t]);

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    const lang = t('language_code') === 'sw' ? 'sw' : 'en';
    return date.toLocaleDateString(lang === 'sw' ? 'sw-TZ' : 'en-US', { 
      day: 'numeric', 
      month: 'long', 
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getPaymentMethodName = (methodId) => {
    const methods = {
      levypesa: t('levypesa'),
      airtel: t('airtel_money'),
      mpesa: t('mpesa'),
      cash: t('cash'),
    };
    return methods[methodId] || methodId || t('levypesa');
  };

  const handleShare = async () => {
    if (!receipt) return;
    
    try {
      const receiptText = `
DIGITAL MICRO-LEVY SYSTEM (DMS)
${t('payment_receipt').toUpperCase()}
─────────────────
${t('receipt_no')}: ${receipt.receipt_number}
${t('date')}: ${formatDate(receipt.created_at)}
${t('trader_id_label')}: ${receipt.trader_id_code}
${t('trader_name')}: ${receipt.trader_name}
${t('amount')}: ${receipt.amount?.toLocaleString()} TZS
${t('payment_method')}: ${getPaymentMethodName(receipt.payment_method)}
${t('transaction_id')}: ${receipt.transaction_id || 'N/A'}
─────────────────
${t('thank_you')}
${t('digital_receipt')}
      `;
      await Share.share({
        message: receiptText,
        title: t('payment_receipt'),
      });
    } catch (shareErr) {
      console.error('Share error:', shareErr);
    }
  };

  // Automatic download to phone storage
  const handleDownloadPDF = async () => {
    setIsDownloading(true);
    
    try {
      console.log('📄 Downloading receipt PDF:', receiptNumber);
      
      // Request storage permission for Android
      if (Platform.OS === 'android') {
        const hasPermission = await requestStoragePermission();
        if (!hasPermission) {
          Alert.alert('Permission Denied', 'Cannot save PDF without storage permission.');
          setIsDownloading(false);
          return;
        }
      }
      
      // Download PDF from backend
      const blob = await paymentService.downloadReceiptPDF(receiptNumber);
      
      // Convert blob to base64
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64Data = reader.result.split(',')[1];
        const fileName = `DMS_Receipt_${receiptNumber}.pdf`;
        
        if (Platform.OS === 'android') {
          // Automatic save to Downloads folder
          const downloadDir = `${RNFS.ExternalStorageDirectoryPath}/Download`;
          
          // Ensure Download directory exists
          const dirExists = await RNFS.exists(downloadDir);
          if (!dirExists) {
            await RNFS.mkdir(downloadDir);
          }
          
          const savedPath = `${downloadDir}/${fileName}`;
          
          // Write file directly to Downloads folder
          await RNFS.writeFile(savedPath, base64Data, 'base64');
          
          console.log('✅ PDF automatically saved to:', savedPath);
          
          // Trigger media scan to make file visible
          try {
            await RNFS.scanFile(savedPath);
          } catch (scanErr) {
            console.log('Media scan error:', scanErr);
          }
          
          // Show success message
          Alert.alert(
            'Download Complete',
            `Receipt PDF saved to Downloads folder`,
            [{ text: 'OK' }]
          );
        } else {
          // iOS
          const savedPath = `${RNFS.DocumentDirectoryPath}/${fileName}`;
          await RNFS.writeFile(savedPath, base64Data, 'base64');
          Alert.alert('Download Complete', 'Receipt PDF saved successfully', [{ text: 'OK' }]);
        }
      };
      
      reader.readAsDataURL(blob);
      
    } catch (downloadErr) {
      console.error('Download PDF error:', downloadErr);
      Alert.alert('Download Failed', downloadErr.message || 'Could not download PDF.');
    } finally {
      setIsDownloading(false);
    }
  };

  const handlePrint = () => {
    Alert.alert(t('coming_soon'), t('print_soon'));
  };

  const handleBackToDashboard = () => {
    navigation.replace('TraderHome');
  };

  const handleGoBack = () => {
    navigation.goBack();
  };

  const getStyledHtml = () => {
    if (!receiptHtml) return null;
    
    const isFullHtml = receiptHtml.includes('<!DOCTYPE html>') || 
                       receiptHtml.includes('<html') ||
                       receiptHtml.includes('</html>');
    
    if (isFullHtml) {
      if (!receiptHtml.includes('viewport')) {
        return receiptHtml.replace(
          '<head>',
          '<head><meta name="viewport" content="width=device-width, initial-scale=1.0, user-scalable=yes">'
        );
      }
      return receiptHtml;
    }
    
    return `<!DOCTYPE html>
<html>
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, user-scalable=yes">
    <style>
      body {
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
        padding: 20px;
        margin: 0;
        background-color: #F5F7FA;
      }
    </style>
  </head>
  <body>
    ${receiptHtml}
  </body>
</html>`;
  };

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={styles.loadingText}>{t('loading_receipt') || 'Loading receipt...'}</Text>
      </View>
    );
  }

  if (errorMsg) {
    return (
      <View style={styles.container}>
        <Header title={t('receipt') || 'Receipt'} showBack={true} />
        <View style={styles.errorContainer}>
          <Icon name="receipt-off" size={64} color={colors.gray400} />
          <Text style={styles.errorTitle}>{t('error') || 'Error'}</Text>
          <Text style={styles.errorMessage}>{errorMsg}</Text>
          <Button
            title={t('go_back') || 'Go Back'}
            onPress={handleGoBack}
            style={styles.errorButton}
          />
        </View>
      </View>
    );
  }

  if (useWebView && receiptHtml) {
    const styledHtml = getStyledHtml();
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={handleGoBack} style={styles.backButton}>
            <Icon name="arrow-left" size={24} color={colors.white} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>{t('receipt') || 'Receipt'}</Text>
          <View style={styles.headerActions}>
            <TouchableOpacity onPress={handleShare} style={styles.headerActionButton}>
              <Icon name="share-variant" size={22} color={colors.white} />
            </TouchableOpacity>
          </View>
        </View>
        
        <WebView
          ref={webviewRef}
          originWhitelist={['*']}
          source={{ html: styledHtml }}
          style={styles.webview}
          scalesPageToFit={true}
          javaScriptEnabled={true}
          domStorageEnabled={true}
          startInLoadingState={true}
          onError={(err) => console.log('WebView error:', err)}
          renderLoading={() => (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color={colors.primary} />
            </View>
          )}
        />
        
        <View style={styles.footer}>
          <Button
            title={t('download_pdf') || 'Download PDF'}
            onPress={handleDownloadPDF}
            loading={isDownloading}
            icon="download"
            variant="outline"
            style={styles.footerButton}
          />
          <Button
            title={t('back_to_dashboard') || 'Back to Dashboard'}
            onPress={handleBackToDashboard}
            variant="primary"
            style={styles.footerButton}
          />
        </View>
      </View>
    );
  }

  // Fallback view
  return (
    <View style={styles.container}>
      <Header title={t('receipt') || 'Receipt'} showBack={true} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.successHeader}>
          <View style={styles.successIconContainer}>
            <Icon name="check-circle" size={60} color={colors.success} />
          </View>
          <Text style={styles.successTitle}>{t('payment_successful') || 'Payment Successful!'}</Text>
        </View>

        <View style={styles.receiptCard}>
          <View style={styles.receiptHeader}>
            <Text style={styles.receiptTitle}>{t('digital_micro_levy_system') || 'DIGITAL MICRO-LEVY SYSTEM'}</Text>
            <View style={styles.divider} />
            <Text style={styles.receiptType}>{t('payment_receipt')?.toUpperCase() || 'PAYMENT RECEIPT'}</Text>
          </View>

          <View style={styles.receiptDetails}>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>{t('receipt_no') || 'Receipt No'}:</Text>
              <Text style={styles.detailValue}>{receipt?.receipt_number}</Text>
            </View>

            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>{t('date') || 'Date'}:</Text>
              <Text style={styles.detailValue}>{formatDate(receipt?.created_at)}</Text>
            </View>

            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>{t('trader_id_label') || 'Trader ID'}:</Text>
              <Text style={styles.detailValue}>{receipt?.trader_id_code}</Text>
            </View>

            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>{t('trader_name') || 'Trader Name'}:</Text>
              <Text style={styles.detailValue}>{receipt?.trader_name}</Text>
            </View>

            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>{t('amount') || 'Amount'}:</Text>
              <Text style={[styles.detailValue, styles.amountValue]}>
                {receipt?.amount?.toLocaleString()} TZS
              </Text>
            </View>

            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>{t('payment_method') || 'Payment Method'}:</Text>
              <Text style={styles.detailValue}>{getPaymentMethodName(receipt?.payment_method)}</Text>
            </View>

            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>{t('transaction_id') || 'Transaction ID'}:</Text>
              <Text style={styles.detailValue}>{receipt?.transaction_id || 'N/A'}</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.qrSection}>
            <View style={styles.qrPlaceholder}>
              <Icon name="qrcode" size={80} color={colors.primary} />
            </View>
            <Text style={styles.qrText}>{t('scan_to_verify') || 'Scan to verify receipt'}</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.footerMessage}>
            <Text style={styles.thankYouSw}>{t('thank_you') || 'Thank you for using DMS!'}</Text>
            <Text style={styles.digitalNoteSw}>{t('digital_receipt') || 'This is a digitally generated receipt.'}</Text>
          </View>
        </View>

        <View style={styles.actionButtonsRow}>
          <TouchableOpacity style={styles.actionBtn} onPress={handleDownloadPDF}>
            {isDownloading ? (
              <ActivityIndicator size="small" color={colors.primary} />
            ) : (
              <>
                <Icon name="download" size={22} color={colors.primary} />
                <Text style={styles.actionBtnText}>{t('download_pdf') || 'Download'}</Text>
              </>
            )}
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.actionBtn} onPress={handleShare}>
            <Icon name="share-variant" size={22} color={colors.primary} />
            <Text style={styles.actionBtnText}>{t('share') || 'Share'}</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.actionBtn} onPress={handlePrint}>
            <Icon name="printer" size={22} color={colors.primary} />
            <Text style={styles.actionBtnText}>{t('print') || 'Print'}</Text>
          </TouchableOpacity>
        </View>

        <Button
          title={t('back_to_dashboard') || 'Back to Dashboard'}
          onPress={handleBackToDashboard}
          variant="outline"
          fullWidth
          style={styles.backBtn}
        />
      </ScrollView>
    </View>
  );
};

export default ReceiptScreen;