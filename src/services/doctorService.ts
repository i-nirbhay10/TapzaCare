import { apiClient } from '../api/client';
import { ENDPOINTS } from '../api/endpoints';
import { Doctor } from '../types/doctor.types';

export const doctorService = {
  async getDoctors(): Promise<Doctor[]> {
    const response = await apiClient.get<Doctor[]>(ENDPOINTS.DOCTORS);
    return response.data;
  },

  async getDoctorById(doctorId: string): Promise<Doctor | undefined> {
    const doctors = await this.getDoctors();
    return doctors.find(doc => doc.id === doctorId);
  },
};
