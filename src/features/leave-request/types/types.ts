import { SearchParams } from '@/types/api';

export type LeaveType = 'morning' | 'afternoon' | 'all_day';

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

export type Status = (typeof STATUS)[keyof typeof STATUS];

export const TIME_FILTERS = {
  this_month: 'this_month',
  last_month: 'last_month',
  last_three_months: 'last_three_months',
  this_year: 'this_year',
} as const;
export type TimeFilter = keyof typeof TIME_FILTERS;

export interface LeaveRequest {
  id: string;
  reason: string;
  type: LeaveType;
  validFrom: string;
  validTo: string;
  status: Status;
}
export interface SearchLeaveRequestParams extends SearchParams {
  filter?: TimeFilter;
  status?: Status;
}
