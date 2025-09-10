export interface OTRequest {
  id: string;
  date: string;
  startTime: string;
  endTime: string;
  reason: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
  approvedBy?: string;
  rejectedBy?: string;
  reviewedAt?: string;
}

export type OTStatus = 'pending' | 'approved' | 'rejected';

export interface OTRequestFilters {
  status?: OTStatus;
  month?: string;
}
