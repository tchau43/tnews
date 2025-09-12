import apiClient from '@/lib/axios';
import type { ApiDeleteBookmarkResponse } from '../../saved/types/api';
import type { Bookmark } from '../types/api';

export const deleteBookmark2 = async (
  bookmarkId: string,
): Promise<ApiDeleteBookmarkResponse<Bookmark>> => {
  const { data } = await apiClient.delete<ApiDeleteBookmarkResponse<Bookmark>>(
    `api/bookmarks/${bookmarkId}`,
  );
  return data;
};
