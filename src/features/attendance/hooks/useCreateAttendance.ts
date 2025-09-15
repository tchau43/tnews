import { useMutation, useQueryClient } from '@tanstack/react-query';
import { checkIn, checkOut } from '@/features/attendance/apis/createAttendance';
import type { Attendance } from '../types/attendance';
import { useAttendanceStore } from '@/store/attendanceStore';

export function useCheckIn() {
  const setCheckIn = useAttendanceStore(s => s.setCheckIn);
  const qc = useQueryClient();

  return useMutation<Attendance, Error, boolean>({
    mutationKey: ['attendance', 'check-in'],
    mutationFn: isManually => checkIn(isManually),
    onSuccess: data => {
      setCheckIn(data.checkIn);
      qc.invalidateQueries({ queryKey: ['attendance', 'today'] });
    },
  });
}

export function useCheckOut() {
  const setCheckOut = useAttendanceStore(s => s.setCheckOut);
  const qc = useQueryClient();

  return useMutation<Attendance, Error, boolean>({
    mutationKey: ['attendance', 'check-out'],
    mutationFn: isManually => checkOut(isManually),
    onSuccess: data => {
      setCheckOut(data.checkOut);
      qc.invalidateQueries({ queryKey: ['attendance', 'today'] });
    },
  });
}
