import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { mockServer } from '../../api/mock/mockServer';
import { useLocalization } from '../../localization';
import { useAppTheme } from '../../theme/ThemeProvider';
import { GroupedSlots, TimeSlot } from '../../types/booking.types';
import { formatReadableDate } from '../../utils/dateUtils';
import { formatInr } from '../../utils/formatters';
import { AppButton } from '../common/AppButton';
import { AppText } from '../common/AppText';
import { BottomSheet } from '../common/BottomSheet';
import { EmptyState } from '../common/EmptyState';
import { ErrorState } from '../common/ErrorState';
import { Icon, IconName } from '../common/Icon';
import { LoadingIndicator } from '../common/LoadingIndicator';
import { SlotItem } from './SlotItem';

export interface SlotBottomSheetProps {
  visible: boolean;
  doctorId: string;
  doctorName: string;
  consultationFee: number;
  selectedDate: string;
  groupedSlots?: GroupedSlots;
  selectedSlot: TimeSlot | null;
  onSelectSlot: (slot: TimeSlot) => void;
  onConfirmBooking: () => void;
  onClose: () => void;
  isLoadingSlots: boolean;
  isSlotsError: boolean;
  onRetrySlots: () => void;
  isBookingPending: boolean;
  optimisticSlotId: string | null;
  conflictError: string | null;
  generalError: string | null;
}

export const SlotBottomSheet: React.FC<SlotBottomSheetProps> = ({
  visible,
  doctorId,
  doctorName,
  consultationFee,
  selectedDate,
  groupedSlots,
  selectedSlot,
  onSelectSlot,
  onConfirmBooking,
  onClose,
  isLoadingSlots,
  isSlotsError,
  onRetrySlots,
  isBookingPending,
  optimisticSlotId,
  conflictError,
  generalError,
}) => {
  const theme = useAppTheme();
  const { t } = useLocalization();

  const totalSlots = groupedSlots
    ? groupedSlots.morning.length +
      groupedSlots.afternoon.length +
      groupedSlots.evening.length
    : 0;

  const renderSlotGroup = (
    title: string,
    icon: IconName,
    slots: TimeSlot[],
  ) => {
    if (slots.length === 0) {
      return null;
    }

    return (
      <View style={{ marginBottom: theme.spacing.lg }}>
        <View
          style={[
            styles.groupHeader,
            { marginBottom: theme.spacing.sm },
          ]}>
          <Icon name={icon} size={18} color={theme.colors.primary} />
          <AppText
            variant="h3"
            style={{ marginLeft: theme.spacing.xs }}>
            {title}
          </AppText>
          <AppText
            variant="caption"
            color="textSecondary"
            style={{ marginLeft: theme.spacing.xs }}>
            ({slots.filter(s => s.isAvailable).length} open)
          </AppText>
        </View>

        <View
          style={[
            styles.slotsGrid,
            { gap: theme.spacing.xs },
          ]}>
          {slots.map(slot => (
            <SlotItem
              key={slot.id}
              slot={slot}
              isSelected={selectedSlot?.id === slot.id}
              isOptimisticHolding={optimisticSlotId === slot.id}
              onSelect={onSelectSlot}
            />
          ))}
        </View>
      </View>
    );
  };

  /**
   * Simulates another concurrent patient taking the currently selected slot
   * right before confirmation, demonstrating HTTP 409 Conflict handling.
   */
  const handleSimulateConflict = () => {
    if (!selectedSlot) {
      return;
    }
    mockServer.simulateConcurrentSlotTake(doctorId, selectedSlot.id);
    onConfirmBooking();
  };

  return (
    <BottomSheet
      visible={visible}
      title={t.booking.sheetTitle}
      subtitle={`${doctorName} • ${formatReadableDate(selectedDate)}`}
      onClose={onClose}
      testID="slot-bottom-sheet">
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={styles.scrollArea}
        contentContainerStyle={{
          paddingVertical: theme.spacing.md,
        }}>
        {/* Optimistic UI Holding Banner */}
        {isBookingPending && optimisticSlotId ? (
          <View
            testID="optimistic-booking-banner"
            style={[
              styles.feedbackBanner,
              {
                backgroundColor: theme.colors.infoBackground,
                borderColor: theme.colors.info,
                borderRadius: theme.borderRadius.md,
                padding: theme.spacing.sm,
                marginBottom: theme.spacing.md,
              },
            ]}>
            <Icon name="clock" size={18} color={theme.colors.info} />
            <AppText
              variant="bodySmall"
              color="info"
              weight="600"
              style={{ marginLeft: theme.spacing.xs, flex: 1 }}>
              {t.booking.optimisticNotice}
            </AppText>
          </View>
        ) : null}

        {/* HTTP 409 Slot Conflict Inline Error */}
        {conflictError ? (
          <View
            testID="booking-conflict-banner"
            accessibilityRole="alert"
            style={[
              styles.feedbackBanner,
              {
                backgroundColor: theme.colors.errorBackground,
                borderColor: theme.colors.error,
                borderRadius: theme.borderRadius.md,
                padding: theme.spacing.md,
                marginBottom: theme.spacing.md,
              },
            ]}>
            <Icon name="alert" size={22} color={theme.colors.error} />
            <View style={{ marginLeft: theme.spacing.sm, flex: 1 }}>
              <AppText variant="subtitle" color="error" weight="700">
                {t.booking.conflictTitle}
              </AppText>
              <AppText
                variant="bodySmall"
                color="textPrimary"
                style={{ marginTop: 2 }}>
                {conflictError}
              </AppText>
            </View>
          </View>
        ) : null}

        {/* General Booking Error */}
        {generalError ? (
          <View style={{ marginBottom: theme.spacing.md }}>
            <ErrorState
              title={t.booking.errorTitle}
              message={generalError}
              compact
              onRetry={selectedSlot ? onConfirmBooking : undefined}
            />
          </View>
        ) : null}

        {isLoadingSlots ? (
          <LoadingIndicator label="Loading available appointment slots..." />
        ) : isSlotsError ? (
          <ErrorState
            title="Could Not Load Slots"
            message="Please check your network settings and retry."
            onRetry={onRetrySlots}
            compact
          />
        ) : totalSlots === 0 || !groupedSlots ? (
          <EmptyState
            title={t.booking.emptySlotsTitle}
            message={t.booking.emptySlotsMessage}
            icon="calendar"
          />
        ) : (
          <>
            {renderSlotGroup(
              t.booking.morning,
              'sun',
              groupedSlots.morning,
            )}
            {renderSlotGroup(
              t.booking.afternoon,
              'sunset',
              groupedSlots.afternoon,
            )}
            {renderSlotGroup(
              t.booking.evening,
              'moon',
              groupedSlots.evening,
            )}
          </>
        )}
      </ScrollView>

      {/* Bottom Action Footer */}
      <View
        style={[
          styles.footer,
          {
            paddingTop: theme.spacing.sm,
            borderTopColor: theme.colors.border,
          },
        ]}>
        <View style={styles.summaryRow}>
          <View>
            <AppText variant="caption" color="textSecondary">
              {selectedSlot
                ? `${formatReadableDate(selectedDate)} • ${selectedSlot.time}`
                : t.doctors.chooseSlot}
            </AppText>
            <AppText variant="h2" color="primary">
              {formatInr(consultationFee)}
            </AppText>
          </View>

          {selectedSlot && !isBookingPending ? (
            <AppButton
              label={t.booking.simulateConflictBtn}
              onPress={handleSimulateConflict}
              variant="outline"
              size="sm"
              testID="simulate-409-button"
            />
          ) : null}
        </View>

        <AppButton
          label={
            isBookingPending
              ? t.booking.bookingInProgress
              : t.booking.confirmBooking
          }
          onPress={onConfirmBooking}
          disabled={!selectedSlot || isBookingPending}
          loading={isBookingPending}
          variant="primary"
          size="lg"
          fullWidth
          style={{ marginTop: theme.spacing.sm }}
          testID="confirm-booking-button"
        />
      </View>
    </BottomSheet>
  );
};

const styles = StyleSheet.create({
  scrollArea: {
    maxHeight: 370,
  },
  groupHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  slotsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  feedbackBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
  },
  footer: {
    borderTopWidth: 1,
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
});
