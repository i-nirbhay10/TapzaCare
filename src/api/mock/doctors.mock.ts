import { Doctor } from '../../types/doctor.types';

export const AVAILABLE_APPOINTMENT_DATES = [
  '2026-11-28',
  '2026-11-29',
  '2026-11-30',
  '2026-12-01',
  '2026-12-03',
  '2026-12-04',
];

export const MOCK_DOCTORS: Doctor[] = [
  {
    id: 'doctor_1',
    name: 'Dr. Ananya Reddy',
    specialty: 'Cardiologist',
    qualifications: 'MBBS, MD (Internal Medicine), DM (Cardiology) — NIMS',
    experienceYears: 14,
    consultationFee: 699,
    languages: ['English', 'Telugu', 'Hindi'],
    rating: 4.9,
    reviewCount: 412,
    avatarUrl:
      'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=400&q=80',
    nextAvailableLabel: 'Today, 10:00 AM',
    isAvailableToday: true,
    clinic: {
      id: 'clinic_hyd_1',
      name: 'Tapza Care Clinic, Hyderabad',
      area: 'Banjara Hills',
      address: 'Plot 42, Road No. 12, Banjara Hills, Hyderabad, Telangana 500034',
      city: 'Hyderabad',
      distanceKm: '1.8 km',
    },
    about:
      'Senior Interventional Cardiologist with 14+ years of experience caring for older adults with hypertension, coronary artery disease, and preventive heart wellness across Hyderabad.',
    availableDates: AVAILABLE_APPOINTMENT_DATES,
  },
  {
    id: 'doctor_2',
    name: 'Dr. Rahul Sharma',
    specialty: 'General Physician',
    qualifications: 'MBBS, MD (General Medicine) — Osmania Medical College',
    experienceYears: 11,
    consultationFee: 399,
    languages: ['Hindi', 'English', 'Telugu'],
    rating: 4.8,
    reviewCount: 628,
    avatarUrl:
      'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=400&q=80',
    nextAvailableLabel: 'Today, 09:30 AM',
    isAvailableToday: true,
    clinic: {
      id: 'clinic_hyd_2',
      name: 'Tapza Care Clinic, Hyderabad',
      area: 'Jubilee Hills',
      address: 'Door 8-2-293, Road No. 36, Jubilee Hills, Hyderabad, Telangana 500033',
      city: 'Hyderabad',
      distanceKm: '3.2 km',
    },
    about:
      'Family Physician specializing in diabetes management, thyroid disorders, seasonal viral fevers, and comprehensive geriatric care for Indian families.',
    availableDates: AVAILABLE_APPOINTMENT_DATES,
  },
  {
    id: 'doctor_3',
    name: 'Dr. Priya Nair',
    specialty: 'Dermatologist',
    qualifications: 'MBBS, MD (Dermatology, Venereology & Leprosy)',
    experienceYears: 9,
    consultationFee: 549,
    languages: ['English', 'Hindi'],
    rating: 4.9,
    reviewCount: 289,
    avatarUrl:
      'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=400&q=80',
    nextAvailableLabel: 'Today, 12:30 PM',
    isAvailableToday: true,
    clinic: {
      id: 'clinic_hyd_3',
      name: 'Tapza Care Clinic, Hyderabad',
      area: 'Madhapur',
      address: '2nd Floor, Kavuri Hills Phase 1, Madhapur, Hyderabad, Telangana 500081',
      city: 'Hyderabad',
      distanceKm: '4.5 km',
    },
    about:
      'Clinical Dermatologist experienced in eczema, allergies, diabetic skin care, fungal infections, and gentle skin treatments for all age groups.',
    availableDates: AVAILABLE_APPOINTMENT_DATES,
  },
  {
    id: 'doctor_4',
    name: 'Dr. Arjun Rao',
    specialty: 'Orthopedic Specialist',
    qualifications: 'MBBS, MS (Orthopedics), Fellowship in Joint Care',
    experienceYears: 16,
    consultationFee: 649,
    languages: ['Telugu', 'English', 'Hindi'],
    rating: 4.9,
    reviewCount: 519,
    avatarUrl:
      'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=400&q=80',
    nextAvailableLabel: 'Today, 04:00 PM',
    isAvailableToday: true,
    clinic: {
      id: 'clinic_hyd_1',
      name: 'Tapza Care Clinic, Hyderabad',
      area: 'Banjara Hills',
      address: 'Plot 42, Road No. 12, Banjara Hills, Hyderabad, Telangana 500034',
      city: 'Hyderabad',
      distanceKm: '1.8 km',
    },
    about:
      'Senior Orthopedic & Joint Preservation Specialist focused on knee osteoarthritis, back pain, fracture recovery, and mobility rehabilitation for senior citizens.',
    availableDates: AVAILABLE_APPOINTMENT_DATES,
  },
];
