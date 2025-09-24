import apiManager from '@/managers/APIManager';
import type { CreateLeaveRequestForm } from '../types/schema';
import type { LeaveRequest } from '../types';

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
