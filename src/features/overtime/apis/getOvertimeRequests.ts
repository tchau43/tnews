import apiManager from "@/managers/APIManager";
import { ListQueryParams } from "@/types/types";

// Customize keys/filters as needed for this endpoint
export type GetOTRequestsParams = ListQueryParams<
  'createdAt' | 'startDateTime' | 'endDateTime' | 'status',
  {
    status?: 'PENDING' | 'APPROVED' | 'REJECTED';
    filter?: string;
  }
>;

export const getOvertimeRequests = async (params?: GetOTRequestsParams) => {
  const { response, error } = await apiManager.get('/api/ot-request', params);
  if (error) {
    throw error;
  }
  return response;
};