import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useLocalization } from '../../localization';
import { useAppTheme } from '../../theme/ThemeProvider';
import { AppText } from './AppText';
import { Icon } from './Icon';

export interface OfflineBannerProps {
  visible: boolean;
  message?: string;
  onRetry?: () => void;
}

export const OfflineBanner: React.FC<OfflineBannerProps> = ({
  visible,
  message,
  onRetry,
}) => {
  const theme = useAppTheme();
  const { t } = useLocalization();

  if (!visible) {
    return null;
  }

  return (
    <View
      testID="offline-banner"
      accessibilityRole="alert"
      style={[
        styles.banner,
        {
          backgroundColor: theme.colors.warningBackground,
          borderBottomColor: theme.colors.warning,
          paddingHorizontal: theme.spacing.md,
          paddingVertical: theme.spacing.xs,
        },
      ]}>
      <Icon name="wifi-off" size={18} color={theme.colors.warning} />
      <AppText
        variant="bodySmall"
        color="warning"
        weight="600"
        style={[styles.text, { marginHorizontal: theme.spacing.xs }]}>
        {message ?? t.offlineBanner}
      </AppText>
      {onRetry ? (
        <Pressable
          onPress={onRetry}
          accessibilityRole="button"
          accessibilityLabel={t.retry}
          style={[
            styles.retryPill,
            {
              backgroundColor: theme.colors.surface,
              borderRadius: theme.borderRadius.pill,
              paddingHorizontal: theme.spacing.sm,
              paddingVertical: theme.spacing.xxs,
            },
          ]}>
          <AppText variant="caption" color="warning" weight="700">
            {t.retry}
          </AppText>
        </Pressable>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
  },
  text: {
    flex: 1,
  },
  retryPill: {
    minHeight: 32,
    justifyContent: 'center',
  },
});
