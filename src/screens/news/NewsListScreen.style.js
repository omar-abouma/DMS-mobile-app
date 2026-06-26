import { StyleSheet } from 'react-native';
import { colors } from '../../config/colors';
import { typography } from '../../config/typography';
import { spacing } from '../../config/spacing';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.gray100,
  },
  
  // BANNER SECTION - Same as PaymentHistoryScreen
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
  unreadContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.base,
    paddingVertical: spacing.sm,
    marginHorizontal: spacing.base,
    marginTop: spacing.md,
    borderRadius: spacing.radius.round,
    alignSelf: 'flex-start',
    gap: spacing.xs,
  },
  unreadText: {
    fontFamily: typography.fontFamily.medium,
    fontSize: typography.sizes.small,
    color: colors.white,
  },
  listContent: {
    padding: spacing.base,
    flexGrow: 1,
  },
  newsItem: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderRadius: spacing.radius.lg,
    marginBottom: spacing.md,
    overflow: 'hidden',
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  newsItemUnread: {
    backgroundColor: colors.primaryBg,
  },
  newsImage: {
    width: 100,
    height: 100,
  },
  newsImagePlaceholder: {
    width: 100,
    height: 100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  newsContent: {
    flex: 1,
    padding: spacing.md,
  },
  newsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  categoryBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: spacing.radius.round,
    gap: 4,
  },
  categoryText: {
    fontFamily: typography.fontFamily.medium,
    fontSize: typography.sizes.caption,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.primary,
  },
  newsTitle: {
    fontFamily: typography.fontFamily.semiBold,
    fontSize: typography.sizes.body,
    color: colors.textPrimary,
    marginBottom: 4,
  },
  newsSummary: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.sizes.small,
    color: colors.gray600,
    marginBottom: spacing.sm,
    lineHeight: 18,
  },
  newsFooter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  newsDate: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.sizes.caption,
    color: colors.gray500,
    marginLeft: 4,
  },
  viewIcon: {
    marginLeft: spacing.md,
  },
  newsViews: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.sizes.caption,
    color: colors.gray500,
    marginLeft: 4,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xxxl,
  },
  emptyTitle: {
    fontFamily: typography.fontFamily.semiBold,
    fontSize: typography.sizes.heading,
    color: colors.gray600,
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  emptyText: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.sizes.body,
    color: colors.gray500,
    textAlign: 'center',
    paddingHorizontal: spacing.xl,
  },
});