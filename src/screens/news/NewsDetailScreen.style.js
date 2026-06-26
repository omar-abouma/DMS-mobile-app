import { StyleSheet, Dimensions } from 'react-native';
import { colors } from '../../config/colors';
import { typography } from '../../config/typography';
import { spacing } from '../../config/spacing';

const { width } = Dimensions.get('window');

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.gray100,
  },
  scrollContent: {
    flexGrow: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.white,
  },
  loadingText: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.sizes.body,
    color: colors.gray600,
    marginTop: spacing.md,
  },
  heroImage: {
    width: width,
    height: 220,
  },
  heroPlaceholder: {
    width: width,
    height: 200,
    alignItems: 'center',
    justifyContent: 'center',
  },
  contentContainer: {
    padding: spacing.lg,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  categoryBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: spacing.radius.round,
    gap: 6,
  },
  categoryText: {
    fontFamily: typography.fontFamily.medium,
    fontSize: typography.sizes.caption,
  },
  dateText: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.sizes.caption,
    color: colors.gray500,
  },
  title: {
    fontFamily: typography.fontFamily.bold,
    fontSize: typography.sizes.title,
    color: colors.textPrimary,
    marginBottom: spacing.md,
    lineHeight: 32,
  },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  authorText: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.sizes.small,
    color: colors.gray600,
    marginLeft: 4,
  },
  viewIcon: {
    marginLeft: spacing.md,
  },
  viewsText: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.sizes.small,
    color: colors.gray600,
    marginLeft: 4,
  },
  summaryBox: {
    backgroundColor: colors.primaryBg,
    padding: spacing.md,
    borderRadius: spacing.radius.md,
    marginBottom: spacing.lg,
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
  },
  summaryText: {
    fontFamily: typography.fontFamily.medium,
    fontSize: typography.sizes.body,
    color: colors.primary,
    lineHeight: 22,
  },
  contentText: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.sizes.body,
    color: colors.gray700,
    lineHeight: 24,
    marginBottom: spacing.xl,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.md,
    marginTop: spacing.md,
    marginBottom: spacing.xl,
  },
  actionButton: {
    flex: 1,
  },
});