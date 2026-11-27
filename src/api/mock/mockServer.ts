import {
  DEFAULT_CONFIG_VARIANT,
  DEFAULT_NETWORK_MODE,
  NETWORK_LATENCY_MS,
} from '../../config/environment';
import {
  ApiHttpError,
  BookingRecord,
  BookingRequest,
  TimeSlot,
} from '../../types/booking.types';
import {
  ConfigVariant,
  LayoutConfig,
  NetworkSimulationMode,
} from '../../types/config.types';
import { Doctor } from '../../types/doctor.types';
import { Prescription } from '../../types/prescription.types';
import { formatBookingId } from '../../utils/formatters';
import { ENDPOINTS } from '../endpoints';
import { INITIAL_MOCK_BOOKINGS } from './bookings.mock';
import { getMockConfigByVariant } from './config.mock';
import { MOCK_DOCTORS } from './doctors.mock';
import { MOCK_PRESCRIPTIONS } from './prescriptions.mock';
import { generateDoctorSlotsForDate, resolveSlotDetails } from './slots.mock';

export interface MockApiResponse<T> {
  status: number;
  data: T;
}

class MockBackendServer {
  private configVariant: ConfigVariant = DEFAULT_CONFIG_VARIANT;
  private networkMode: NetworkSimulationMode = DEFAULT_NETWORK_MODE;
  private bookedSlotIds: Set<string> = new Set();
  private bookings: BookingRecord[] = [...INITIAL_MOCK_BOOKINGS];
  private bookingCounter = 1043;
  private customLatencyOverrideMs: number | null = null;

  constructor() {
    this.seedInitialBookedSlots();
  }

  private seedInitialBookedSlots(): void {
    this.bookedSlotIds.clear();
    for (const booking of INITIAL_MOCK_BOOKINGS) {
      this.bookedSlotIds.add(booking.slotId);
      this.bookedSlotIds.add(this.makeCompositeKey(booking.doctorId, booking.slotId));
    }
  }

  private makeCompositeKey(doctorId: string, slotId: string): string {
    return `${doctorId}__${slotId}`;
  }

  public setConfigVariant(variant: ConfigVariant): void {
    this.configVariant = variant;
  }

  public getConfigVariant(): ConfigVariant {
    return this.configVariant;
  }

  public setNetworkMode(mode: NetworkSimulationMode): void {
    this.networkMode = mode;
  }

  public getNetworkMode(): NetworkSimulationMode {
    return this.networkMode;
  }

  public setLatencyOverride(ms: number | null): void {
    this.customLatencyOverrideMs = ms;
  }

  public resetStateForTests(): void {
    this.configVariant = DEFAULT_CONFIG_VARIANT;
    this.networkMode = DEFAULT_NETWORK_MODE;
    this.bookings = [...INITIAL_MOCK_BOOKINGS];
    this.bookingCounter = 1043;
    this.customLatencyOverrideMs = 0;
    this.seedInitialBookedSlots();
  }

  /**
   * Simulates another concurrent patient booking a slot in the background
   * so that the user's next POST /bookings for this slot receives HTTP 409.
   */
  public simulateConcurrentSlotTake(doctorId: string, slotId: string): void {
    this.bookedSlotIds.add(slotId);
    this.bookedSlotIds.add(this.makeCompositeKey(doctorId, slotId));
  }

  public getBookingsList(): BookingRecord[] {
    return [...this.bookings];
  }

  private async simulateNetwork(): Promise<void> {
    const delayMs =
      this.customLatencyOverrideMs !== null
        ? this.customLatencyOverrideMs
        : NETWORK_LATENCY_MS[this.networkMode];

    if (delayMs > 0) {
      await new Promise<void>(resolve => setTimeout(() => resolve(), delayMs));
    }

    if (this.networkMode === 'failure') {
      throw new ApiHttpError(
        503,
        'Simulated network failure (HTTP 503 Service Unavailable). Switch Network Mode in Admin Settings or retry.',
        'NETWORK_FAILURE',
      );
    }
  }

  public async handleGet<T>(
    path: string,
    params?: Record<string, string>,
  ): Promise<MockApiResponse<T>> {
    await this.simulateNetwork();

    const cleanPath = path.split('?')[0];

    if (cleanPath === ENDPOINTS.CONFIG) {
      const config: LayoutConfig = getMockConfigByVariant(this.configVariant);
      return { status: 200, data: config as unknown as T };
    }

    if (cleanPath === ENDPOINTS.DOCTORS) {
      const doctors: Doctor[] = [...MOCK_DOCTORS];
      return { status: 200, data: doctors as unknown as T };
    }

    if (cleanPath === ENDPOINTS.SLOTS) {
      const doctorId = params?.doctorId ?? 'doctor_1';
      const date = params?.date ?? '2026-11-28';
      const slots: TimeSlot[] = generateDoctorSlotsForDate(
        doctorId,
        date,
        this.bookedSlotIds,
      );
      return { status: 200, data: slots as unknown as T };
    }

    if (cleanPath === ENDPOINTS.PRESCRIPTIONS) {
      const prescriptions: Prescription[] = [...MOCK_PRESCRIPTIONS];
      return { status: 200, data: prescriptions as unknown as T };
    }

    if (cleanPath === ENDPOINTS.BOOKINGS) {
      return { status: 200, data: this.getBookingsList() as unknown as T };
    }

    throw new ApiHttpError(404, `Endpoint GET ${path} not found`, 'NOT_FOUND');
  }

  public async handlePost<T, B = unknown>(
    path: string,
    body: B,
  ): Promise<MockApiResponse<T>> {
    await this.simulateNetwork();

    if (path === ENDPOINTS.BOOKINGS) {
      const payload = body as unknown as BookingRequest;
      if (!payload || !payload.doctorId || !payload.slotId) {
        throw new ApiHttpError(
          400,
          'doctorId and slotId are required to create a booking',
          'VALIDATION_ERROR',
        );
      }

      const compositeKey = this.makeCompositeKey(
        payload.doctorId,
        payload.slotId,
      );

      // Strict server-side double-booking conflict check -> HTTP 409
      if (
        this.bookedSlotIds.has(payload.slotId) ||
        this.bookedSlotIds.has(compositeKey)
      ) {
        throw new ApiHttpError(
          409,
          'This appointment slot was just booked by another patient (HTTP 409 Conflict). Please select another available slot.',
          'SLOT_CONFLICT',
        );
      }

      // Mark slot as taken
      this.bookedSlotIds.add(payload.slotId);
      this.bookedSlotIds.add(compositeKey);

      const doctor =
        MOCK_DOCTORS.find(d => d.id === payload.doctorId) ?? MOCK_DOCTORS[0];
      const slotInfo = resolveSlotDetails(
        payload.doctorId,
        payload.slotId,
        payload.date ?? '2026-11-28',
      );

      const newBooking: BookingRecord = {
        bookingId: formatBookingId(this.bookingCounter),
        doctorId: doctor.id,
        doctorName: doctor.name,
        specialty: doctor.specialty,
        slotId: payload.slotId,
        date: payload.date ?? slotInfo.date,
        time: slotInfo.time,
        period: slotInfo.period,
        clinicName: doctor.clinic.name,
        clinicAddress: doctor.clinic.address,
        consultationFee: doctor.consultationFee,
        status: 'confirmed',
        createdAt: new Date().toISOString(),
      };

      this.bookingCounter += 1;
      this.bookings = [newBooking, ...this.bookings];

      return {
        status: 201,
        data: newBooking as unknown as T,
      };
    }

    throw new ApiHttpError(404, `Endpoint POST ${path} not found`, 'NOT_FOUND');
  }
}

export const mockServer = new MockBackendServer();
