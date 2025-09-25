import type { PaginationInfo, User } from '@/types/types';

// Use shared User type from '@/types/types'

// OT Request types
export interface OTRequest {
  id: string;
  createdAt: string;
  updatedAt: string;
  startDateTime: string;
  endDateTime: string;
  reason: string;
  status: OTStatus;
  durationHours: number;
  approvedBy: User | null;
  rejectedBy: User | null;
}

// Create OT Request payload
export interface OvertimeRequestPayload {
  startDateTime: string;
  endDateTime: string;
  reason: string;
}

export type OTStatus = 'pending' | 'approved' | 'rejected';

export type ISOYearMonth = `${number}${number}${number}${number}-${number}${number}`;

// API filtering periods used by UI and backend
export type OTListFilter = 'this_month' | 'last_month' | 'last_three_months' | 'this_year';

// Params shape aligned with getOvertimeRequests usage
export interface GetOTRequestsParams {
  status?: OTStatus;
  filter?: OTListFilter;
  limit?: number;
  sortBy?: 'createdAt' | 'startDateTime' | 'endDateTime';
  order?: 'ASC' | 'DESC';
}

// OT Request API Response
export interface OvertimeRequestListResponse {
  data: OTRequest[];
  pagination?: PaginationInfo;
}

// OT Request API Response (single item)
export interface OvertimeRequestResponse {
  data: OTRequest;
}
