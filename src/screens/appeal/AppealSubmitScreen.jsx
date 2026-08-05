// src/screens/appeal/AppealSubmitScreen.jsx - FINAL CORRECTED VERSION

import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
  Image,
  Modal,
  Platform,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { launchImageLibrary } from 'react-native-image-picker';
import DateTimePicker from '@react-native-community/datetimepicker';
import { styles } from './AppealSubmitScreen.style';
import Header from '../../components/common/Header';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import { useLanguage } from '../../hooks/useLanguage';
import { colors } from '../../config/colors';
import { APPEAL_TYPES, FILE_UPLOAD } from '../../config/constants';
import { appealService } from '../../services/appeal';
import { clearAuth } from '../../services/fetchClient';

const AppealSubmitScreen = ({ navigation }) => {
  const { t } = useLanguage();

  const [appealType, setAppealType] = useState('');
  const [writtenReason, setWrittenReason] = useState('');
  const [evidence, setEvidence] = useState(null);
  const [evidenceError, setEvidenceError] = useState(null);
  const [showTypeDropdown, setShowTypeDropdown] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [affectedDays, setAffectedDays] = useState([]);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());

  const isExcuseRequest = appealType === 'excuse_request';

  const validateForm = useCallback(() => {
    const newErrors = {};

    if (!appealType) {
      newErrors.appealType = t('appeal_type_required') || 'Appeal type is required';
    }

    if (!writtenReason.trim()) {
      newErrors.writtenReason = t('appeal_reason_required') || 'Reason is required';
    } else if (writtenReason.trim().length < 10) {
      newErrors.writtenReason = t('appeal_reason_min_length') || 'Reason must be at least 10 characters';
    }

    if (isExcuseRequest) {
      if (writtenReason.trim().length < 20) {
        newErrors.writtenReason = t('excuse_reason_min_length') || 'Please provide detailed reason (min 20 characters)';
      }
      if (affectedDays.length === 0) {
        newErrors.affectedDays = t('excuse_days_required') || 'Please select at least one affected day';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [appealType, writtenReason, affectedDays, isExcuseRequest, t]);

  const handleEvidenceUpload = useCallback(() => {
    setEvidenceError(null);

    launchImageLibrary(
      {
        mediaType: 'photo',
        quality: 0.8,
        selectionLimit: 1,
      },
      (response) => {
        if (response.didCancel) {
          return;
        }

        if (response.errorCode) {
          setEvidenceError(t('image_picker_error') || 'Failed to pick image');
          return;
        }

        if (response.assets && response.assets[0]) {
          const asset = response.assets[0];

          if (asset.fileSize && asset.fileSize > FILE_UPLOAD.MAX_SIZE) {
            setEvidenceError(t('file_too_large') || 'File too large. Maximum 5MB');
            return;
          }

          const fileType = asset.type || '';
          if (!FILE_UPLOAD.ALLOWED_TYPES.includes(fileType)) {
            setEvidenceError(t('invalid_file_type') || 'Invalid file type. Allowed: JPG, PNG, GIF, PDF');
            return;
          }

          setEvidence(asset);
          setEvidenceError(null);
        }
      }
    );
  }, [t]);

  const removeEvidence = useCallback(() => {
    setEvidence(null);
    setEvidenceError(null);
  }, []);

  const handleAddDate = useCallback((date) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const selected = new Date(date);
    selected.setHours(0, 0, 0, 0);

    if (selected > today) {
      Alert.alert(
        t('error') || 'Error',
        t('cannot_select_future_date') || 'Cannot select a future date'
      );
      return;
    }

    const year = selected.getFullYear();
    const month = String(selected.getMonth() + 1).padStart(2, '0');
    const day = String(selected.getDate()).padStart(2, '0');
    const dateStr = `${year}-${month}-${day}`;

    if (affectedDays.includes(dateStr)) {
      Alert.alert(
        t('info') || 'Info',
        t('date_already_added') || 'Date already added'
      );
      return;
    }

    setAffectedDays([...affectedDays, dateStr]);

    if (errors.affectedDays) {
      setErrors({ ...errors, affectedDays: null });
    }
  }, [affectedDays, errors, t]);

  const openDatePicker = useCallback(() => {
    setSelectedDate(new Date());
    setShowDatePicker(true);
  }, []);

  const onDateChange = useCallback((event, selectedDateValue) => {
    if (Platform.OS === 'android') {
      setShowDatePicker(false);
      if (selectedDateValue) {
        handleAddDate(selectedDateValue);
      }
    } else {
      if (selectedDateValue) {
        setSelectedDate(selectedDateValue);
      }
    }
  }, [handleAddDate]);

  const confirmDate = useCallback(() => {
    setShowDatePicker(false);
    handleAddDate(selectedDate);
  }, [selectedDate, handleAddDate]);

  const cancelDate = useCallback(() => {
    setShowDatePicker(false);
  }, []);

  const handleRemoveDate = useCallback((dateToRemove) => {
    setAffectedDays(affectedDays.filter((d) => d !== dateToRemove));
  }, [affectedDays]);

  const formatDisplayDate = useCallback((dateStr) => {
    try {
      const parts = dateStr.split('-');
      const year = parseInt(parts[0], 10);
      const month = parseInt(parts[1], 10) - 1;
      const day = parseInt(parts[2], 10);
      const date = new Date(year, month, day);
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });
    } catch {
      return dateStr;
    }
  }, []);

  // ============================================
  // SUBMIT - CORRECTED
  // ============================================
  const handleSubmit = useCallback(async () => {
    if (!validateForm()) {
      Alert.alert(
        t('validation_error') || 'Validation Error',
        t('please_fix_errors') || 'Please fix the errors in the form.'
      );
      return;
    }

    setIsLoading(true);

    try {
      const formData = new FormData();

      formData.append('appeal_type', appealType);
      formData.append('written_reason', writtenReason);

      if (evidence) {
        formData.append('evidence', {
          uri: evidence.uri,
          type: evidence.type || 'image/jpeg',
          name: evidence.fileName || `evidence_${Date.now()}.jpg`,
        });
      }

      // ✅ CORRECT: Send affected_days as list (NOT JSON string)
      if (isExcuseRequest && affectedDays.length > 0) {
        affectedDays.forEach(date => {
          formData.append('affected_days', date);
        });
      }

      const response = await appealService.submit(formData);

      if (response && response.success) {
        const isAutoResolved = response.auto_resolved || false;
        const statusMessage = isAutoResolved
          ? t('appeal_auto_resolved_message') || 'Your appeal was automatically approved.'
          : t('appeal_submitted_message') || 'Your appeal has been submitted and is under review.';

        Alert.alert(
          t('success') || 'Success',
          `${t('appeal_submitted') || 'Appeal submitted successfully!'}\n\n${statusMessage}`,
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
          response?.error || response?.message || t('appeal_submit_failed') || 'Failed to submit appeal.'
        );
      }
    } catch (error) {
      console.error('Submit error:', error);

      if (error.status === 401) {
        await clearAuth();
        Alert.alert(
          t('session_expired') || 'Session Expired',
          'Your session has expired. Please login again.',
          [
            {
              text: t('login') || 'Login',
              onPress: () => {
                navigation.reset({
                  index: 0,
                  routes: [{ name: 'Login' }],
                });
              },
            },
          ]
        );
        setIsLoading(false);
        return;
      }

      if (error.data?.errors) {
        const errorMessages = Object.values(error.data.errors).flat();
        if (errorMessages.length > 0) {
          Alert.alert(
            t('validation_error') || 'Validation Error',
            errorMessages.join('\n')
          );
          setIsLoading(false);
          return;
        }
      }

      Alert.alert(
        t('error') || 'Error',
        error.message || t('network_error') || 'Network error. Please try again.'
      );
    } finally {
      setIsLoading(false);
    }
  }, [validateForm, appealType, writtenReason, evidence, affectedDays, isExcuseRequest, navigation, t]);

  const getSelectedTypeLabel = useCallback(() => {
    const type = APPEAL_TYPES.find((item) => item.value === appealType);
    return type ? type.label : t('select_appeal_type') || 'Select Appeal Type';
  }, [appealType, t]);

  const renderDropdownItems = () => {
    return APPEAL_TYPES.map((item) => (
      <TouchableOpacity
        key={item.value}
        style={styles.dropdownItem}
        onPress={() => {
          setAppealType(item.value);
          setShowTypeDropdown(false);
          setAffectedDays([]);
          if (errors.appealType) {
            setErrors({ ...errors, appealType: null });
          }
        }}
      >
        <Text style={styles.dropdownItemText}>{item.label}</Text>
      </TouchableOpacity>
    ));
  };

  const renderAffectedDays = () => {
    if (affectedDays.length === 0) return null;

    return (
      <View style={styles.daysContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.daysList}
        >
          {affectedDays.map((date) => (
            <View key={date} style={styles.dayChip}>
              <Text style={styles.dayChipText}>{formatDisplayDate(date)}</Text>
              <TouchableOpacity
                onPress={() => handleRemoveDate(date)}
                style={styles.dayChipRemove}
              >
                <Icon name="close" size={16} color={colors.white} />
              </TouchableOpacity>
            </View>
          ))}
        </ScrollView>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Header title={t('submit_appeal') || 'Submit Appeal'} showBack />

      <View style={styles.bannerContainer}>
        <View style={styles.bannerIcon}>
          <Icon name="file-document-edit" size={24} color={colors.primary} />
        </View>
        <View style={styles.bannerContent}>
          <Text style={styles.bannerTitle}>{t('submit_appeal') || 'Submit Appeal'}</Text>
          <Text style={styles.bannerSubtitle}>
            {t('submit_appeal_banner') || 'Fill the form below to submit your appeal'}
          </Text>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.infoCard}>
          <Icon name="information" size={24} color={colors.primary} />
          <Text style={styles.infoText}>
            {isExcuseRequest
              ? t('excuse_info_text') || 'Select the dates you were absent and provide a reason. Evidence is optional but recommended.'
              : t('appeal_info_text') || 'Select the type of appeal and provide a detailed reason. Evidence is optional but recommended.'}
          </Text>
        </View>

        <View style={styles.dropdownContainer}>
          <Text style={styles.label}>
            {t('appeal_type') || 'Appeal Type'} <Text style={styles.required}>*</Text>
          </Text>
          <TouchableOpacity
            style={[styles.dropdown, errors.appealType && styles.dropdownError]}
            onPress={() => setShowTypeDropdown(!showTypeDropdown)}
          >
            <Text style={appealType ? styles.dropdownText : styles.dropdownPlaceholder}>
              {getSelectedTypeLabel()}
            </Text>
            <Icon name={showTypeDropdown ? 'chevron-up' : 'chevron-down'} size={20} color={colors.gray500} />
          </TouchableOpacity>
          {errors.appealType && <Text style={styles.errorText}>{errors.appealType}</Text>}

          {showTypeDropdown && (
            <View style={styles.dropdownList}>
              <ScrollView
                nestedScrollEnabled={true}
                showsVerticalScrollIndicator={true}
                style={styles.dropdownScrollContainer}
              >
                {renderDropdownItems()}
              </ScrollView>
            </View>
          )}
        </View>

        <Input
          label={t('written_reason') || 'Written Reason'}
          placeholder={
            isExcuseRequest
              ? t('excuse_reason_placeholder') || 'Please provide detailed reason for your excuse (min 20 characters)'
              : t('appeal_reason_placeholder') || 'Please provide detailed reason for your appeal (min 10 characters)'
          }
          value={writtenReason}
          onChangeText={(text) => {
            setWrittenReason(text);
            if (errors.writtenReason) {
              setErrors({ ...errors, writtenReason: null });
            }
          }}
          multiline
          numberOfLines={5}
          error={errors.writtenReason}
          maxLength={2000}
        />

        {isExcuseRequest && (
          <View style={styles.affectedDaysSection}>
            <Text style={styles.label}>
              {t('affected_days') || 'Affected Days'} <Text style={styles.required}>*</Text>
            </Text>

            <TouchableOpacity style={styles.addDateButton} onPress={openDatePicker}>
              <Icon name="calendar-plus" size={20} color={colors.primary} />
              <Text style={styles.addDateText}>{t('add_date') || 'Add Date'}</Text>
            </TouchableOpacity>

            {errors.affectedDays && <Text style={styles.errorText}>{errors.affectedDays}</Text>}

            {renderAffectedDays()}

            {showDatePicker && (
              <Modal
                transparent={true}
                animationType="fade"
                visible={showDatePicker}
                onRequestClose={cancelDate}
              >
                <View style={styles.datePickerModalOverlay}>
                  <View style={styles.datePickerModalContainer}>
                    <View style={styles.datePickerModalHeader}>
                      <Text style={styles.datePickerModalTitle}>
                        {t('select_date') || 'Select Date'}
                      </Text>
                      <TouchableOpacity onPress={cancelDate}>
                        <Icon name="close" size={24} color={colors.gray600} />
                      </TouchableOpacity>
                    </View>

                    <DateTimePicker
                      value={selectedDate}
                      mode="date"
                      display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                      onChange={onDateChange}
                      maximumDate={new Date()}
                      style={Platform.OS === 'ios' ? styles.datePickerIOS : {}}
                    />

                    {Platform.OS === 'ios' && (
                      <View style={styles.datePickerModalActions}>
                        <Button
                          title={t('cancel') || 'Cancel'}
                          onPress={cancelDate}
                          variant="outline"
                          size="small"
                          style={styles.datePickerModalButton}
                        />
                        <Button
                          title={t('add') || 'Add'}
                          onPress={confirmDate}
                          variant="primary"
                          size="small"
                          style={styles.datePickerModalButton}
                        />
                      </View>
                    )}
                  </View>
                </View>
              </Modal>
            )}
          </View>
        )}

        <View style={styles.evidenceSection}>
          <Text style={styles.label}>
            {t('upload_evidence') || 'Upload Evidence'} <Text style={styles.optional}>({t('optional') || 'Optional'})</Text>
          </Text>

          <TouchableOpacity
            style={[styles.uploadButton, evidenceError && styles.uploadButtonError]}
            onPress={handleEvidenceUpload}
            disabled={isLoading}
          >
            <Icon name="camera" size={24} color={colors.primary} />
            <Text style={styles.uploadText}>
              {evidence ? t('change_photo') || 'Change Photo' : t('upload_evidence') || 'Upload Evidence'}
            </Text>
          </TouchableOpacity>

          {evidenceError && <Text style={styles.errorText}>{evidenceError}</Text>}

          <Text style={styles.uploadHint}>
            {t('upload_hint') || 'Supported: JPG, PNG, GIF, PDF (Max 5MB)'}
          </Text>

          {evidence && (
            <View style={styles.evidencePreview}>
              {evidence.type && evidence.type.startsWith('image/') ? (
                <Image source={{ uri: evidence.uri }} style={styles.evidenceImage} />
              ) : (
                <View style={styles.evidenceFilePlaceholder}>
                  <Icon name="file-document" size={40} color={colors.primary} />
                  <Text style={styles.evidenceFileName} numberOfLines={1}>
                    {evidence.fileName || 'Evidence'}
                  </Text>
                </View>
              )}
              <TouchableOpacity onPress={removeEvidence} style={styles.removeEvidence}>
                <Icon name="close-circle" size={24} color={colors.error} />
              </TouchableOpacity>
            </View>
          )}
        </View>

        <Button
          title={t('submit_appeal') || 'Submit Appeal'}
          onPress={handleSubmit}
          loading={isLoading}
          fullWidth
          disabled={isLoading}
          style={styles.submitButton}
        />
      </ScrollView>
    </View>
  );
};

export default AppealSubmitScreen;