import { getTodayAttendance } from '@/features/attendance/apis/getTodayAttendance';
import type { Attendance } from '@/features/attendance/types/attendance';
import { useQuery } from '@tanstack/react-query';


export function useTodayAttendance() {
  return useQuery<Attendance | null, Error>({
    queryKey: ['attendance', 'today'],
    queryFn: getTodayAttendance,
  });
}
