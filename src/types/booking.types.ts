export type SlotPeriod = 'morning' | 'afternoon' | 'evening';

export interface TimeSlot {
  id: string;
  doctorId: string;
  date: string;
  time: string;
  period: SlotPeriod;
  isAvailable: boolean;
}

export interface GroupedSlots {
  morning: TimeSlot[];
  afternoon: TimeSlot[];
  evening: TimeSlot[];
}

export interface BookingRequest {
  doctorId: string;
  slotId: string;
  date?: string;
  patientName?: string;
}

export interface BookingRecord {
  bookingId: string;
  doctorId: string;
  doctorName: string;
  specialty: string;
  slotId: string;
  date: string;
  time: string;
  period: SlotPeriod;
  clinicName: string;
  clinicAddress: string;
  consultationFee: number;
  status: 'confirmed' | 'cancelled';
  createdAt: string;
}

export class ApiHttpError extends Error {
  public readonly status: number;
  public readonly code: string;

  constructor(status: number, message: string, code = 'API_ERROR') {
    super(message);
    this.name = 'ApiHttpError';
    this.status = status;
    this.code = code;
  }
}
