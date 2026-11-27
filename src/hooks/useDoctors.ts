import { useQuery } from '@tanstack/react-query';
import { useMemo } from 'react';
import { doctorService } from '../services/doctorService';
import { useAppControl } from '../store/AppControlContext';
import { Doctor } from '../types/doctor.types';

export interface UseDoctorsOptions {
  specialtyFilter?: string;
  searchQuery?: string;
}

export function useDoctors(options?: UseDoctorsOptions) {
  const { networkMode } = useAppControl();
  const specialtyFilter = options?.specialtyFilter ?? 'All';
  const searchQuery = (options?.searchQuery ?? '').trim().toLowerCase();

  const query = useQuery<Doctor[]>({
    queryKey: ['doctors', networkMode],
    queryFn: () => doctorService.getDoctors(),
  });

  const specialties = useMemo(() => {
    const docs = query.data ?? [];
    const set = new Set<string>(['All']);
    docs.forEach(doc => set.add(doc.specialty));
    return Array.from(set);
  }, [query.data]);

  const filteredDoctors = useMemo(() => {
    const docs = query.data ?? [];
    return docs.filter(doc => {
      const matchesSpecialty =
        !specialtyFilter ||
        specialtyFilter === 'All' ||
        doc.specialty.toLowerCase() === specialtyFilter.toLowerCase();

      const matchesSearch =
        !searchQuery ||
        doc.name.toLowerCase().includes(searchQuery) ||
        doc.specialty.toLowerCase().includes(searchQuery) ||
        doc.clinic.area.toLowerCase().includes(searchQuery);

      return matchesSpecialty && matchesSearch;
    });
  }, [query.data, specialtyFilter, searchQuery]);

  return {
    doctors: filteredDoctors,
    allDoctors: query.data ?? [],
    specialties,
    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    error: query.error,
    refetch: query.refetch,
  };
}

export function useDoctorDetails(doctorId: string) {
  const { networkMode } = useAppControl();

  return useQuery<Doctor | undefined>({
    queryKey: ['doctor', doctorId, networkMode],
    queryFn: () => doctorService.getDoctorById(doctorId),
    enabled: Boolean(doctorId),
  });
}
