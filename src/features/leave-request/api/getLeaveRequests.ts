import type { LeaveRequest, SearchLeaveRequestParams } from '../types/types';
import apiManager from '@/managers/APIManager';

export const getLeaveRequests = async ({
  afterCursor,
  beforeCursor,
  limit,
  q,
  sortBy,
  order,
  filter,
  status,
}: SearchLeaveRequestParams): Promise<LeaveRequest[]> => {
  const params = new URLSearchParams();

  if (afterCursor) params.append('afterCursor', afterCursor);
  if (beforeCursor) params.append('beforeCursor', beforeCursor);
  if (limit != null) params.append('limit', String(limit));
  if (q?.trim()) params.append('q', q.trim());
  if (sortBy) params.append('sortBy', sortBy);
  if (order) params.append('order', order);
  if (filter) params.append('filter', filter);
  if (status) params.append('status', status);

  // const { response, error } = await apiManager.get<LeaveRequest[]>(
  //   '/api/leave-request',
  //   { params },
  // );

  // if (error) {
  //   throw error;
  // }

  // return response?.data ?? [];

  const leaveRequests: LeaveRequest[] = [
    {
      id: 1,
      status: 'pending',
      duration: 'morning',
      startTime: '06/09/2025',
      endTime: '06/09/2025',
      reason:
        'Em xin nghỉ có việc phải về quê ạ Em xin nghỉ có việc phải về quê ạEm xin nghỉ có việc phải về quê ạ',
    },
    {
      id: 2,
      status: 'pending',
      duration: 'afternoon',
      startTime: '06/09/2025',
      endTime: '06/09/2025',
      reason:
        'Em xin nghỉ có việc phải về quê ạ Em xin nghỉ có việc phải về quê ạEm xin nghỉ có việc phải về quê ạ',
    },
    {
      id: 3,
      status: 'pending',
      duration: 'allDay',
      startTime: '06/09/2025',
      endTime: '06/09/2025',
      reason:
        'Em xin nghỉ có việc phải về quê ạ Em xin nghỉ có việc phải về quê ạEm xin nghỉ có việc phải về quê ạ',
    },
    {
      id: 4,
      status: 'approved',
      duration: 'morning',
      startTime: '06/09/2025',
      endTime: '06/09/2025',
      reason:
        'Em xin nghỉ có việc phải về quê ạ Em xin nghỉ có việc phải về quê ạEm xin nghỉ có việc phải về quê ạ',
    },
    {
      id: 5,
      status: 'approved',
      duration: 'afternoon',
      startTime: '06/09/2025',
      endTime: '06/09/2025',
      reason:
        'Em xin nghỉ có việc phải về quê ạ Em xin nghỉ có việc phải về quê ạEm xin nghỉ có việc phải về quê ạ',
    },
    {
      id: 6,
      status: 'approved',
      duration: 'allDay',
      startTime: '06/09/2025',
      endTime: '06/09/2025',
      reason:
        'Em xin nghỉ có việc phải về quê ạ Em xin nghỉ có việc phải về quê ạEm xin nghỉ có việc phải về quê ạ',
    },
    {
      id: 7,
      status: 'rejected',
      duration: 'morning',
      startTime: '06/09/2025',
      endTime: '06/09/2025',
      reason:
        'Em xin nghỉ có việc phải về quê ạ Em xin nghỉ có việc phải về quê ạEm xin nghỉ có việc phải về quê ạ',
    },
    {
      id: 8,
      status: 'rejected',
      duration: 'afternoon',
      startTime: '06/09/2025',
      endTime: '06/09/2025',
      reason:
        'Em xin nghỉ có việc phải về quê ạ Em xin nghỉ có việc phải về quê ạEm xin nghỉ có việc phải về quê ạ',
    },
    {
      id: 9,
      status: 'rejected',
      duration: 'allDay',
      startTime: '06/09/2025',
      endTime: '06/09/2025',
      reason:
        'Em xin nghỉ có việc phải về quê ạ Em xin nghỉ có việc phải về quê ạEm xin nghỉ có việc phải về quê ạ',
    },
  ];

  return leaveRequests;
};
