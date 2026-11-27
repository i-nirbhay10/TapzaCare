import React from 'react';
import { Animated, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PATIENT_PROFILE } from '../../config/environment';
import { DIMENSIONS } from '../../constants/dimensions';
import { useLocalization } from '../../localization';
import { useAppTheme } from '../../theme/ThemeProvider';
import { ConfigVariant, RemoteHeaderConfig } from '../../types/config.types';
import { getTimeOfDayPeriod } from '../../utils/dateUtils';
import { AppText } from '../common/AppText';
import { Icon } from '../common/Icon';

export interface HomeHeaderProps {
  scrollY: Animated.Value;
  headerConfig?: RemoteHeaderConfig;
  configVariant: ConfigVariant;
  onSwitchVariant: (variant: ConfigVariant) => void;
  onNotificationPress: () => void;
  onSettingsPress: () => void;
  activeReminderCount?: number;
}

export const HomeHeader: React.FC<HomeHeaderProps> = ({
  scrollY,
  headerConfig,
  configVariant,
  onSwitchVariant,
  onNotificationPress,
  onSettingsPress,
  activeReminderCount = 2,
}) => {
  const theme = useAppTheme();
  const insets = useSafeAreaInsets();
  const { t } = useLocalization();

  const period = getTimeOfDayPeriod();
  const defaultGreeting =
    period === 'morning'
      ? t.greetingMorning
      : period === 'afternoon'
        ? t.greetingAfternoon
        : t.greetingEvening;

  const greetingText = headerConfig?.greetingOverride || defaultGreeting;
  const patientName = headerConfig?.patientName || PATIENT_PROFILE.name;
  const brandTitle = headerConfig?.brandTitle || t.appName.toUpperCase();
  const locationLabel =
    headerConfig?.locationLabel || PATIENT_PROFILE.location;

  const extraRowOpacity = scrollY.interpolate({
    inputRange: [0, DIMENSIONS.headerScrollDistance],
    outputRange: [1, 0],
    extrapolate: 'clamp',
  });

  const extraRowTranslateY = scrollY.interpolate({
    inputRange: [0, DIMENSIONS.headerScrollDistance],
    outputRange: [0, -10],
    extrapolate: 'clamp',
  });

  const headerScale = scrollY.interpolate({
    inputRange: [0, DIMENSIONS.headerScrollDistance],
    outputRange: [1, 0.96],
    extrapolate: 'clamp',
  });

  const isEid = configVariant === 'eid';

  return (
    <View
      testID="home-sticky-header"
      style={[
        styles.container,
        theme.shadows.sm,
        {
          paddingTop: Math.max(insets.top, theme.spacing.xs),
          paddingHorizontal: theme.spacing.md,
          paddingBottom: theme.spacing.sm,
          backgroundColor: theme.colors.surface,
          borderBottomColor: theme.colors.border,
        },
      ]}>
      {/* Primary Always-Visible Compact Row */}
      <View style={styles.topRow}>
        <Animated.View
          style={[
            styles.brandAndName,
            { transform: [{ scale: headerScale }] },
          ]}>
          <View style={styles.greetingRow}>
            <View
              style={[
                styles.brandDot,
                {
                  backgroundColor: theme.colors.primary,
                  borderRadius: theme.borderRadius.pill,
                },
              ]}
            />
            <AppText
              variant="label"
              color="primary"
              weight="700"
              numberOfLines={1}
              style={{ marginLeft: 6 }}>
              {brandTitle}
            </AppText>
          </View>

          <AppText variant="h2" numberOfLines={1}>
            {greetingText}, {patientName}
          </AppText>
        </Animated.View>

        <View style={styles.actionsRow}>
          {/* Runtime Normal Day <-> Eid Theme Switcher Pill */}
          <Pressable
            testID="header-theme-switcher"
            onPress={() => onSwitchVariant(isEid ? 'normal' : 'eid')}
            accessibilityRole="switch"
            accessibilityState={{ checked: isEid }}
            accessibilityLabel="Switch between Normal Day and Eid Festival theme"
            style={[
              styles.themeTogglePill,
              {
                minHeight: 40,
                paddingHorizontal: theme.spacing.sm,
                borderRadius: theme.borderRadius.pill,
                backgroundColor: isEid
                  ? theme.colors.primary
                  : theme.colors.surfaceSubtle,
                borderColor: theme.colors.primary,
                marginRight: theme.spacing.xs,
              },
            ]}>
            <Icon
              name={isEid ? 'sparkles' : 'sun'}
              size={15}
              color={
                isEid ? theme.colors.accentLight : theme.colors.primary
              }
            />
            <AppText
              variant="caption"
              color={isEid ? 'textInverse' : 'primary'}
              weight="700"
              style={{ marginLeft: 4 }}>
              {isEid ? 'Eid Mode' : 'Normal'}
            </AppText>
          </Pressable>

          <Pressable
            testID="header-settings-button"
            onPress={onSettingsPress}
            accessibilityRole="button"
            accessibilityLabel={t.settings.screenTitle}
            style={[
              styles.iconButton,
              {
                minWidth: 44,
                minHeight: 44,
                borderRadius: theme.borderRadius.md,
                backgroundColor: theme.colors.surfaceSubtle,
                marginRight: theme.spacing.xxs,
              },
            ]}>
            <Icon name="settings" size={19} color={theme.colors.primary} />
          </Pressable>

          <Pressable
            testID="header-notification-button"
            onPress={onNotificationPress}
            accessibilityRole="button"
            accessibilityLabel="Medicine reminders and notifications"
            style={[
              styles.iconButton,
              {
                minWidth: 44,
                minHeight: 44,
                borderRadius: theme.borderRadius.md,
                backgroundColor: theme.colors.surfaceSubtle,
              },
            ]}>
            <Icon name="bell" size={19} color={theme.colors.textPrimary} />
            {activeReminderCount > 0 ? (
              <View
                style={[
                  styles.badgeDot,
                  {
                    backgroundColor: theme.colors.accent,
                    borderRadius: theme.borderRadius.pill,
                  },
                ]}>
                <AppText variant="caption" color="textInverse" weight="700">
                  {activeReminderCount}
                </AppText>
              </View>
            ) : null}
          </Pressable>
        </View>
      </View>

      {/* Collapsible Location & Announcement Sub-Bar */}
      <Animated.View
        style={[
          styles.locationSubBar,
          {
            marginTop: theme.spacing.xs,
            opacity: extraRowOpacity,
            transform: [{ translateY: extraRowTranslateY }],
          },
        ]}>
        <Icon name="location" size={14} color={theme.colors.primary} />
        <AppText
          variant="bodySmall"
          color="textSecondary"
          numberOfLines={1}
          style={{ marginLeft: 4, flex: 1 }}>
          <AppText variant="bodySmall" color="textPrimary" weight="600">
            {locationLabel}
          </AppText>
          {headerConfig?.announcementText
            ? ` • ${headerConfig.announcementText}`
            : ''}
        </AppText>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderBottomWidth: 1,
    zIndex: 10,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brandAndName: {
    flex: 1,
    paddingRight: 8,
  },
  greetingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
  },
  brandDot: {
    width: 8,
    height: 8,
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  themeTogglePill: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
  },
  iconButton: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeDot: {
    position: 'absolute',
    top: 5,
    right: 5,
    minWidth: 17,
    height: 17,
    paddingHorizontal: 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  locationSubBar: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
