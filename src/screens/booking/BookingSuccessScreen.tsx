import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useEffect, useRef } from 'react';
import { Animated, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Circle, Path } from 'react-native-svg';
import { AppButton } from '../../components/common/AppButton';
import { AppText } from '../../components/common/AppText';
import { Icon } from '../../components/common/Icon';
import { useLocalization } from '../../localization';
import { useAppTheme } from '../../theme/ThemeProvider';
import { RootStackParamList } from '../../types/navigation.types';
import { formatReadableDate } from '../../utils/dateUtils';
import { formatInr } from '../../utils/formatters';

type Props = NativeStackScreenProps<RootStackParamList, 'BookingSuccess'>;

export const BookingSuccessScreen: React.FC<Props> = ({
  navigation,
  route,
}) => {
  const { booking } = route.params;
  const theme = useAppTheme();
  const insets = useSafeAreaInsets();
  const { t } = useLocalization();

  const scaleAnim = useRef(new Animated.Value(0.3)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 1,
        damping: 12,
        stiffness: 160,
        useNativeDriver: true,
      }),
      Animated.timing(opacityAnim, {
        toValue: 1,
        duration: 280,
        useNativeDriver: true,
      }),
    ]).start();
  }, [scaleAnim, opacityAnim]);

  const handleBackHome = () => {
    navigation.navigate('MainTabs', { initialTab: 'home' });
  };

  return (
    <View
      testID="booking-success-screen"
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.background,
          paddingTop: Math.max(insets.top, theme.spacing.lg),
          paddingBottom: Math.max(insets.bottom, theme.spacing.lg),
        },
      ]}>
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          { padding: theme.spacing.lg },
        ]}>
        {/* Animated Checkmark Graphic */}
        <Animated.View
          testID="animated-success-checkmark"
          style={[
            styles.checkBadge,
            {
              opacity: opacityAnim,
              transform: [{ scale: scaleAnim }],
              marginBottom: theme.spacing.lg,
            },
          ]}>
          <Svg width={104} height={104} viewBox="0 0 104 104">
            <Circle
              cx="52"
              cy="52"
              r="50"
              fill={theme.colors.successBackground}
            />
            <Circle cx="52" cy="52" r="38" fill={theme.colors.success} />
            <Path
              d="M36 53L47 64L69 41"
              stroke="#FFFFFF"
              strokeWidth={6}
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </Svg>
        </Animated.View>

        <AppText variant="display" align="center">
          {t.booking.successTitle}
        </AppText>
        <AppText
          variant="body"
          color="textSecondary"
          align="center"
          style={{ marginTop: theme.spacing.xs }}>
          {t.booking.successSubtitle}
        </AppText>

        {/* Appointment Receipt Card */}
        <View
          style={[
            styles.receiptCard,
            theme.shadows.md,
            {
              backgroundColor: theme.colors.surface,
              borderRadius: theme.borderRadius.xl,
              borderColor: theme.colors.border,
              padding: theme.spacing.lg,
              marginTop: theme.spacing.xl,
            },
          ]}>
          <View
            style={[
              styles.bookingIdBadge,
              {
                backgroundColor: theme.colors.surfaceSubtle,
                borderRadius: theme.borderRadius.sm,
                paddingHorizontal: theme.spacing.md,
                paddingVertical: theme.spacing.xs,
                marginBottom: theme.spacing.md,
              },
            ]}>
            <AppText variant="label" color="primary" weight="700">
              {t.booking.bookingIdLabel}: {booking.bookingId}
            </AppText>
          </View>

          <AppText variant="h1">{booking.doctorName}</AppText>
          <AppText
            variant="subtitle"
            color="primary"
            style={{ marginTop: 2 }}>
            {booking.specialty}
          </AppText>

          <View
            style={[
              styles.divider,
              {
                backgroundColor: theme.colors.border,
                marginVertical: theme.spacing.md,
              },
            ]}
          />

          <View style={{ gap: theme.spacing.md }}>
            <View style={styles.infoRow}>
              <Icon name="calendar" size={20} color={theme.colors.primary} />
              <View style={{ marginLeft: theme.spacing.sm, flex: 1 }}>
                <AppText variant="caption" color="textSecondary">
                  {t.booking.dateTimeLabel}
                </AppText>
                <AppText variant="subtitle">
                  {formatReadableDate(booking.date)} at {booking.time}
                </AppText>
              </View>
            </View>

            <View style={styles.infoRow}>
              <Icon name="location" size={20} color={theme.colors.primary} />
              <View style={{ marginLeft: theme.spacing.sm, flex: 1 }}>
                <AppText variant="caption" color="textSecondary">
                  {t.booking.clinicLabel}
                </AppText>
                <AppText variant="subtitle">{booking.clinicName}</AppText>
                <AppText variant="bodySmall" color="textSecondary">
                  {booking.clinicAddress}
                </AppText>
              </View>
            </View>

            <View style={styles.infoRow}>
              <Icon name="shield" size={20} color={theme.colors.primary} />
              <View style={{ marginLeft: theme.spacing.sm, flex: 1 }}>
                <AppText variant="caption" color="textSecondary">
                  {t.booking.feeLabel}
                </AppText>
                <AppText variant="h2" color="primary">
                  {formatInr(booking.consultationFee)}
                </AppText>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>

      <View style={{ paddingHorizontal: theme.spacing.lg }}>
        <AppButton
          label={t.backToHome}
          onPress={handleBackHome}
          variant="primary"
          size="lg"
          leftIcon="home"
          fullWidth
          testID="back-to-home-button"
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    alignItems: 'center',
  },
  checkBadge: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  receiptCard: {
    width: '100%',
    borderWidth: 1,
  },
  bookingIdBadge: {
    alignSelf: 'flex-start',
  },
  divider: {
    height: 1,
    width: '100%',
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
});
