import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  ActivityIndicator,
  Alert,
  Linking,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { styles } from './AppealDetailScreen.style';
import Header from '../../components/common/Header';
import StatusBadge from '../../components/common/StatusBadge';
import Button from '../../components/common/Button';
import { useLanguage } from '../../hooks/useLanguage';
import { colors } from '../../config/colors';
import api from '../../config/api';

const AppealDetailScreen = ({ navigation, route }) => {
  const { appealId } = route.params;
  const { t } = useLanguage();
  
  const [appeal, setAppeal] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchAppealDetail = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await api.get(`/appeal/${appealId}/`);
      if (response.data.success) {
        setAppeal(response.data.appeal);
      }
    } catch (error) {
      console.error('Fetch appeal detail error:', error);
      // Mock data for demo
      setAppeal({
        id: appealId,
        appeal_type: 'wrong_levy',
        written_reason: t('mock_wrong_levy_reason'),
        status: 'pending',
        submitted_date: '2026-04-15T10:30:00Z',
        updated_date: '2026-04-15T10:30:00Z',
        evidence_url: null,
        resolution: null,
        resolved_date: null,
        resolved_by: null,
      });
    } finally {
      setIsLoading(false);
    }
  }, [appealId, t]);

  useEffect(() => {
    fetchAppealDetail();
  }, [fetchAppealDetail]);

  const getAppealTypeLabel = (type) => {
    const labels = {
      wrong_levy: t('wrong_levy'),
      wrong_penalty: t('wrong_penalty'),
      payment_not_recorded: t('payment_not_recorded'),
      duplicate_payment: t('duplicate_payment'),
      wrong_category: t('wrong_category'),
      harassment: t('harassment'),
      other: t('other'),
    };
    return labels[type] || type;
  };

  const getStatusIcon = (status) => {
    switch (status?.toLowerCase()) {
      case 'pending': return 'clock-outline';
      case 'under_review': return 'eye';
      case 'approved': return 'check-circle';
      case 'rejected': return 'close-circle';
      case 'resolved': return 'check-circle';
      default: return 'file-document-outline';
    }
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'pending': return colors.warning;
      case 'under_review': return colors.info;
      case 'approved': return colors.success;
      case 'rejected': return colors.error;
      case 'resolved': return colors.success;
      default: return colors.gray500;
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return t('na');
    const date = new Date(dateString);
    const lang = t('language_code') === 'sw' ? 'sw-TZ' : 'en-US';
    return date.toLocaleDateString(lang, { 
      month: 'long', 
      day: 'numeric', 
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleViewEvidence = () => {
    if (appeal?.evidence_url) {
      Linking.openURL(appeal.evidence_url);
    } else {
      Alert.alert(t('info'), t('no_evidence_uploaded'));
    }
  };

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={styles.loadingText}>{t('loading_appeal_details')}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Header title={t('appeal_details')} showBack={true} />

      {/* BANNER - Same as PaymentHistoryScreen */}
      <View style={styles.bannerContainer}>
        <View style={styles.bannerIcon}>
          <Icon name="file-document-outline" size={24} color={colors.primary} />
        </View>
        <View style={styles.bannerContent}>
          <Text style={styles.bannerTitle}>{t('appeal_details') || 'Appeal Details'}</Text>
          <Text style={styles.bannerSubtitle}>
            {getAppealTypeLabel(appeal?.appeal_type)}
          </Text>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Status Header */}
        <View style={styles.statusHeader}>
          <View style={[styles.statusIcon, { backgroundColor: `${getStatusColor(appeal?.status)}15` }]}>
            <Icon name={getStatusIcon(appeal?.status)} size={32} color={getStatusColor(appeal?.status)} />
          </View>
          <View style={styles.statusInfo}>
            <Text style={styles.statusLabel}>{t('appeal_status')}</Text>
            <StatusBadge status={appeal?.status} size="medium" />
          </View>
        </View>

        {/* Appeal Details Card */}
        <View style={styles.detailsCard}>
          <Text style={styles.cardTitle}>{t('appeal_information')}</Text>
          
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>{t('appeal_type')}:</Text>
            <Text style={styles.detailValue}>{getAppealTypeLabel(appeal?.appeal_type)}</Text>
          </View>
          
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>{t('submitted_date')}:</Text>
            <Text style={styles.detailValue}>{formatDate(appeal?.submitted_date)}</Text>
          </View>
          
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>{t('updated_date')}:</Text>
            <Text style={styles.detailValue}>{formatDate(appeal?.updated_date)}</Text>
          </View>
          
          <View style={styles.divider} />
          
          <Text style={styles.reasonLabel}>{t('appeal_reason')}:</Text>
          <Text style={styles.reasonText}>{appeal?.written_reason}</Text>
        </View>

        {/* Evidence Section */}
        {appeal?.evidence_url && (
          <View style={styles.evidenceCard}>
            <Text style={styles.cardTitle}>{t('evidence')}</Text>
            <Button
              title={t('view_evidence')}
              onPress={handleViewEvidence}
              variant="outline"
              icon="eye"
            />
          </View>
        )}

        {/* Resolution Section */}
        {appeal?.resolution && (
          <View style={styles.resolutionCard}>
            <Text style={styles.cardTitle}>{t('appeal_resolution')}</Text>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>{t('status')}:</Text>
              <StatusBadge status={appeal?.status} size="small" />
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>{t('resolution_date')}:</Text>
              <Text style={styles.detailValue}>{formatDate(appeal?.resolved_date)}</Text>
            </View>
            <View style={styles.divider} />
            <Text style={styles.resolutionLabel}>{t('resolution')}:</Text>
            <Text style={styles.resolutionText}>{appeal?.resolution}</Text>
            {appeal?.resolved_by && (
              <Text style={styles.resolvedBy}>{t('resolved_by')}: {appeal?.resolved_by}</Text>
            )}
          </View>
        )}

        {/* Contact Info */}
        <View style={styles.contactCard}>
          <Icon name="phone" size={20} color={colors.primary} />
          <Text style={styles.contactText}>
            {t('contact_authority')}
          </Text>
        </View>
      </ScrollView>
    </View>
  );
};

export default AppealDetailScreen;