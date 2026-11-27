import { BookingRecord } from './booking.types';
import { DoseTiming } from './prescription.types';

export type MainTabParamList = {
  home: undefined;
  bookings: undefined;
  prescriptions: undefined;
  profile: undefined;
};

export type RootStackParamList = {
  MainTabs: { initialTab?: keyof MainTabParamList } | undefined;
  DoctorList: { specialty?: string; initialSearch?: string } | undefined;
  DoctorDetails: { doctorId: string };
  Booking: { doctorId?: string } | undefined;
  BookingSuccess: { booking: BookingRecord };
  Prescriptions: { highlightReminders?: boolean } | undefined;
  PrescriptionDetails: {
    prescriptionId: string;
    initialTiming?: DoseTiming;
  };
  Settings: undefined;
};
