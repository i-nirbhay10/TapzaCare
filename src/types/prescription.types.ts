export type DoseTiming = 'morning' | 'afternoon' | 'night';

export interface Medicine {
  id: string;
  name: string;
  dose: string;
  days: number;
  timing: DoseTiming[];
  instructions?: string;
}

export interface Prescription {
  id: string;
  doctorId: string;
  doctorName: string;
  doctorSpecialty: string;
  clinicName: string;
  clinicAddress: string;
  issueDate: string;
  diagnosis: string;
  notes?: string;
  medicines: Medicine[];
}

/**
 * Maps `${prescriptionId}__${medicineId}__${date}__${timing}` to ISO completion timestamp.
 * Guarantees morning, afternoon, and night doses of the same medicine are tracked independently.
 */
export type DoseCompletionMap = Record<string, string>;

export interface ScheduledDoseItem {
  key: string;
  prescriptionId: string;
  doctorName: string;
  medicine: Medicine;
  timing: DoseTiming;
  isTaken: boolean;
  takenAt?: string;
}
