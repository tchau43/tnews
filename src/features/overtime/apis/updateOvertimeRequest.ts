import apiManager from '@/managers/APIManager';
import type { OvertimeRequestPayload, OvertimeRequestResponse } from '../types';

const updateOvertimeRequest = async (id: string, data: OvertimeRequestPayload): Promise<OvertimeRequestResponse> => {
  const { response, error } = await apiManager.patch<OvertimeRequestResponse>(`/api/ot-request/${id}`, data);
  // console.log('>>>>>--------url', `/api/ot-request/${id}`)
  if (error) {
    throw error;
  }
  if (!response?.data) {
    throw new Error('Malformed API response: missing data');
  }
  return response.data;
};

export default updateOvertimeRequest;