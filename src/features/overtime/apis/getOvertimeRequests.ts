import apiManager from "@/managers/APIManager";
import { ListQueryParams } from "@/types/types";

// Customize keys/filters as needed for this endpoint
export type GetOTRequestsParams = ListQueryParams<
  'createdAt' | 'startDateTime' | 'endDateTime' | 'status',
  {
    status?: 'pending' | 'approved' | 'rejected';
    filter?: 'this_month' | 'last_month' | 'last_three_months' | 'this_year';
  }
>;

export const getOvertimeRequests = async (params?: GetOTRequestsParams) => {
  const { response, error } = await apiManager.get('/api/ot-request', params);
  if (error) {
    // console.log('>>>>>>>>>>>getOvertimeRequests error', error);
    throw error;
  }
  // console.log('>>>>>>>>>>>getOvertimeRequests response', response);
  return response;
};