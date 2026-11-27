import { apiClient } from '../api/client';
import { ENDPOINTS } from '../api/endpoints';
import { STORAGE_KEYS } from '../config/environment';
import {
  DoseCompletionMap,
  DoseTiming,
  Prescription,
} from '../types/prescription.types';
import { storageService } from './storageService';

export function buildDoseCompletionKey(
  prescriptionId: string,
  medicineId: string,
  date: string,
  timing: DoseTiming,
): string {
  return `${prescriptionId}__${medicineId}__${date}__${timing}`;
}

export const prescriptionService = {
  async getPrescriptions(): Promise<Prescription[]> {
    const response = await apiClient.get<Prescription[]>(
      ENDPOINTS.PRESCRIPTIONS,
    );
    return response.data;
  },

  async getPrescriptionById(
    prescriptionId: string,
  ): Promise<Prescription | undefined> {
    const list = await this.getPrescriptions();
    return list.find(item => item.id === prescriptionId);
  },

  async getDoseCompletions(): Promise<DoseCompletionMap> {
    const saved = await storageService.getItem<DoseCompletionMap>(
      STORAGE_KEYS.DOSE_COMPLETIONS,
    );
    return saved ?? {};
  },

  /**
   * Toggles an individual dose completion state for a specific medicine + date + timing
   * without affecting other scheduled doses of the same medicine.
   */
  async toggleDoseCompletion(
    prescriptionId: string,
    medicineId: string,
    date: string,
    timing: DoseTiming,
  ): Promise<DoseCompletionMap> {
    const current = await this.getDoseCompletions();
    const key = buildDoseCompletionKey(
      prescriptionId,
      medicineId,
      date,
      timing,
    );
    const updated: DoseCompletionMap = { ...current };

    if (updated[key]) {
      delete updated[key];
    } else {
      updated[key] = new Date().toISOString();
    }

    await storageService.setItem(STORAGE_KEYS.DOSE_COMPLETIONS, updated);
    return updated;
  },
};
