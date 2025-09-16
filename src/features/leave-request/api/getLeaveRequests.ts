import type { ILeaveRequest, SearchLeaveRequestParams } from '../types/types';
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
}: SearchLeaveRequestParams): Promise<ILeaveRequest[]> => {
  const params = new URLSearchParams();

  if (afterCursor) params.append('afterCursor', afterCursor);
  if (beforeCursor) params.append('beforeCursor', beforeCursor);
  if (limit != null) params.append('limit', String(limit));
  if (q?.trim()) params.append('q', q.trim());
  if (sortBy) params.append('sortBy', sortBy);
  if (order) params.append('order', order);
  if (filter) params.append('filter', filter);
  if (status) params.append('status', status);

  const { response, error } = await apiManager.get<ILeaveRequest[]>(
    '/api/posts/trending',
    { params },
  );

  if (error) {
    throw error;
  }

  return response?.data ?? [];
};
