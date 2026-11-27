import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppTheme } from '../../theme/ThemeProvider';
import { AppText } from './AppText';
import { Icon, IconName } from './Icon';

export interface AppHeaderProps {
  title: string;
  subtitle?: string;
  onBackPress?: () => void;
  rightIcon?: IconName;
  onRightPress?: () => void;
  rightAccessibilityLabel?: string;
}

export const AppHeader: React.FC<AppHeaderProps> = ({
  title,
  subtitle,
  onBackPress,
  rightIcon,
  onRightPress,
  rightAccessibilityLabel,
}) => {
  const theme = useAppTheme();
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.container,
        {
          paddingTop: Math.max(insets.top, theme.spacing.sm),
          paddingBottom: theme.spacing.sm,
          paddingHorizontal: theme.spacing.md,
          backgroundColor: theme.colors.surface,
          borderBottomColor: theme.colors.border,
        },
      ]}>
      <View style={styles.row}>
        {onBackPress ? (
          <Pressable
            onPress={onBackPress}
            accessibilityRole="button"
            accessibilityLabel="Go back"
            style={[
              styles.iconButton,
              {
                minWidth: theme.dimensions.minTouchTarget,
                minHeight: theme.dimensions.minTouchTarget,
                borderRadius: theme.borderRadius.sm,
                backgroundColor: theme.colors.surfaceSubtle,
                marginRight: theme.spacing.sm,
              },
            ]}>
            <Icon
              name="chevron-left"
              size={22}
              color={theme.colors.textPrimary}
            />
          </Pressable>
        ) : null}

        <View style={styles.titleBlock}>
          <AppText variant="h2" numberOfLines={1}>
            {title}
          </AppText>
          {subtitle ? (
            <AppText
              variant="bodySmall"
              color="textSecondary"
              numberOfLines={1}>
              {subtitle}
            </AppText>
          ) : null}
        </View>

        {rightIcon && onRightPress ? (
          <Pressable
            onPress={onRightPress}
            accessibilityRole="button"
            accessibilityLabel={rightAccessibilityLabel ?? rightIcon}
            style={[
              styles.iconButton,
              {
                minWidth: theme.dimensions.minTouchTarget,
                minHeight: theme.dimensions.minTouchTarget,
                borderRadius: theme.borderRadius.sm,
                backgroundColor: theme.colors.surfaceSubtle,
                marginLeft: theme.spacing.sm,
              },
            ]}>
            <Icon name={rightIcon} size={20} color={theme.colors.primary} />
          </Pressable>
        ) : null}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderBottomWidth: 1,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconButton: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleBlock: {
    flex: 1,
    justifyContent: 'center',
  },
});
