import type { LeaveRequest } from '../types/types';
import apiManager from '@/managers/APIManager';

export const deleteLeaveRequest = async (id: string): Promise<LeaveRequest> => {
  const { response, error } = await apiManager.delete<LeaveRequest>(
    `/api/leave-request/${encodeURIComponent(id)}`,
  );

  if (error) {
    throw error;
  }

  return response?.data as LeaveRequest;
};
