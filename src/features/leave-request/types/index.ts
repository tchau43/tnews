import type { SearchParams } from '@/types/api';

export enum LeaveType {
  MORNING = 'morning',
  AFTERNOON = 'afternoon',
  ALLDAY = 'all_day',
}

export enum Status {
  PENDING = 'pending',
  APPROVED = 'approved',
  REJECTED = 'rejected',
}

export enum TimeFilter {
  THIS_MONTH = 'this_month',
  LAST_MONTH = 'last_month',
  LAST_THREE_MONTHS = 'last_three_months',
  THIS_YEAR = 'this_year',
}

export interface LeaveRequest {
  id: string;
  reason: string;
  type: LeaveType;
  validFrom: string;
  validTo: string;
  status: Status;
  createdAt: string;
  updatedAt: string;
}
export interface SearchLeaveRequestParams extends SearchParams {
  filter?: TimeFilter;
  status?: Status;
}
