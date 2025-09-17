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
  durationHours: string;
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

export interface OTRequestFilters {
  status?: OTStatus;
  month?: string;
}

// Pagination response from API
export interface PaginationInfo {
  limit: number;
  afterCursor?: string;
  beforeCursor?: string;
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
