import { useQuery } from '@tanstack/react-query';
import type { LeaveRequest, SearchLeaveRequestParams } from '../types';
import { getLeaveRequests } from '../api/getLeaveRequests';
import { leaveRequestKeys } from '@/types/queryKey';

export function useLeaveRequestsQuery(params: SearchLeaveRequestParams) {
  return useQuery<LeaveRequest[], Error>({
    queryKey: leaveRequestKeys.list(params),
    queryFn: () => getLeaveRequests(params),
    staleTime: 0,
  });
}
