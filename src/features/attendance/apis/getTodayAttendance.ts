import apiManager from '@/managers/APIManager';
import type { Attendance } from '../types/attendance';
import type { APIGenericResponse } from '@/types/api';

export async function getTodayAttendance(): Promise<Attendance | null> {
  const res: APIGenericResponse<Attendance> =
    await apiManager.get<Attendance>('/api/attendance/today');


  if (res.response?.data) {
    console.log('today',res.response.data);
    return res.response.data;
  }

  if (res.error?.status === 404) {
    return null;
  }

  throw new Error(res.error?.message || 'Failed to fetch today attendance');
}
