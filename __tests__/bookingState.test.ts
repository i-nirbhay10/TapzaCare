import AsyncStorage from '@react-native-async-storage/async-storage';
import { mockServer } from '../src/api/mock/mockServer';
import { bookingService } from '../src/services/bookingService';
import { prescriptionService } from '../src/services/prescriptionService';
import { ApiHttpError } from '../src/types/booking.types';

describe('Booking Flow, HTTP 409 Conflict & Independent Dose Tracking', () => {
  beforeEach(async () => {
    mockServer.resetStateForTests();
    await AsyncStorage.clear();
  });

  test('creates a booking successfully (HTTP 201) and marks the slot unavailable', async () => {
    const doctorId = 'doctor_1';
    const date = '2026-11-28';
    const targetSlotId = `slot_${doctorId}_${date}_101`;

    // Verify slot is initially available
    const slotsBefore = await bookingService.getSlots(doctorId, date);
    const slotBefore = slotsBefore.find(s => s.id === targetSlotId);
    expect(slotBefore?.isAvailable).toBe(true);

    // Book the slot
    const booking = await bookingService.createBooking({
      doctorId,
      slotId: targetSlotId,
      date,
    });

    expect(booking.bookingId).toMatch(/^TZ-HYD-\d+/);
    expect(booking.doctorId).toBe(doctorId);
    expect(booking.doctorName).toBe('Dr. Ananya Reddy');
    expect(booking.status).toBe('confirmed');

    // Verify slot is now unavailable in subsequent GET /slots
    const slotsAfter = await bookingService.getSlots(doctorId, date);
    const slotAfter = slotsAfter.find(s => s.id === targetSlotId);
    expect(slotAfter?.isAvailable).toBe(false);
  });

  test('prevents double booking of the same slot with HTTP 409 Conflict', async () => {
    const doctorId = 'doctor_1';
    const slotId = 'slot_doctor_1_2026-11-28_103';

    // First request succeeds
    const firstBooking = await bookingService.createBooking({
      doctorId,
      slotId,
      date: '2026-11-28',
    });
    expect(firstBooking.status).toBe('confirmed');

    // Second request for the exact same slot receives HTTP 409 Conflict
    let caughtError: unknown;
    try {
      await bookingService.createBooking({
        doctorId,
        slotId,
        date: '2026-11-28',
      });
    } catch (error) {
      caughtError = error;
    }

    expect(caughtError).toBeInstanceOf(ApiHttpError);
    const apiErr = caughtError as ApiHttpError;
    expect(apiErr.status).toBe(409);
    expect(apiErr.code).toBe('SLOT_CONFLICT');
  });

  test('fails gracefully on network failure (HTTP 503) without falsely reserving the slot', async () => {
    const doctorId = 'doctor_3';
    const date = '2026-11-28';
    const slotId = `slot_${doctorId}_${date}_201`;

    mockServer.setNetworkMode('failure');

    await expect(
      bookingService.createBooking({ doctorId, slotId, date }),
    ).rejects.toThrow(ApiHttpError);

    // Restore normal network and confirm the slot was NOT consumed by the failed attempt
    mockServer.setNetworkMode('normal');
    const slots = await bookingService.getSlots(doctorId, date);
    const targetSlot = slots.find(s => s.id === slotId);
    expect(targetSlot?.isAvailable).toBe(true);
  });

  test('tracks morning and night dose completions independently for the same medicine', async () => {
    const prescriptionId = 'rx_hyd_101';
    const medicineId = 'med_cardace_2_5'; // Scheduled for both morning and night
    const date = '2026-11-28';

    // Mark only the MORNING dose as taken
    const afterMorning = await prescriptionService.toggleDoseCompletion(
      prescriptionId,
      medicineId,
      date,
      'morning',
    );

    expect(
      Boolean(afterMorning[`${prescriptionId}__${medicineId}__${date}__morning`]),
    ).toBe(true);
    expect(
      Boolean(afterMorning[`${prescriptionId}__${medicineId}__${date}__night`]),
    ).toBe(false);

    // Mark the NIGHT dose as taken independently
    const afterNight = await prescriptionService.toggleDoseCompletion(
      prescriptionId,
      medicineId,
      date,
      'night',
    );

    expect(
      Boolean(afterNight[`${prescriptionId}__${medicineId}__${date}__morning`]),
    ).toBe(true);
    expect(
      Boolean(afterNight[`${prescriptionId}__${medicineId}__${date}__night`]),
    ).toBe(true);
  });
});
