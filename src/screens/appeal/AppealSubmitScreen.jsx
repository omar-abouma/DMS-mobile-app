import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
  Image,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { launchImageLibrary } from 'react-native-image-picker';
import { styles } from './AppealSubmitScreen.style';
import Header from '../../components/common/Header';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import { useLanguage } from '../../hooks/useLanguage';
import { colors } from '../../config/colors';
import { APPEAL_TYPES } from '../../config/constants';
import api from '../../config/api';

const AppealSubmitScreen = ({ navigation }) => {
  const { t } = useLanguage();
  
  const [appealType, setAppealType] = useState('');
  const [writtenReason, setWrittenReason] = useState('');
  const [evidence, setEvidence] = useState(null);
  const [showTypeDropdown, setShowTypeDropdown] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    
    if (!appealType) {
      newErrors.appealType = t('appeal_type_required');
    }
    if (!writtenReason.trim()) {
      newErrors.writtenReason = t('appeal_reason_required');
    } else if (writtenReason.trim().length < 10) {
      newErrors.writtenReason = t('appeal_reason_min_length');
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleEvidenceUpload = () => {
    launchImageLibrary({ mediaType: 'photo', quality: 0.8 }, (response) => {
      if (response.assets && response.assets[0]) {
        setEvidence(response.assets[0]);
      }
    });
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;
    
    setIsLoading(true);
    try {
      const formData = new FormData();
      formData.append('appeal_type', appealType);
      formData.append('written_reason', writtenReason);
      if (evidence) {
        formData.append('evidence', {
          uri: evidence.uri,
          type: evidence.type,
          name: evidence.fileName,
        });
      }
      
      const response = await api.post('/appeal/submit/', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      
      if (response.data.success) {
        Alert.alert(t('success'), t('appeal_submitted'), [
          { text: t('ok'), onPress: () => navigation.replace('AppealList') }
        ]);
      } else {
        Alert.alert(t('error'), response.data.error || t('appeal_submit_failed'));
      }
    } catch (error) {
      Alert.alert(t('error'), t('network_error'));
    } finally {
      setIsLoading(false);
    }
  };

  const getSelectedTypeLabel = () => {
    const type = APPEAL_TYPES.find(item => item.value === appealType);
    return type ? type.label : t('select_appeal_type');
  };

  return (
    <View style={styles.container}>
      <Header title={t('submit_appeal')} showBack={true} />

      {/* BANNER - Same as PaymentHistoryScreen */}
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
      >
        <View style={styles.infoCard}>
          <Icon name="information" size={24} color={colors.primary} />
          <Text style={styles.infoText}>
            {t('appeal_info_text')}
          </Text>
        </View>

        {/* Appeal Type Dropdown */}
        <View style={styles.dropdownContainer}>
          <Text style={styles.label}>{t('appeal_type')} *</Text>
          <TouchableOpacity
            style={styles.dropdown}
            onPress={() => setShowTypeDropdown(!showTypeDropdown)}
          >
            <Text style={appealType ? styles.dropdownText : styles.dropdownPlaceholder}>
              {getSelectedTypeLabel()}
            </Text>
            <Icon name={showTypeDropdown ? 'chevron-up' : 'chevron-down'} size={20} color={colors.gray500} />
          </TouchableOpacity>
          {showTypeDropdown && (
            <View style={styles.dropdownList}>
              {APPEAL_TYPES.map((item) => (
                <TouchableOpacity
                  key={item.value}
                  style={styles.dropdownItem}
                  onPress={() => {
                    setAppealType(item.value);
                    setShowTypeDropdown(false);
                    if (errors.appealType) setErrors({ ...errors, appealType: null });
                  }}
                >
                  <Text style={styles.dropdownItemText}>{item.label}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
          {errors.appealType && <Text style={styles.errorText}>{errors.appealType}</Text>}
        </View>

        {/* Written Reason */}
        <Input
          label={t('written_reason')}
          placeholder={t('appeal_reason_placeholder')}
          value={writtenReason}
          onChangeText={setWrittenReason}
          multiline
          numberOfLines={5}
          error={errors.writtenReason}
        />

        {/* Evidence Upload */}
        <View style={styles.evidenceSection}>
          <Text style={styles.label}>{t('upload_evidence')}</Text>
          <TouchableOpacity style={styles.uploadButton} onPress={handleEvidenceUpload}>
            <Icon name="camera" size={24} color={colors.primary} />
            <Text style={styles.uploadText}>{t('upload_evidence')}</Text>
          </TouchableOpacity>
          
          {evidence && (
            <View style={styles.evidencePreview}>
              <Image source={{ uri: evidence.uri }} style={styles.evidenceImage} />
              <TouchableOpacity onPress={() => setEvidence(null)} style={styles.removeEvidence}>
                <Icon name="close-circle" size={20} color={colors.error} />
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* Submit Button */}
        <Button
          title={t('submit_appeal')}
          onPress={handleSubmit}
          loading={isLoading}
          fullWidth
          style={styles.submitButton}
        />
      </ScrollView>
    </View>
  );
};

export default AppealSubmitScreen;