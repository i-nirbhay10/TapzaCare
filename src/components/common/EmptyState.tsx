import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useAppTheme } from '../../theme/ThemeProvider';
import { AppButton } from './AppButton';
import { AppText } from './AppText';
import { Icon, IconName } from './Icon';

export interface EmptyStateProps {
  title: string;
  message: string;
  icon?: IconName;
  actionLabel?: string;
  onActionPress?: () => void;
  testID?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  message,
  icon = 'stethoscope',
  actionLabel,
  onActionPress,
  testID = 'empty-state',
}) => {
  const theme = useAppTheme();

  return (
    <View
      testID={testID}
      style={[
        styles.container,
        {
          padding: theme.spacing.xl,
          margin: theme.spacing.md,
          borderRadius: theme.borderRadius.lg,
          backgroundColor: theme.colors.surface,
          borderColor: theme.colors.border,
        },
      ]}>
      <View
        style={[
          styles.iconCircle,
          {
            backgroundColor: theme.colors.surfaceSubtle,
            borderRadius: theme.borderRadius.pill,
            marginBottom: theme.spacing.md,
          },
        ]}>
        <Icon name={icon} size={28} color={theme.colors.primary} />
      </View>

      <AppText variant="h3" align="center">
        {title}
      </AppText>

      <AppText
        variant="body"
        color="textSecondary"
        align="center"
        style={{
          marginTop: theme.spacing.xs,
          marginBottom:
            actionLabel && onActionPress ? theme.spacing.lg : 0,
        }}>
        {message}
      </AppText>

      {actionLabel && onActionPress ? (
        <AppButton
          label={actionLabel}
          onPress={onActionPress}
          variant="outline"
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
    width: 60,
    height: 60,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
