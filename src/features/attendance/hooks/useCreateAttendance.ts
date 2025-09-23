import { useMutation } from '@tanstack/react-query';
import { checkIn, checkOut } from '@/features/attendance/apis/createAttendance';
import type { Attendance } from '../types/attendance';

export function useCheckIn() {
  return useMutation<Attendance, Error, boolean>({
    mutationFn: (isManually) => checkIn(isManually),
  });
}

export function useCheckOut() {
  return useMutation<Attendance, Error, boolean>({
    mutationFn: (isManually) => checkOut(isManually),
  });
}
