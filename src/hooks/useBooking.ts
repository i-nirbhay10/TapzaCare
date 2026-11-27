import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { bookingService } from '../services/bookingService';
import { useAppControl } from '../store/AppControlContext';
import {
  ApiHttpError,
  BookingRecord,
  BookingRequest,
  GroupedSlots,
  TimeSlot,
} from '../types/booking.types';

export function useDoctorSlots(doctorId: string, date: string, enabled = true) {
  const { networkMode } = useAppControl();

  return useQuery<GroupedSlots>({
    queryKey: ['slots', doctorId, date, networkMode],
    queryFn: () => bookingService.getGroupedSlots(doctorId, date),
    enabled: enabled && Boolean(doctorId) && Boolean(date),
  });
}

export function useBookingsList() {
  const { networkMode } = useAppControl();

  return useQuery<BookingRecord[]>({
    queryKey: ['bookings', networkMode],
    queryFn: () => bookingService.getBookings(),
  });
}

interface OptimisticSlotContext {
  previousSlots?: GroupedSlots;
  queryKey: unknown[];
}

export function useCreateBooking() {
  const queryClient = useQueryClient();
  const { networkMode } = useAppControl();
  const [optimisticSlotId, setOptimisticSlotId] = useState<string | null>(null);
  const [conflictError, setConflictError] = useState<string | null>(null);
  const [generalError, setGeneralError] = useState<string | null>(null);

  const markSlotUnavailableInGroup = (
    grouped: GroupedSlots,
    slotId: string,
  ): GroupedSlots => {
    const updateList = (list: TimeSlot[]) =>
      list.map(s => (s.id === slotId ? { ...s, isAvailable: false } : s));
    return {
      morning: updateList(grouped.morning),
      afternoon: updateList(grouped.afternoon),
      evening: updateList(grouped.evening),
    };
  };

  const mutation = useMutation<
    BookingRecord,
    Error,
    BookingRequest,
    OptimisticSlotContext
  >({
    mutationFn: (request: BookingRequest) =>
      bookingService.createBooking(request),

    onMutate: async (request: BookingRequest) => {
      setConflictError(null);
      setGeneralError(null);
      setOptimisticSlotId(request.slotId);

      const dateKey = request.date ?? '2026-11-28';
      const queryKey = ['slots', request.doctorId, dateKey, networkMode];

      await queryClient.cancelQueries({ queryKey });
      const previousSlots = queryClient.getQueryData<GroupedSlots>(queryKey);

      if (previousSlots) {
        queryClient.setQueryData<GroupedSlots>(
          queryKey,
          markSlotUnavailableInGroup(previousSlots, request.slotId),
        );
      }

      return { previousSlots, queryKey };
    },

    onSuccess: async () => {
      setOptimisticSlotId(null);
      await queryClient.invalidateQueries({ queryKey: ['slots'] });
      await queryClient.invalidateQueries({ queryKey: ['bookings'] });
    },

    onError: async (error, _request, context) => {
      setOptimisticSlotId(null);

      // Restore previous slot state before refetching authoritative server state
      if (context?.previousSlots && context?.queryKey) {
        queryClient.setQueryData(context.queryKey, context.previousSlots);
      }

      if (error instanceof ApiHttpError && error.status === 409) {
        setConflictError(error.message);
        // Refresh slots so the taken slot is reflected as unavailable
        await queryClient.invalidateQueries({ queryKey: ['slots'] });
      } else {
        setGeneralError(
          error instanceof Error
            ? error.message
            : 'Unable to complete booking right now.',
        );
      }
    },
  });

  const clearBookingErrors = () => {
    setConflictError(null);
    setGeneralError(null);
  };

  return {
    createBooking: mutation.mutateAsync,
    isPending: mutation.isPending,
    optimisticSlotId,
    conflictError,
    generalError,
    clearBookingErrors,
  };
}
