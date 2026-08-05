// src/screens/appeal/AppealDetailScreen.jsx - FULL CLEAN VERSION

import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  ActivityIndicator,
  Alert,
  Linking,
  TouchableOpacity,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { styles } from './AppealDetailScreen.style';
import Header from '../../components/common/Header';
import StatusBadge from '../../components/common/StatusBadge';
import Button from '../../components/common/Button';
import { useLanguage } from '../../hooks/useLanguage';
import { colors } from '../../config/colors';
import { appealService } from '../../services/appeal';
import { APPEAL_STATUS_COLORS } from '../../config/constants';

const AppealDetailScreen = ({ navigation, route }) => {
  const { appealId } = route.params;
  const { t } = useLanguage();

  // ============================================
  // STATE
  // ============================================
  const [appeal, setAppeal] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isCancelling, setIsCancelling] = useState(false);
  const [fetchError, setFetchError] = useState(null);

  // ============================================
  // FETCH APPEAL DETAIL
  // ============================================
  const fetchAppealDetail = useCallback(async () => {
    setIsLoading(true);
    setFetchError(null);

    try {
      const response = await appealService.getDetail(appealId);

      if (response && response.success) {
        setAppeal(response.appeal);
      } else {
        setFetchError(t('failed_to_load_appeal_details') || 'Failed to load appeal details.');
      }
    } catch (err) {
      console.error('Fetch appeal detail error:', err);

      let errorMessage = t('network_error') || 'Network error. Please try again.';

      if (err.status === 404) {
        errorMessage = t('appeal_not_found') || 'Appeal not found.';
      } else if (err.message) {
        errorMessage = err.message;
      }

      setFetchError(errorMessage);

      Alert.alert(
        t('error') || 'Error',
        errorMessage,
        [
          {
            text: t('retry') || 'Retry',
            onPress: () => fetchAppealDetail(),
          },
          {
            text: t('go_back') || 'Go Back',
            onPress: () => navigation.goBack(),
            style: 'cancel',
          },
        ]
      );
    } finally {
      setIsLoading(false);
    }
  }, [appealId, navigation, t]);

  useEffect(() => {
    fetchAppealDetail();
  }, [fetchAppealDetail]);

  // ============================================
  // CANCEL APPEAL
  // ============================================
  const handleCancelAppeal = useCallback(() => {
    Alert.alert(
      t('cancel_appeal') || 'Cancel Appeal',
      t('cancel_appeal_confirmation') || 'Are you sure you want to cancel this appeal? This action cannot be undone.',
      [
        {
          text: t('no') || 'No',
          style: 'cancel',
        },
        {
          text: t('yes') || 'Yes',
          style: 'destructive',
          onPress: async () => {
            setIsCancelling(true);
            try {
              const response = await appealService.cancel(appeal.id);

              if (response && response.success) {
                Alert.alert(
                  t('success') || 'Success',
                  t('appeal_cancelled') || 'Appeal cancelled successfully.',
                  [
                    {
                      text: t('ok') || 'OK',
                      onPress: () => navigation.replace('AppealList'),
                    },
                  ]
                );
              } else {
                Alert.alert(
                  t('error') || 'Error',
                  response?.error || t('cancel_failed') || 'Failed to cancel appeal.'
                );
              }
            } catch (err) {
              console.error('Cancel appeal error:', err);
              Alert.alert(
                t('error') || 'Error',
                err.message || t('network_error') || 'Network error. Please try again.'
              );
            } finally {
              setIsCancelling(false);
            }
          },
        },
      ]
    );
  }, [appeal, navigation, t]);

  // ============================================
  // VIEW EVIDENCE
  // ============================================
  const handleViewEvidence = useCallback(() => {
    if (appeal?.evidence_url) {
      Linking.openURL(appeal.evidence_url).catch(() => {
        Alert.alert(t('error') || 'Error', t('cannot_open_link') || 'Cannot open the link.');
      });
    } else {
      Alert.alert(t('info') || 'Info', t('no_evidence_uploaded') || 'No evidence uploaded for this appeal.');
    }
  }, [appeal, t]);

  // ============================================
  // HELPERS
  // ============================================
  const getAppealTypeLabel = useCallback(
    (type) => {
      const labels = {
        excuse_request: t('excuse_request') || 'Excuse Request',
        wrong_levy: t('wrong_levy') || 'Wrong Levy',
        wrong_penalty: t('wrong_penalty') || 'Wrong Penalty',
        payment_not_recorded: t('payment_not_recorded') || 'Payment Not Recorded',
        duplicate_payment: t('duplicate_payment') || 'Duplicate Payment',
        wrong_category: t('wrong_category') || 'Wrong Category',
        harassment: t('harassment') || 'Harassment',
        other: t('other') || 'Other',
      };
      return labels[type] || type;
    },
    [t]
  );

  const getStatusIcon = useCallback((status) => {
    switch (status?.toLowerCase()) {
      case 'pending':
        return 'clock-outline';
      case 'under_review':
        return 'eye';
      case 'approved':
        return 'check-circle';
      case 'rejected':
        return 'close-circle';
      case 'resolved':
        return 'check-circle';
      case 'auto_resolved':
        return 'robot-check';
      default:
        return 'file-document-outline';
    }
  }, []);

  const getStatusColor = useCallback((status) => {
    return APPEAL_STATUS_COLORS[status] || colors.gray500;
  }, []);

  const formatDate = useCallback(
    (dateString) => {
      if (!dateString) return t('na') || 'N/A';
      try {
        const date = new Date(dateString);
        const lang = t('language_code') === 'sw' ? 'sw-TZ' : 'en-US';
        return date.toLocaleDateString(lang, {
          month: 'long',
          day: 'numeric',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        });
      } catch {
        return dateString;
      }
    },
    [t]
  );

  const canCancel = useCallback(() => {
    if (!appeal) return false;
    return (
      (appeal.status === 'pending' || appeal.status === 'under_review') &&
      !appeal.auto_resolved
    );
  }, [appeal]);

  const getAffectedDaysDisplay = useCallback(() => {
    if (!appeal?.affected_days || appeal.affected_days.length === 0) return null;

    const formattedDates = appeal.affected_days.map((dateStr) => {
      try {
        const date = new Date(dateStr + 'T00:00:00');
        const lang = t('language_code') === 'sw' ? 'sw-TZ' : 'en-US';
        return date.toLocaleDateString(lang, {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        });
      } catch {
        return dateStr;
      }
    });

    return formattedDates.join(', ');
  }, [appeal, t]);

  // ============================================
  // RENDER FUNCTIONS
  // ============================================
  const renderEscalationInfo = useCallback(() => {
    if (!appeal || !appeal.escalation_level || appeal.escalation_level === 0) return null;

    const levelLabels = {
      1: t('supervisor_review') || 'Supervisor Review',
      2: t('admin_review') || 'Admin Review',
    };

    return (
      <View style={styles.escalationCard}>
        <View style={styles.escalationHeader}>
          <Icon name="arrow-up-circle" size={20} color={colors.warning} />
          <Text style={styles.escalationTitle}>
            {t('escalated') || 'Escalated'}
          </Text>
        </View>
        <Text style={styles.escalationLevel}>
          {t('level') || 'Level'}: {appeal.escalation_level} -{' '}
          {levelLabels[appeal.escalation_level] || t('pending_review') || 'Pending Review'}
        </Text>
        {appeal.escalation_reason && (
          <Text style={styles.escalationReason}>
            {t('reason') || 'Reason'}: {appeal.escalation_reason}
          </Text>
        )}
        {appeal.escalated_at && (
          <Text style={styles.escalationDate}>
            {t('escalated_at') || 'Escalated At'}: {formatDate(appeal.escalated_at)}
          </Text>
        )}
      </View>
    );
  }, [appeal, formatDate, t]);

  // ============================================
  // ERROR STATE
  // ============================================
  if (fetchError && !isLoading) {
    return (
      <View style={styles.container}>
        <Header title={t('appeal_details') || 'Appeal Details'} showBack />
        <View style={styles.errorContainer}>
          <Icon name="alert-circle" size={60} color={colors.error} />
          <Text style={styles.errorTitle}>{t('oops') || 'Oops!'}</Text>
          <Text style={styles.errorText}>{fetchError}</Text>
          <Button
            title={t('try_again') || 'Try Again'}
            onPress={fetchAppealDetail}
            variant="primary"
            style={styles.errorButton}
          />
        </View>
      </View>
    );
  }

  // ============================================
  // LOADING STATE
  // ============================================
  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={styles.loadingText}>
          {t('loading_appeal_details') || 'Loading appeal details...'}
        </Text>
      </View>
    );
  }

  // ============================================
  // MAIN RENDER
  // ============================================
  return (
    <View style={styles.container}>
      <Header title={t('appeal_details') || 'Appeal Details'} showBack />

      {/* BANNER */}
      <View style={styles.bannerContainer}>
        <View style={styles.bannerIcon}>
          <Icon name="file-document-outline" size={24} color={colors.primary} />
        </View>
        <View style={styles.bannerContent}>
          <Text style={styles.bannerTitle}>
            {t('appeal_details') || 'Appeal Details'}
          </Text>
          <Text style={styles.bannerSubtitle}>
            #{appeal?.id} - {getAppealTypeLabel(appeal?.appeal_type)}
          </Text>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Status Header */}
        <View style={styles.statusHeader}>
          <View
            style={[
              styles.statusIcon,
              { backgroundColor: `${getStatusColor(appeal?.status)}15` },
            ]}
          >
            <Icon
              name={getStatusIcon(appeal?.status)}
              size={32}
              color={getStatusColor(appeal?.status)}
            />
          </View>
          <View style={styles.statusInfo}>
            <Text style={styles.statusLabel}>{t('appeal_status') || 'Status'}</Text>
            <StatusBadge
              status={appeal?.status}
              size="medium"
              customLabel={appeal?.auto_resolved ? t('auto_approved') || 'Auto-Approved' : undefined}
            />
            {appeal?.auto_resolved && (
              <Text style={styles.autoResolveReason}>
                {appeal?.auto_resolve_reason || t('auto_resolved_by_system') || 'Auto-resolved by system'}
              </Text>
            )}
          </View>
        </View>

        {/* Appeal Details Card */}
        <View style={styles.detailsCard}>
          <Text style={styles.cardTitle}>{t('appeal_information') || 'Appeal Information'}</Text>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>{t('appeal_type') || 'Type'}:</Text>
            <Text style={styles.detailValue}>
              {getAppealTypeLabel(appeal?.appeal_type)}
            </Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>{t('submitted_date') || 'Submitted'}:</Text>
            <Text style={styles.detailValue}>{formatDate(appeal?.submitted_date)}</Text>
          </View>

          {appeal?.updated_date && (
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>{t('updated_date') || 'Updated'}:</Text>
              <Text style={styles.detailValue}>{formatDate(appeal?.updated_date)}</Text>
            </View>
          )}

          {/* Affected Days */}
          {appeal?.affected_days && appeal.affected_days.length > 0 && (
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>{t('affected_days') || 'Affected Days'}:</Text>
              <Text style={styles.detailValue}>{getAffectedDaysDisplay()}</Text>
            </View>
          )}

          <View style={styles.divider} />

          <Text style={styles.reasonLabel}>
            {t('appeal_reason') || 'Appeal Reason'}:
          </Text>
          <Text style={styles.reasonText}>{appeal?.written_reason}</Text>
        </View>

        {/* Escalation Info */}
        {renderEscalationInfo()}

        {/* Evidence Section */}
        {appeal?.evidence_url ? (
          <View style={styles.evidenceCard}>
            <Text style={styles.cardTitle}>{t('evidence') || 'Evidence'}</Text>
            <Button
              title={t('view_evidence') || 'View Evidence'}
              onPress={handleViewEvidence}
              variant="outline"
              icon="eye"
            />
          </View>
        ) : (
          <View style={styles.noEvidenceCard}>
            <Icon name="file-document-outline" size={24} color={colors.gray400} />
            <Text style={styles.noEvidenceText}>
              {t('no_evidence_uploaded') || 'No evidence uploaded'}
            </Text>
          </View>
        )}

        {/* Resolution Section */}
        {appeal?.resolution && (
          <View style={styles.resolutionCard}>
            <Text style={styles.cardTitle}>{t('appeal_resolution') || 'Resolution'}</Text>

            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>{t('status') || 'Status'}:</Text>
              <StatusBadge status={appeal?.status} size="small" />
            </View>

            {appeal?.resolved_date && (
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>
                  {t('resolution_date') || 'Resolved At'}:
                </Text>
                <Text style={styles.detailValue}>{formatDate(appeal?.resolved_date)}</Text>
              </View>
            )}

            {appeal?.resolved_by_name && (
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>{t('resolved_by') || 'Resolved By'}:</Text>
                <Text style={styles.detailValue}>{appeal?.resolved_by_name}</Text>
              </View>
            )}

            <View style={styles.divider} />

            <Text style={styles.resolutionLabel}>
              {t('resolution') || 'Resolution'}:
            </Text>
            <Text style={styles.resolutionText}>{appeal?.resolution}</Text>
          </View>
        )}

        {/* Cancel Button (Only for pending appeals) */}
        {canCancel() && (
          <Button
            title={t('cancel_appeal') || 'Cancel Appeal'}
            onPress={handleCancelAppeal}
            variant="danger"
            loading={isCancelling}
            icon="close"
            style={styles.cancelButton}
          />
        )}

        {/* Contact Info */}
        <TouchableOpacity style={styles.contactCard} activeOpacity={0.7}>
          <Icon name="phone" size={20} color={colors.primary} />
          <Text style={styles.contactText}>
            {t('contact_authority') || 'Need help? Contact your local authority.'}
          </Text>
          <Icon name="chevron-right" size={20} color={colors.gray400} />
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default AppealDetailScreen;