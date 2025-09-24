import type { SearchLeaveRequestParams } from '@/features/leave-request/types';

export const leaveRequestKeys = {
  all: ['leaveRequests'] as const,
  lists: () => [...leaveRequestKeys.all, 'list'] as const,
  list: (params: SearchLeaveRequestParams) =>
    [...leaveRequestKeys.lists(), params] as const,
};
