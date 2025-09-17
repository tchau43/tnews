import apiManager from '@/managers/APIManager';
import type { OvertimeRequestPayload, OvertimeRequestResponse } from '../types';

export const createOvertimeRequest = async (data: OvertimeRequestPayload): Promise<OvertimeRequestResponse> => {
  const { response, error } = await apiManager.post<OvertimeRequestResponse>('/api/ot-request', data);
  if (error) {
    throw error;
  }
  if (!response?.data) {
    throw new Error('Empty response from createOvertimeRequest');
  }
  return response.data;
};