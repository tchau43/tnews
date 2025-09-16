import { apiClient } from '@/lib/axios';
import type { ApiResponse } from '../../../saved/types/api';
import type { Bookmark } from '../../types/api';

export const deleteBookmark2 = async (
  bookmarkId: string,
): Promise<ApiResponse<Bookmark>> => {
  const { data } = await apiClient.delete<ApiResponse<Bookmark>>(
    `/api/bookmarks/${bookmarkId}`,
  );
  return data;
};
