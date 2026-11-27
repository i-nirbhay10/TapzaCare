import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useMemo, useState } from 'react';
import { Image, ScrollView, StyleSheet, View } from 'react-native';
import { resolveImageSource } from '../../assets/images';
import { DateSelector } from '../../components/booking/DateSelector';
import { SlotBottomSheet } from '../../components/booking/SlotBottomSheet';
import { AppButton } from '../../components/common/AppButton';
import { AppHeader } from '../../components/common/AppHeader';
import { AppText } from '../../components/common/AppText';
import { ErrorState } from '../../components/common/ErrorState';
import { Icon } from '../../components/common/Icon';
import { LoadingIndicator } from '../../components/common/LoadingIndicator';
import { useCreateBooking, useDoctorSlots } from '../../hooks/useBooking';
import { useDoctorDetails } from '../../hooks/useDoctors';
import { useLocalization } from '../../localization';
import { useAppTheme } from '../../theme/ThemeProvider';
import { TimeSlot } from '../../types/booking.types';
import { RootStackParamList } from '../../types/navigation.types';
import { generateUpcomingDates } from '../../utils/dateUtils';
import { formatInr } from '../../utils/formatters';

type Props = NativeStackScreenProps<RootStackParamList, 'DoctorDetails'>;

export const DoctorDetailsScreen: React.FC<Props> = ({
  navigation,
  route,
}) => {
  const { doctorId } = route.params;
  const theme = useAppTheme();
  const { t } = useLocalization();

  const {
    data: doctor,
    isLoading,
    isError,
    error,
    refetch,
  } = useDoctorDetails(doctorId);

  const upcomingDates = useMemo(
    () => generateUpcomingDates(doctor?.availableDates ?? [], 7),
    [doctor?.availableDates],
  );

  const [selectedDate, setSelectedDate] = useState<string>(
    upcomingDates[0]?.dateString ?? '2026-11-28',
  );
  const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(null);
  const [isSlotSheetVisible, setIsSlotSheetVisible] = useState<boolean>(false);
  const [imgError, setImgError] = useState<boolean>(false);

  const slotsQuery = useDoctorSlots(
    doctorId,
    selectedDate,
    Boolean(doctorId && selectedDate),
  );

  const {
    createBooking,
    isPending: isBookingPending,
    optimisticSlotId,
    conflictError,
    generalError,
    clearBookingErrors,
  } = useCreateBooking();

  const handleSelectDate = (dateString: string) => {
    setSelectedDate(dateString);
    setSelectedSlot(null);
    clearBookingErrors();
    setIsSlotSheetVisible(true);
  };

  const handleOpenSlotSheet = () => {
    clearBookingErrors();
    setIsSlotSheetVisible(true);
  };

  const handleSelectSlot = (slot: TimeSlot) => {
    clearBookingErrors();
    setSelectedSlot(slot);
  };

  const handleConfirmBooking = async () => {
    if (!selectedSlot || !doctor) {
      return;
    }

    try {
      const confirmedBooking = await createBooking({
        doctorId: doctor.id,
        slotId: selectedSlot.id,
        date: selectedDate,
      });

      setIsSlotSheetVisible(false);
      setSelectedSlot(null);
      navigation.replace('BookingSuccess', { booking: confirmedBooking });
    } catch {
      // Conflict (409) and general errors are captured in useCreateBooking
      // and displayed inline inside SlotBottomSheet so the patient can choose another slot.
      setSelectedSlot(null);
    }
  };

  if (isLoading) {
    return (
      <View
        style={[
          styles.container,
          { backgroundColor: theme.colors.background },
        ]}>
        <AppHeader
          title={t.doctors.screenTitle}
          onBackPress={() => navigation.goBack()}
        />
        <LoadingIndicator label="Loading specialist profile..." />
      </View>
    );
  }

  if (isError || !doctor) {
    return (
      <View
        style={[
          styles.container,
          { backgroundColor: theme.colors.background },
        ]}>
        <AppHeader
          title={t.doctors.screenTitle}
          onBackPress={() => navigation.goBack()}
        />
        <ErrorState
          title={t.doctors.errorTitle}
          message={
            error instanceof Error ? error.message : t.doctors.errorMessage
          }
          onRetry={refetch}
        />
      </View>
    );
  }

  return (
    <View
      testID="doctor-details-screen"
      style={[
        styles.container,
        { backgroundColor: theme.colors.background },
      ]}>
      <AppHeader
        title={doctor.name}
        subtitle={doctor.specialty}
        onBackPress={() => navigation.goBack()}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          padding: theme.spacing.md,
          gap: theme.spacing.md,
          paddingBottom: theme.spacing.xxxl,
        }}>
        {/* Doctor Hero Profile Card */}
        <View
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
          <View style={styles.profileRow}>
            {imgError ? (
              <View
                style={[
                  styles.avatarFallback,
                  {
                    backgroundColor: theme.colors.primaryLight,
                    borderRadius: theme.borderRadius.lg,
                  },
                ]}>
                <AppText variant="display" color="primary">
                  {doctor.name.replace('Dr. ', '').slice(0, 2).toUpperCase()}
                </AppText>
              </View>
            ) : (
              <Image
                source={resolveImageSource(doctor.avatarUrl, 'doctor_ananya')}
                onError={() => setImgError(true)}
                style={[
                  styles.avatar,
                  {
                    borderRadius: theme.borderRadius.lg,
                    backgroundColor: theme.colors.surfaceSubtle,
                  },
                ]}
              />
            )}

            <View
              style={[
                styles.profileInfo,
                { marginLeft: theme.spacing.md },
              ]}>
              <AppText variant="h1">{doctor.name}</AppText>
              <AppText variant="subtitle" color="primary">
                {doctor.specialty}
              </AppText>
              <AppText
                variant="bodySmall"
                color="textSecondary"
                style={{ marginTop: 2 }}>
                {doctor.qualifications}
              </AppText>

              <View
                style={[
                  styles.statsRow,
                  { marginTop: theme.spacing.xs, gap: theme.spacing.sm },
                ]}>
                <View style={styles.statBadge}>
                  <Icon name="star" size={14} color="#F59E0B" />
                  <AppText
                    variant="caption"
                    weight="700"
                    style={{ marginLeft: 3 }}>
                    {doctor.rating} ({doctor.reviewCount})
                  </AppText>
                </View>
                <AppText variant="caption" color="textSecondary" weight="600">
                  • {doctor.experienceYears} {t.doctors.experience}
                </AppText>
              </View>
            </View>
          </View>

          {/* Fee & Languages Strip */}
          <View
            style={[
              styles.infoStrip,
              {
                backgroundColor: theme.colors.surfaceSubtle,
                borderRadius: theme.borderRadius.md,
                padding: theme.spacing.sm,
                marginTop: theme.spacing.md,
              },
            ]}>
            <View style={styles.stripCol}>
              <AppText variant="caption" color="textSecondary">
                {t.doctors.consultationFee}
              </AppText>
              <AppText variant="h2" color="primary">
                {formatInr(doctor.consultationFee)}
              </AppText>
            </View>

            <View
              style={[
                styles.divider,
                { backgroundColor: theme.colors.border },
              ]}
            />

            <View style={[styles.stripCol, { flex: 1.4 }]}>
              <AppText variant="caption" color="textSecondary">
                {t.doctors.languages}
              </AppText>
              <AppText variant="subtitle" color="textPrimary">
                {doctor.languages.join(', ')}
              </AppText>
            </View>
          </View>
        </View>

        {/* Hyderabad Clinic Card */}
        <View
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
          <View style={styles.sectionHeaderRow}>
            <Icon name="location" size={20} color={theme.colors.primary} />
            <AppText
              variant="h3"
              style={{ marginLeft: theme.spacing.xs }}>
              {t.doctors.clinicDetails}
            </AppText>
          </View>

          <AppText
            variant="subtitle"
            style={{ marginTop: theme.spacing.xs }}>
            {doctor.clinic.name} — {doctor.clinic.area}
          </AppText>
          <AppText
            variant="body"
            color="textSecondary"
            style={{ marginTop: 4 }}>
            {doctor.clinic.address}
          </AppText>
        </View>

        {/* About Doctor */}
        <View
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
          <AppText variant="h3">{t.doctors.aboutDoctor}</AppText>
          <AppText
            variant="body"
            color="textSecondary"
            style={{ marginTop: theme.spacing.xs }}>
            {doctor.about}
          </AppText>
        </View>

        {/* Horizontal Date Selection */}
        <View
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
          <View style={styles.sectionHeaderRow}>
            <Icon name="calendar" size={20} color={theme.colors.primary} />
            <AppText
              variant="h3"
              style={{ marginLeft: theme.spacing.xs }}>
              {t.doctors.selectDate}
            </AppText>
          </View>
          <AppText
            variant="bodySmall"
            color="textSecondary"
            style={{
              marginTop: 4,
              marginBottom: theme.spacing.sm,
            }}>
            Tap a date below to view Morning, Afternoon & Evening slots
          </AppText>

          <DateSelector
            dates={upcomingDates}
            selectedDate={selectedDate}
            onSelectDate={handleSelectDate}
          />
        </View>
      </ScrollView>

      {/* Sticky Bottom Booking Bar */}
      <View
        style={[
          styles.stickyFooter,
          theme.shadows.lg,
          {
            backgroundColor: theme.colors.surface,
            borderTopColor: theme.colors.border,
            paddingHorizontal: theme.spacing.md,
            paddingVertical: theme.spacing.md,
          },
        ]}>
        <View>
          <AppText variant="caption" color="textSecondary">
            {t.doctors.consultationFee}
          </AppText>
          <AppText variant="h1" color="primary">
            {formatInr(doctor.consultationFee)}
          </AppText>
        </View>

        <AppButton
          label={t.doctors.chooseSlot}
          onPress={handleOpenSlotSheet}
          variant="primary"
          size="lg"
          rightIcon="calendar"
          testID="open-slot-sheet-button"
        />
      </View>

      {/* Gesture-driven Slot Bottom Sheet */}
      <SlotBottomSheet
        visible={isSlotSheetVisible}
        doctorId={doctor.id}
        doctorName={doctor.name}
        consultationFee={doctor.consultationFee}
        selectedDate={selectedDate}
        groupedSlots={slotsQuery.data}
        selectedSlot={selectedSlot}
        onSelectSlot={handleSelectSlot}
        onConfirmBooking={handleConfirmBooking}
        onClose={() => setIsSlotSheetVisible(false)}
        isLoadingSlots={slotsQuery.isLoading}
        isSlotsError={slotsQuery.isError}
        onRetrySlots={slotsQuery.refetch}
        isBookingPending={isBookingPending}
        optimisticSlotId={optimisticSlotId}
        conflictError={conflictError}
        generalError={generalError}
      />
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
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 84,
    height: 84,
  },
  avatarFallback: {
    width: 84,
    height: 84,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileInfo: {
    flex: 1,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statBadge: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoStrip: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  stripCol: {
    flex: 1,
  },
  divider: {
    width: 1,
    height: 36,
    marginHorizontal: 12,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  stickyFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
  },
});
