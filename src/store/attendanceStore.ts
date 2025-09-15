import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { MMKV } from 'react-native-mmkv';
import { shallow } from 'zustand/shallow';

export { shallow };

export interface AttendanceTimesState {
  date: string | null; 
  checkIn: string | null; 
  checkOut: string | null; 

  setDate: (date: string | null) => void;
  setCheckIn: (iso: string | null) => void;
  setCheckOut: (iso: string | null) => void;
  reset: () => void;
}

const attendanceMMKV = new MMKV({ id: 'teaser-attendance' });

const mmkvStorage = {
  setItem: (key: string, value: string) => attendanceMMKV.set(key, value),
  getItem: (key: string) => attendanceMMKV.getString(key) ?? null,
  removeItem: (key: string) => attendanceMMKV.delete(key),
};

export const useAttendanceStore = create<AttendanceTimesState>()(
  persist(
    (set) => ({
      date: null,
      checkIn: null,
      checkOut: null,

      setDate: (date) => set((s) => (s.date === date ? s : { date })),
      setCheckIn: (iso) => set((s) => (s.checkIn === iso ? s : { checkIn: iso })),
      setCheckOut: (iso) => set((s) => (s.checkOut === iso ? s : { checkOut: iso })),
      reset: () => set({ date: null, checkIn: null, checkOut: null }),
    }),
    {
      name: 'attendance.times.v1', 
      version: 1,
      storage: createJSONStorage(() => mmkvStorage),
      partialize: (state) => ({
        date: state.date,
        checkIn: state.checkIn,
        checkOut: state.checkOut,
      }),
    }
  )
);

export const selectCheckInOut = (s: AttendanceTimesState) => ({
  checkIn: s.checkIn,
  checkOut: s.checkOut,
});

export const selectAllTimes = (s: AttendanceTimesState) => ({
  date: s.date,
  checkIn: s.checkIn,
  checkOut: s.checkOut,
});

export const selectDate = (s: AttendanceTimesState) => s.date;
export const selectIsCheckedIn = (s: AttendanceTimesState) => !!s.checkIn && !s.checkOut;