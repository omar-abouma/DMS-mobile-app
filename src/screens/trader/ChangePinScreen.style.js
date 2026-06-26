import { StyleSheet } from 'react-native';
import { colors } from '../../config/colors';
import { typography } from '../../config/typography';
import { spacing } from '../../config/spacing';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.gray100,
  },
  scrollContent: {
    padding: spacing.base,
    paddingBottom: spacing.xxxl,
  },
  infoCard: {
    backgroundColor: colors.infoBg,
    borderRadius: spacing.radius.lg,
    padding: spacing.xl,
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  infoTitle: {
    fontFamily: typography.fontFamily.semiBold,
    fontSize: typography.sizes.heading,
    color: colors.primary,
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  infoText: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.sizes.small,
    color: colors.gray600,
    textAlign: 'center',
    lineHeight: 20,
  },
  formContainer: {
    backgroundColor: colors.white,
    borderRadius: spacing.radius.lg,
    padding: spacing.lg,
  },
  changeButton: {
    marginTop: spacing.lg,
  },
});