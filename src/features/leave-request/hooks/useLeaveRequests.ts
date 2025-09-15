import { useQuery } from '@tanstack/react-query';
import { ILeaveRequest, Status } from '../types/types';
import { getLeaveRequests } from '../api/getLeaveRequests';

export function useLeaveRequestsQuery(variables: { time: string }) {
  const { time } = variables;
  return useQuery<ILeaveRequest[], Error>({
    queryKey: ['leaveRequests', time],
    queryFn: () => getLeaveRequests({ time }),
  });
}
