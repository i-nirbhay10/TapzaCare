import { apiClient } from '../api/client';
import { ENDPOINTS } from '../api/endpoints';
import {
  BookingRecord,
  BookingRequest,
  GroupedSlots,
  TimeSlot,
} from '../types/booking.types';

export function groupSlotsByPeriod(slots: TimeSlot[]): GroupedSlots {
  return {
    morning: slots.filter(s => s.period === 'morning'),
    afternoon: slots.filter(s => s.period === 'afternoon'),
    evening: slots.filter(s => s.period === 'evening'),
  };
}

export const bookingService = {
  async getSlots(doctorId: string, date: string): Promise<TimeSlot[]> {
    const response = await apiClient.get<TimeSlot[]>(ENDPOINTS.SLOTS, {
      doctorId,
      date,
    });
    return response.data;
  },

  async getGroupedSlots(
    doctorId: string,
    date: string,
  ): Promise<GroupedSlots> {
    const slots = await this.getSlots(doctorId, date);
    return groupSlotsByPeriod(slots);
  },

  async createBooking(request: BookingRequest): Promise<BookingRecord> {
    const response = await apiClient.post<BookingRecord, BookingRequest>(
      ENDPOINTS.BOOKINGS,
      request,
    );
    return response.data;
  },

  async getBookings(): Promise<BookingRecord[]> {
    const response = await apiClient.get<BookingRecord[]>(ENDPOINTS.BOOKINGS);
    return response.data;
  },
};
