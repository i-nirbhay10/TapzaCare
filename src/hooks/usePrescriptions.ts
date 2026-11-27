import { useQuery } from '@tanstack/react-query';
import { useCallback, useEffect, useState } from 'react';
import {
  buildDoseCompletionKey,
  prescriptionService,
} from '../services/prescriptionService';
import { useAppControl } from '../store/AppControlContext';
import {
  DoseCompletionMap,
  DoseTiming,
  Prescription,
} from '../types/prescription.types';
import { getTodayIsoDate } from '../utils/dateUtils';

export function usePrescriptions() {
  const { networkMode } = useAppControl();
  const [completions, setCompletions] = useState<DoseCompletionMap>({});
  const todayDate = getTodayIsoDate();

  const query = useQuery<Prescription[]>({
    queryKey: ['prescriptions', networkMode],
    queryFn: () => prescriptionService.getPrescriptions(),
  });

  useEffect(() => {
    let mounted = true;
    prescriptionService.getDoseCompletions().then(saved => {
      if (mounted) {
        setCompletions(saved);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  const isDoseTaken = useCallback(
    (
      prescriptionId: string,
      medicineId: string,
      timing: DoseTiming,
      date: string = todayDate,
    ): boolean => {
      const key = buildDoseCompletionKey(
        prescriptionId,
        medicineId,
        date,
        timing,
      );
      return Boolean(completions[key]);
    },
    [completions, todayDate],
  );

  const toggleDose = useCallback(
    async (
      prescriptionId: string,
      medicineId: string,
      timing: DoseTiming,
      date: string = todayDate,
    ): Promise<void> => {
      const updated = await prescriptionService.toggleDoseCompletion(
        prescriptionId,
        medicineId,
        date,
        timing,
      );
      setCompletions(updated);
    },
    [todayDate],
  );

  return {
    prescriptions: query.data ?? [],
    completions,
    todayDate,
    isDoseTaken,
    toggleDose,
    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    error: query.error,
    refetch: query.refetch,
  };
}
