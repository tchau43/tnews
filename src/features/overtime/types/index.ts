import { PaginationInfo } from "@/types/types";


// User/Approver types for OT
export interface User {
  id: string;
  createdAt: string;
  updatedAt: string;
  discordId: string;
  email: string;
  name: string;
  phone: string;
}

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
  approvedBy?: User | null;
  rejectedBy?: User | null;
}

// Create OT Request payload
export interface OvertimeRequestPayload {
  startDateTime: string;
  endDateTime: string;
  reason: string;
}

export type OTStatus = 'pending' | 'approved' | 'rejected';

export type ISOYearMonth = `${number}${number}${number}${number}-${number}${number}`;
export interface OTRequestFilters {
  status?: OTStatus;
  month?: ISOYearMonth;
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
