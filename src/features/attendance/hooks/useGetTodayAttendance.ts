import { useQuery } from '@tanstack/react-query';
import { getTodayAttendance } from '../apis/getTodayAttendance';
import type { Attendance } from '../types/attendance';

export type AttendanceBrief = {
  checkIn: string | null;
  checkOut: string | null;
};

export function useTodayAttendance() {
  return useQuery<Attendance | null, Error, AttendanceBrief>({
    queryKey: ['attendance', 'current'],
    queryFn: getTodayAttendance,
    select: att => ({
      checkIn: att?.checkIn ?? null,
      checkOut: att?.checkOut ?? null,
    }),
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
  });
}
