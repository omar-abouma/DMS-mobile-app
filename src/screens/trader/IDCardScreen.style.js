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
    paddingBottom: spacing.xxl,
  },
  
  bannerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primaryBg,
    paddingHorizontal: spacing.base,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.primaryLight,
    marginBottom: spacing.md,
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
  },
  bannerSubtitle: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.sizes.small,
    color: colors.gray600,
  },
  
  cardWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: spacing.md,
  },
  
  cardShotContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  cardContainer: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  card: {
    position: 'absolute',
    borderRadius: spacing.radius.lg,
    overflow: 'hidden',
    backfaceVisibility: 'hidden',
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  
  cardBack: {
    position: 'absolute',
  },
  
  flipButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.sm,
    borderRadius: spacing.radius.round,
    alignSelf: 'center',
    marginTop: spacing.lg,
    marginBottom: spacing.md,
    gap: spacing.sm,
  },
  
  flipButtonText: {
    fontFamily: typography.fontFamily.medium,
    fontSize: typography.sizes.body,
    color: colors.white,
  },
  
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.xl,
    marginTop: spacing.md,
    marginBottom: spacing.xl,
  },
  
  actionButton: {
    alignItems: 'center',
    padding: spacing.md,
    backgroundColor: colors.white,
    borderRadius: spacing.radius.lg,
    minWidth: 100,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  
  actionButtonDisabled: {
    opacity: 0.6,
  },
  
  actionButtonText: {
    fontFamily: typography.fontFamily.medium,
    fontSize: typography.sizes.small,
    color: colors.primary,
    marginTop: spacing.xs,
  },
  
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white,
  },
  
  loadingText: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.sizes.body,
    color: colors.gray500,
    marginTop: spacing.md,
  },
  
  retryButton: {
    marginTop: spacing.xl,
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    borderRadius: spacing.radius.lg,
  },
  
  retryButtonText: {
    fontFamily: typography.fontFamily.semiBold,
    fontSize: typography.sizes.body,
    color: colors.white,
  },
  
  cardImage: {
    borderRadius: spacing.radius.lg,
  },
  
  placeholderCard: {
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: spacing.radius.lg,
  },
  
  placeholderText: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.sizes.small,
    color: colors.gray500,
    marginTop: spacing.sm,
  },
});