import React from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
} from 'react-native';
import { useAppTheme } from '../../theme/ThemeProvider';
import { AppText } from './AppText';
import { Icon, IconName } from './Icon';

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'accent'
  | 'outline'
  | 'ghost';

export type ButtonSize = 'md' | 'lg' | 'sm';

export interface AppButtonProps {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  disabled?: boolean;
  leftIcon?: IconName;
  rightIcon?: IconName;
  fullWidth?: boolean;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  testID?: string;
  style?: StyleProp<ViewStyle>;
}

export const AppButton: React.FC<AppButtonProps> = ({
  label,
  onPress,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  leftIcon,
  rightIcon,
  fullWidth = false,
  accessibilityLabel,
  accessibilityHint,
  testID,
  style,
}) => {
  const theme = useAppTheme();
  const isDisabled = disabled || loading;

  const getBackgroundColor = (pressed: boolean): string => {
    if (isDisabled && variant !== 'outline' && variant !== 'ghost') {
      return theme.colors.borderStrong;
    }
    switch (variant) {
      case 'primary':
        return pressed ? theme.colors.primaryDark : theme.colors.primary;
      case 'secondary':
        return pressed ? theme.colors.primary : theme.colors.secondary;
      case 'accent':
        return theme.colors.accent;
      case 'outline':
      case 'ghost':
        return pressed ? theme.colors.surfaceSubtle : 'transparent';
    }
  };

  const getTextColor = (): string => {
    if (isDisabled) {
      return variant === 'outline' || variant === 'ghost'
        ? theme.colors.textMuted
        : theme.colors.textInverse;
    }
    if (variant === 'outline' || variant === 'ghost') {
      return theme.colors.primary;
    }
    return theme.colors.textInverse;
  };

  const minHeight = size === 'lg' ? 40 : size === 'sm' ? 32 : 36;

  const paddingHorizontal =
    size === 'lg'
      ? theme.spacing.lg
      : size === 'sm'
        ? theme.spacing.sm
        : theme.spacing.md;

  const iconSize = size === 'sm' ? 13 : 15;
  const textColor = getTextColor();

  return (
    <Pressable
      testID={testID}
      onPress={onPress}
      disabled={isDisabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      style={({ pressed }) => [
        styles.base,
        {
          minHeight,
          paddingHorizontal,
          borderRadius: theme.borderRadius.md,
          backgroundColor: getBackgroundColor(pressed),
          borderWidth: variant === 'outline' ? 1 : 0,
          borderColor:
            variant === 'outline'
              ? isDisabled
                ? theme.colors.border
                : theme.colors.primary
              : 'transparent',
          opacity: pressed && !isDisabled ? 0.9 : 1,
        },
        fullWidth && styles.fullWidth,
        style,
      ]}>
      {loading ? (
        <View style={styles.contentRow}>
          <ActivityIndicator size="small" color={textColor} />
          <AppText
            variant="button"
            color={textColor}
            style={{ marginLeft: theme.spacing.xs }}>
            {label}
          </AppText>
        </View>
      ) : (
        <View style={styles.contentRow}>
          {leftIcon ? (
            <Icon
              name={leftIcon}
              size={iconSize}
              color={textColor}
              style={{ marginRight: theme.spacing.xs }}
            />
          ) : null}
          <AppText
            variant={size === 'sm' ? 'label' : 'button'}
            color={textColor}>
            {label}
          </AppText>
          {rightIcon ? (
            <Icon
              name={rightIcon}
              size={iconSize}
              color={textColor}
              style={{ marginLeft: theme.spacing.xxs }}
            />
          ) : null}
        </View>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  fullWidth: {
    width: '100%',
  },
  contentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
