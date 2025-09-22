export interface Attendance {
  id: string;
  createdAt: string;
  updatedAt: string;
  checkIn: string | null;           
  checkOut: string | null;         
  isCheckInManually: boolean;
  isCheckOutManually: boolean;
}

export type AttendanceType = 'checkin' | 'checkout';