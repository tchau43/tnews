import z from 'zod';

export interface User {}

export interface LeaveRequest {
  id: number;
  validFrom: string;
  validTo: string;
  reason: string;
  type: LeaveType;
  status: Status;
  approvedBy?: User;
  rejectedBy?: User;
  createdAt?: string;
  updatedAt?: string;
}

export const TIME_FILTERS = {
  thisMonth: 'thisMonth',
  lastMonth: 'lastMonth',
  lastThreeMonths: 'lastThreeMonths',
  thisYear: 'thisYear',
} as const;

export type TimeFilter = keyof typeof TIME_FILTERS;

export const STATUS = {
  pending: 'pending',
  approved: 'approved',
  rejected: 'rejected',
} as const;

export type Status = keyof typeof STATUS;

export type LeaveType = 'morning' | 'afternoon' | 'all_day';
