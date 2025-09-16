import { useMutation } from '@tanstack/react-query';
import type { ILeaveRequest, SearchLeaveRequestParams } from '../types/types';
import { getLeaveRequests } from '../api/getLeaveRequests';

export function useLeaveRequestsMutation() {
  return useMutation<ILeaveRequest[], Error, SearchLeaveRequestParams>({
    mutationFn: getLeaveRequests,
  });
}
