import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { AppButton } from '../../components/common/AppButton';
import { AppHeader } from '../../components/common/AppHeader';
import { AppText } from '../../components/common/AppText';
import { EmptyState } from '../../components/common/EmptyState';
import { ErrorState } from '../../components/common/ErrorState';
import { Icon } from '../../components/common/Icon';
import { DoctorListSkeleton } from '../../components/common/Skeleton';
import { useBookingsList } from '../../hooks/useBooking';
import { useLocalization } from '../../localization';
import { useAppTheme } from '../../theme/ThemeProvider';
import { BookingRecord } from '../../types/booking.types';
import { RootStackParamList } from '../../types/navigation.types';
import { formatReadableDate } from '../../utils/dateUtils';
import { formatInr } from '../../utils/formatters';

type NavProp = NativeStackNavigationProp<RootStackParamList>;

export const BookingScreen: React.FC = () => {
  const theme = useAppTheme();
  const { t } = useLocalization();
  const navigation = useNavigation<NavProp>();
  const { data: bookings, isLoading, isError, error, refetch } =
    useBookingsList();

  const renderBookingCard = ({ item }: { item: BookingRecord }) => (
    <View
      testID={`booking-record-${item.bookingId}`}
      style={[
        styles.card,
        theme.shadows.sm,
        {
          backgroundColor: theme.colors.surface,
          borderRadius: theme.borderRadius.lg,
          borderColor: theme.colors.border,
          padding: theme.spacing.md,
        },
      ]}>
      <View style={styles.topRow}>
        <View
          style={[
            styles.idPill,
            {
              backgroundColor: theme.colors.surfaceSubtle,
              borderRadius: theme.borderRadius.xs,
              paddingHorizontal: theme.spacing.xs,
              paddingVertical: 3,
            },
          ]}>
          <AppText variant="caption" color="primary" weight="700">
            {t.booking.bookingIdLabel}: {item.bookingId}
          </AppText>
        </View>

        <View
          style={[
            styles.statusPill,
            {
              backgroundColor: theme.colors.successBackground,
              borderRadius: theme.borderRadius.pill,
              paddingHorizontal: theme.spacing.sm,
              paddingVertical: 3,
            },
          ]}>
          <AppText variant="caption" color="success" weight="700">
            ● Confirmed
          </AppText>
        </View>
      </View>

      <AppText variant="h2" style={{ marginTop: theme.spacing.sm }}>
        {item.doctorName}
      </AppText>
      <AppText variant="subtitle" color="primary">
        {item.specialty}
      </AppText>

      <View
        style={[
          styles.detailsBox,
          {
            backgroundColor: theme.colors.surfaceSubtle,
            borderRadius: theme.borderRadius.md,
            padding: theme.spacing.sm,
            marginTop: theme.spacing.sm,
            gap: theme.spacing.xs,
          },
        ]}>
        <View style={styles.detailRow}>
          <Icon name="calendar" size={16} color={theme.colors.primary} />
          <AppText
            variant="bodySmall"
            weight="600"
            style={{ marginLeft: theme.spacing.xs }}>
            {formatReadableDate(item.date)} • {item.time}
          </AppText>
        </View>

        <View style={styles.detailRow}>
          <Icon name="location" size={16} color={theme.colors.primary} />
          <AppText
            variant="bodySmall"
            color="textSecondary"
            style={{ marginLeft: theme.spacing.xs, flex: 1 }}>
            {item.clinicName} — {item.clinicAddress}
          </AppText>
        </View>
      </View>

      <View
        style={[
          styles.footerRow,
          {
            marginTop: theme.spacing.sm,
            paddingTop: theme.spacing.sm,
            borderTopColor: theme.colors.border,
          },
        ]}>
        <View>
          <AppText variant="caption" color="textSecondary">
            {t.booking.feeLabel}
          </AppText>
          <AppText variant="h3" color="textPrimary">
            {formatInr(item.consultationFee)}
          </AppText>
        </View>

        <AppButton
          label="Book Another Slot"
          onPress={() =>
            navigation.navigate('DoctorDetails', { doctorId: item.doctorId })
          }
          variant="outline"
          size="sm"
        />
      </View>
    </View>
  );

  return (
    <View
      testID="bookings-screen"
      style={[
        styles.container,
        { backgroundColor: theme.colors.background },
      ]}>
      <AppHeader
        title={t.booking.myBookingsTitle}
        subtitle="Tapza Care Clinic, Hyderabad"
        rightIcon="stethoscope"
        rightAccessibilityLabel={t.bookDoctor}
        onRightPress={() => navigation.navigate('DoctorList')}
      />

      {isLoading ? (
        <DoctorListSkeleton />
      ) : isError ? (
        <ErrorState
          title={t.booking.errorTitle}
          message={
            error instanceof Error ? error.message : t.booking.errorMessage
          }
          onRetry={refetch}
        />
      ) : !bookings || bookings.length === 0 ? (
        <EmptyState
          title={t.booking.noBookingsTitle}
          message={t.booking.noBookingsMessage}
          icon="calendar"
          actionLabel={t.bookDoctor}
          onActionPress={() => navigation.navigate('DoctorList')}
        />
      ) : (
        <FlatList
          data={bookings}
          keyExtractor={item => item.bookingId}
          renderItem={renderBookingCard}
          contentContainerStyle={{
            padding: theme.spacing.md,
            gap: theme.spacing.md,
            paddingBottom: theme.spacing.xxxl,
          }}
          ListHeaderComponent={
            <AppButton
              label={t.bookDoctor}
              onPress={() => navigation.navigate('DoctorList')}
              variant="primary"
              leftIcon="stethoscope"
              fullWidth
            />
          }
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  card: {
    borderWidth: 1,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  idPill: {
    alignSelf: 'flex-start',
  },
  statusPill: {
    alignSelf: 'flex-start',
  },
  detailsBox: {
    width: '100%',
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
  },
});
