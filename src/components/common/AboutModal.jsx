// src/components/common/AboutModal.jsx
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  Linking,
  ScrollView,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { colors } from '../../config/colors';
import { typography } from '../../config/typography';
import { spacing } from '../../config/spacing';
import { useLanguage } from '../../hooks/useLanguage';

const AboutModal = ({ visible, onClose }) => {
  const { t } = useLanguage();

  const contactInfo = {
    email: 'digitalmicrolevysystem@gmail.com',
    phone: '+255 772 117 844',
    phoneRaw: '0772117844',
    website: 'www.dms.go.tz',
    websiteUrl: 'https://www.dms.go.tz',
  };

  const handleEmailPress = () => {
    Linking.openURL(`mailto:${contactInfo.email}`);
  };

  const handlePhonePress = () => {
    Linking.openURL(`tel:${contactInfo.phoneRaw}`);
  };

  const handleWebsitePress = () => {
    Linking.openURL(contactInfo.websiteUrl);
  };

  const appVersion = '1.0.0';
  const appBuild = '1';

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContainer}>
          {/* Header */}
          <View style={styles.modalHeader}>
            <View style={styles.headerIcon}>
              <Icon name="information" size={24} color={colors.white} />
            </View>
            <Text style={styles.modalTitle}>{t('about') || 'About DMS'}</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <Icon name="close" size={24} color={colors.gray500} />
            </TouchableOpacity>
          </View>

          <ScrollView showsVerticalScrollIndicator={false}>
            {/* App Info */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>
                <Icon name="apps" size={16} color={colors.primary} />{' '}
                {t('application_info') || 'Application Information'}
              </Text>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>{t('app_name') || 'App Name'}:</Text>
                <Text style={styles.infoValue}>Digital Micro-Levy System (DMS)</Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>{t('version') || 'Version'}:</Text>
                <Text style={styles.infoValue}>{appVersion} (Build {appBuild})</Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>{t('platform') || 'Platform'}:</Text>
                <Text style={styles.infoValue}> Native Mobile App</Text>
              </View>
            </View>

            {/* Description */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>
                <Icon name="information-outline" size={16} color={colors.primary} />{' '}
                {t('description') || 'Description'}
              </Text>
              <Text style={styles.descriptionText}>
                {t('about_description') || 
                  'The Digital Micro-Levy System (DMS) is a comprehensive solution for managing micro-levy collections, payments, and trader management. This platform enables traders to make payments, track their levy history, submit appeals, and stay informed with latest news and announcements from the authority.'}
              </Text>
            </View>

            {/* Contact Information */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>
                <Icon name="headphones" size={16} color={colors.primary} />{' '}
                {t('contact_authority') || 'Contact Authority'}
              </Text>

              {/* Email */}
              <TouchableOpacity style={styles.contactItem} onPress={handleEmailPress}>
                <View style={styles.contactIcon}>
                  <Icon name="email" size={20} color={colors.primary} />
                </View>
                <View style={styles.contactContent}>
                  <Text style={styles.contactLabel}>{t('email') || 'Email'}</Text>
                  <Text style={styles.contactValue}>{contactInfo.email}</Text>
                </View>
                <Icon name="open-in-new" size={16} color={colors.gray400} />
              </TouchableOpacity>

              {/* Phone */}
              <TouchableOpacity style={styles.contactItem} onPress={handlePhonePress}>
                <View style={styles.contactIcon}>
                  <Icon name="phone" size={20} color={colors.primary} />
                </View>
                <View style={styles.contactContent}>
                  <Text style={styles.contactLabel}>{t('phone') || 'Phone'}</Text>
                  <Text style={styles.contactValue}>{contactInfo.phone}</Text>
                </View>
                <Icon name="open-in-new" size={16} color={colors.gray400} />
              </TouchableOpacity>

              {/* Website */}
              <TouchableOpacity style={styles.contactItem} onPress={handleWebsitePress}>
                <View style={styles.contactIcon}>
                  <Icon name="web" size={20} color={colors.primary} />
                </View>
                <View style={styles.contactContent}>
                  <Text style={styles.contactLabel}>{t('website') || 'Website'}</Text>
                  <Text style={styles.contactValue}>{contactInfo.website}</Text>
                </View>
                <Icon name="open-in-new" size={16} color={colors.gray400} />
              </TouchableOpacity>
            </View>

            {/* Office Hours */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>
                <Icon name="clock-outline" size={16} color={colors.primary} />{' '}
                {t('office_hours') || 'Office Hours'}
              </Text>
              <View style={styles.hoursRow}>
                <Text style={styles.hoursDay}>{t('weekdays') || 'Monday - Friday'}:</Text>
                <Text style={styles.hoursTime}>8:00 AM - 5:00 PM</Text>
              </View>
              <View style={styles.hoursRow}>
                <Text style={styles.hoursDay}>{t('saturday') || 'Saturday'}:</Text>
                <Text style={styles.hoursTime}>9:00 AM - 1:00 PM</Text>
              </View>
              <View style={styles.hoursRow}>
                <Text style={styles.hoursDay}>{t('sunday') || 'Sunday'}:</Text>
                <Text style={styles.hoursTime}>Closed</Text>
              </View>
            </View>

            {/* Footer */}
            <View style={styles.footer}>
              <Text style={styles.copyright}>
                © 2024-2026 Digital Micro-Levy System
              </Text>
              <Text style={styles.copyright}>
                {t('all_rights_reserved') || 'All rights reserved.'}
              </Text>
            </View>
          </ScrollView>

          <TouchableOpacity style={styles.closeButtonFull} onPress={onClose}>
            <Text style={styles.closeButtonText}>{t('close') || 'Close'}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = {
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    backgroundColor: colors.white,
    borderRadius: 20,
    marginHorizontal: spacing.base,
    maxHeight: '85%',
    width: '90%',
    overflow: 'hidden',
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray200,
    backgroundColor: colors.white,
  },
  headerIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
  },
  modalTitle: {
    flex: 1,
    fontFamily: typography.fontFamily.semiBold,
    fontSize: typography.sizes.heading,
    color: colors.textPrimary,
  },
  closeButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  section: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray100,
  },
  sectionTitle: {
    fontFamily: typography.fontFamily.semiBold,
    fontSize: typography.sizes.body,
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  infoRow: {
    flexDirection: 'row',
    marginBottom: spacing.sm,
  },
  infoLabel: {
    fontFamily: typography.fontFamily.medium,
    fontSize: typography.sizes.small,
    color: colors.gray600,
    width: 100,
  },
  infoValue: {
    flex: 1,
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.sizes.small,
    color: colors.textPrimary,
  },
  descriptionText: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.sizes.small,
    color: colors.gray700,
    lineHeight: 20,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray100,
  },
  contactIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.primaryBg,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  contactContent: {
    flex: 1,
  },
  contactLabel: {
    fontFamily: typography.fontFamily.medium,
    fontSize: typography.sizes.caption,
    color: colors.gray500,
  },
  contactValue: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.sizes.small,
    color: colors.textPrimary,
  },
  hoursRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  hoursDay: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.sizes.small,
    color: colors.gray600,
  },
  hoursTime: {
    fontFamily: typography.fontFamily.medium,
    fontSize: typography.sizes.small,
    color: colors.textPrimary,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.lg,
  },
  copyright: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.sizes.caption,
    color: colors.gray500,
    textAlign: 'center',
  },
  closeButtonFull: {
    backgroundColor: colors.primary,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: spacing.radius.round,
    alignItems: 'center',
  },
  closeButtonText: {
    fontFamily: typography.fontFamily.semiBold,
    fontSize: typography.sizes.body,
    color: colors.white,
  },
};

export default AboutModal;