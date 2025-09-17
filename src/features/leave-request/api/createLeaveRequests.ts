import apiManager from '@/managers/APIManager';
import { LeaveRequest } from '../types/types';
import { CreateLeaveRequestForm } from '../types/schema';

export type CreateLeaveRequestPayload = {
  validFrom: string;
  validTo: string;
  type: string;
  reason: string;
};

export const createLeaveRequest = async (
  payload: CreateLeaveRequestForm,
): Promise<LeaveRequest> => {
  const { response, error } = await apiManager.post<LeaveRequest>(
    '/api/leave-request',
    payload,
  );

  if (error) {
    throw error;
  }

  return response?.data as LeaveRequest;
};
