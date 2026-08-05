// src/screens/appeal/AppealSubmitScreen.style.js - FINAL VERSION

import { StyleSheet } from 'react-native';
import { colors } from '../../config/colors';
import { typography } from '../../config/typography';
import { spacing } from '../../config/spacing';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.gray100,
  },

  bannerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primaryBg,
    paddingHorizontal: spacing.base,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.primaryLight,
    marginBottom: spacing.sm,
  },
  bannerIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  bannerContent: {
    flex: 1,
  },
  bannerTitle: {
    fontFamily: typography.fontFamily.semiBold,
    fontSize: typography.sizes.heading,
    color: colors.primary,
    marginBottom: 2,
    textDecorationLine: 'none',
  },
  bannerSubtitle: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.sizes.small,
    color: colors.gray600,
    textDecorationLine: 'none',
  },

  scrollContent: {
    padding: spacing.base,
    paddingBottom: spacing.xxxl,
  },

  infoCard: {
    flexDirection: 'row',
    backgroundColor: colors.infoBg,
    padding: spacing.md,
    borderRadius: spacing.radius.lg,
    marginBottom: spacing.xl,
    gap: spacing.sm,
    alignItems: 'flex-start',
  },
  infoText: {
    flex: 1,
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.sizes.small,
    color: colors.gray600,
    lineHeight: 20,
  },

  dropdownContainer: {
    marginBottom: spacing.md,
    position: 'relative',
    zIndex: 1,
  },
  label: {
    fontFamily: typography.fontFamily.medium,
    fontSize: typography.sizes.small,
    color: colors.gray700,
    marginBottom: spacing.xs,
  },
  required: {
    color: colors.error,
  },
  optional: {
    color: colors.gray500,
  },
  dropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: colors.gray300,
    borderRadius: spacing.radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    backgroundColor: colors.white,
  },
  dropdownError: {
    borderColor: colors.error,
  },
  dropdownText: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.sizes.body,
    color: colors.textPrimary,
  },
  dropdownPlaceholder: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.sizes.body,
    color: colors.gray400,
  },
  dropdownList: {
    position: 'absolute',
    top: 80,
    left: 0,
    right: 0,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.gray300,
    borderRadius: spacing.radius.md,
    zIndex: 1000,
    elevation: 5,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  dropdownScrollContainer: {
    maxHeight: 200,
  },
  dropdownItem: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray100,
  },
  dropdownItemText: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.sizes.body,
    color: colors.textPrimary,
  },
  errorText: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.sizes.caption,
    color: colors.error,
    marginTop: spacing.xs,
  },

  affectedDaysSection: {
    marginTop: spacing.sm,
    marginBottom: spacing.md,
  },
  addDateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    gap: spacing.sm,
  },
  addDateText: {
    fontFamily: typography.fontFamily.medium,
    fontSize: typography.sizes.body,
    color: colors.primary,
  },
  daysContainer: {
    marginTop: spacing.sm,
    marginBottom: spacing.xs,
  },
  daysList: {
    paddingVertical: spacing.xs,
    gap: spacing.sm,
  },
  dayChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: spacing.radius.lg,
    marginRight: spacing.sm,
  },
  dayChipText: {
    fontFamily: typography.fontFamily.medium,
    fontSize: typography.sizes.caption,
    color: colors.white,
    marginRight: spacing.xs,
  },
  dayChipRemove: {
    marginLeft: spacing.xs,
  },

  datePickerModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  datePickerModalContainer: {
    backgroundColor: colors.white,
    borderRadius: spacing.radius.lg,
    padding: spacing.lg,
    width: '90%',
    maxWidth: 400,
  },
  datePickerModalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  datePickerModalTitle: {
    fontFamily: typography.fontFamily.semiBold,
    fontSize: typography.sizes.heading,
    color: colors.textPrimary,
  },
  datePickerModalActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  datePickerModalButton: {
    minWidth: 80,
  },
  datePickerIOS: {
    height: 200,
  },

  evidenceSection: {
    marginTop: spacing.md,
  },
  uploadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.gray300,
    borderStyle: 'dashed',
    borderRadius: spacing.radius.md,
    padding: spacing.lg,
    backgroundColor: colors.white,
    gap: spacing.sm,
    marginTop: spacing.xs,
  },
  uploadButtonError: {
    borderColor: colors.error,
  },
  uploadText: {
    fontFamily: typography.fontFamily.medium,
    fontSize: typography.sizes.body,
    color: colors.primary,
  },
  uploadHint: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.sizes.caption,
    color: colors.gray500,
    marginTop: spacing.xs,
  },
  evidencePreview: {
    marginTop: spacing.md,
    alignItems: 'center',
    position: 'relative',
  },
  evidenceImage: {
    width: 150,
    height: 150,
    borderRadius: spacing.radius.md,
  },
  evidenceFilePlaceholder: {
    width: 150,
    height: 150,
    borderRadius: spacing.radius.md,
    backgroundColor: colors.gray100,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.gray300,
    borderStyle: 'dashed',
  },
  evidenceFileName: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.sizes.caption,
    color: colors.gray600,
    marginTop: spacing.xs,
    maxWidth: 120,
  },
  removeEvidence: {
    position: 'absolute',
    top: -8,
    right: -8,
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 2,
  },

  submitButton: {
    marginTop: spacing.xl,
  },
});