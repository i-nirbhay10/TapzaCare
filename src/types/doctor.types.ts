export interface ClinicInfo {
  id: string;
  name: string;
  area: string;
  address: string;
  city: string;
  distanceKm: string;
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  qualifications: string;
  experienceYears: number;
  consultationFee: number;
  languages: string[];
  rating: number;
  reviewCount: number;
  avatarUrl: string;
  nextAvailableLabel: string;
  isAvailableToday: boolean;
  clinic: ClinicInfo;
  about: string;
  availableDates: string[];
}
