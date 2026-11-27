import { BookingRecord } from '../../types/booking.types';

export const INITIAL_MOCK_BOOKINGS: BookingRecord[] = [
  {
    bookingId: 'TZ-HYD-1042',
    doctorId: 'doctor_2',
    doctorName: 'Dr. Rahul Sharma',
    specialty: 'General Physician',
    slotId: 'slot_doctor_2_2026-11-29_102',
    date: '2026-11-29',
    time: '09:30 AM',
    period: 'morning',
    clinicName: 'Tapza Care Clinic, Hyderabad',
    clinicAddress:
      'Door 8-2-293, Road No. 36, Jubilee Hills, Hyderabad, Telangana 500033',
    consultationFee: 399,
    status: 'confirmed',
    createdAt: '2026-11-26T10:15:00.000Z',
  },
];
