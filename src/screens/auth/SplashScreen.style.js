import { StyleSheet, Dimensions } from 'react-native';
import { colors } from '../../config/colors';

const { width } = Dimensions.get('window');

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoContainer: {
    width: 200,
    height: 200,
    backgroundColor: colors.white,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  logo: {
    width: 180,
    height: 180,
  },
  titleContainer: {
    alignItems: 'center',
    marginBottom: 8,
  },
  title: {
    fontFamily: 'Inter-Bold',
    fontSize: 28,
    color: colors.secondary,
    textAlign: 'center',
  },
  titleHighlight: {
    fontFamily: 'Inter-Bold',
    fontSize: 28,
    color: colors.secondary,
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    color: colors.gray200,
    textAlign: 'center',
    marginBottom: 32,
  },
  progressContainer: {
    width: width - 64,
    height: 4,
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderRadius: 4,
    overflow: 'hidden',
    marginTop: 32,
  },
  progressBar: {
    height: 4,
    backgroundColor: colors.secondary,
    borderRadius: 4,
  },
  versionText: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: colors.gray400,
    position: 'absolute',
    bottom: 24,
  },
});