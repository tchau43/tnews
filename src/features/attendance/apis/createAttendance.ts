import apiManager from '@/managers/APIManager';
import type { AttendanceType, Attendance } from '../types/attendance';

const ENDPOINT = '/api/attendance'; 

export async function createAttendance(
  type: AttendanceType,
  isManually = false,
): Promise<Attendance> {
  const res = await apiManager.post<Attendance>(ENDPOINT, { type, isManually });

  if (res.response?.data) return res.response.data;
  throw new Error(res.error?.message || 'Failed to create attendance');
}

export function checkIn(isManually = false) {
  return createAttendance('checkin', isManually);
}

export function checkOut(isManually = false) {
  return createAttendance('checkout', isManually);
}