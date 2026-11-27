import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useLocalization } from '../../localization';
import { useAppTheme } from '../../theme/ThemeProvider';
import { AppButton } from './AppButton';
import { AppText } from './AppText';
import { Icon, IconName } from './Icon';

export interface ErrorStateProps {
  title: string;
  message: string;
  onRetry?: () => void;
  retryLabel?: string;
  icon?: IconName;
  compact?: boolean;
  testID?: string;
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  title,
  message,
  onRetry,
  retryLabel,
  icon = 'alert',
  compact = false,
  testID = 'error-state',
}) => {
  const theme = useAppTheme();
  const { t } = useLocalization();

  return (
    <View
      testID={testID}
      accessibilityRole="alert"
      style={[
        styles.container,
        {
          padding: compact ? theme.spacing.md : theme.spacing.xl,
          margin: compact ? 0 : theme.spacing.md,
          borderRadius: theme.borderRadius.lg,
          backgroundColor: theme.colors.errorBackground,
          borderColor: theme.colors.error,
        },
      ]}>
      <View
        style={[
          styles.iconCircle,
          {
            backgroundColor: theme.colors.surface,
            borderRadius: theme.borderRadius.pill,
            marginBottom: theme.spacing.xs,
          },
        ]}>
        <Icon name={icon} size={20} color={theme.colors.error} />
      </View>

      <AppText variant="h3" color="error" align="center">
        {title}
      </AppText>

      <AppText
        variant="bodySmall"
        color="textPrimary"
        align="center"
        style={{
          marginTop: 4,
          marginBottom: onRetry ? theme.spacing.sm : 0,
        }}>
        {message}
      </AppText>

      {onRetry ? (
        <AppButton
          label={retryLabel ?? t.retry}
          onPress={onRetry}
          variant="primary"
          size="sm"
          leftIcon="refresh"
          testID={`${testID}-retry-button`}
        />
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  iconCircle: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
