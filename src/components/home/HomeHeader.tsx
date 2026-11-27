import React from 'react';
import { Animated, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PATIENT_PROFILE } from '../../config/environment';
import { DIMENSIONS } from '../../constants/dimensions';
import { useLocalization } from '../../localization';
import { useAppTheme } from '../../theme/ThemeProvider';
import { getTimeOfDayPeriod } from '../../utils/dateUtils';
import { AppText } from '../common/AppText';
import { Icon } from '../common/Icon';

export interface HomeHeaderProps {
  scrollY: Animated.Value;
  onNotificationPress: () => void;
  onSettingsPress: () => void;
  activeReminderCount?: number;
}

export const HomeHeader: React.FC<HomeHeaderProps> = ({
  scrollY,
  onNotificationPress,
  onSettingsPress,
  activeReminderCount = 2,
}) => {
  const theme = useAppTheme();
  const insets = useSafeAreaInsets();
  const { t } = useLocalization();

  const period = getTimeOfDayPeriod();
  const greetingText =
    period === 'morning'
      ? t.greetingMorning
      : period === 'afternoon'
        ? t.greetingAfternoon
        : t.greetingEvening;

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
        <View style={styles.brandAndName}>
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
              style={{ marginLeft: 6 }}>
              {t.appName.toUpperCase()}
            </AppText>
            {theme.isFestival && theme.festivalInfo ? (
              <View
                style={[
                  styles.festiveTag,
                  {
                    backgroundColor: theme.colors.accentLight,
                    borderRadius: theme.borderRadius.pill,
                    marginLeft: theme.spacing.xs,
                    paddingHorizontal: 8,
                    paddingVertical: 1,
                  },
                ]}>
                <AppText variant="caption" color="accent" weight="700">
                  {theme.festivalInfo.name}
                </AppText>
              </View>
            ) : null}
          </View>

          <AppText variant="h2" numberOfLines={1}>
            {greetingText}, {PATIENT_PROFILE.name}
          </AppText>
        </View>

        <View style={styles.actionsRow}>
          <Pressable
            testID="header-settings-button"
            onPress={onSettingsPress}
            accessibilityRole="button"
            accessibilityLabel={t.settings.screenTitle}
            style={[
              styles.iconButton,
              {
                minWidth: theme.dimensions.minTouchTarget,
                minHeight: theme.dimensions.minTouchTarget,
                borderRadius: theme.borderRadius.md,
                backgroundColor: theme.colors.surfaceSubtle,
                marginRight: theme.spacing.xs,
              },
            ]}>
            <Icon name="settings" size={20} color={theme.colors.primary} />
          </Pressable>

          <Pressable
            testID="header-notification-button"
            onPress={onNotificationPress}
            accessibilityRole="button"
            accessibilityLabel="Medicine reminders and notifications"
            style={[
              styles.iconButton,
              {
                minWidth: theme.dimensions.minTouchTarget,
                minHeight: theme.dimensions.minTouchTarget,
                borderRadius: theme.borderRadius.md,
                backgroundColor: theme.colors.surfaceSubtle,
              },
            ]}>
            <Icon name="bell" size={20} color={theme.colors.textPrimary} />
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

      {/* Collapsible Location & Clinic Sub-Bar */}
      <Animated.View
        style={[
          styles.locationSubBar,
          {
            marginTop: theme.spacing.xs,
            opacity: extraRowOpacity,
            transform: [{ translateY: extraRowTranslateY }],
          },
        ]}>
        <Icon name="location" size={15} color={theme.colors.primary} />
        <AppText
          variant="bodySmall"
          color="textSecondary"
          numberOfLines={1}
          style={{ marginLeft: 4, flex: 1 }}>
          {t.locationPrefix}:{' '}
          <AppText variant="bodySmall" color="textPrimary" weight="600">
            {PATIENT_PROFILE.location}
          </AppText>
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
  festiveTag: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconButton: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeDot: {
    position: 'absolute',
    top: 6,
    right: 6,
    minWidth: 18,
    height: 18,
    paddingHorizontal: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  locationSubBar: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
