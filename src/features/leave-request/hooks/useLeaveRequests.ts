import { useQuery } from '@tanstack/react-query';
import type { LeaveRequest, SearchLeaveRequestParams } from '../types/types';
import { getLeaveRequests } from '../api/getLeaveRequests';

export function useLeaveRequestsQuery(params: SearchLeaveRequestParams) {
  return useQuery<LeaveRequest[], Error>({
    queryKey: ['leaveRequests', params],
    queryFn: () => getLeaveRequests(params),
    staleTime: 0,
  });
}
