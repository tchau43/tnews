import { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { format } from 'date-fns';
import { getTodayAttendance } from '../apis/getTodayAttendance';
import type { Attendance } from '../types/attendance';
import { useAttendanceStore } from '@/store/attendanceStore';

export function useTodayAttendance() {
  const storeDate = useAttendanceStore(s => s.date);
  const setDate = useAttendanceStore(s => s.setDate);
  const setCheckIn = useAttendanceStore(s => s.setCheckIn);
  const setCheckOut = useAttendanceStore(s => s.setCheckOut);

  const query = useQuery<Attendance | null, Error>({
    queryKey: ['attendance', 'today'],
    queryFn: getTodayAttendance,
  });

  useEffect(() => {
    if (!query.isSuccess) return;

    const att = query.data;
    const todayId = format(new Date(), 'yyyy-MM-dd');

    if (att) {
      setDate(todayId);
      setCheckIn(att.checkIn);
      setCheckOut(att.checkOut);
    } else {
      if (storeDate !== todayId) {
        setDate(todayId);
        setCheckIn(null);
        setCheckOut(null);
      }
    }
  }, [query.isSuccess, query.data]);

  return query;
}
