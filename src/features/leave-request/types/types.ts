import { SearchParams } from '@/types/api';

export interface ILeaveRequest {
  id: number;
  reason: string;
  duration: Duration;
  startTime: string;
  endTime: string;
  status: Status;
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

export type Duration = 'morning' | 'afternoon' | 'allDay';

export interface SearchLeaveRequestParams extends SearchParams {
  filter?: 'this_month' | 'last_month' | 'last_three_months' | 'this_year';
  status?: Status;
}
