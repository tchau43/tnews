import apiClient from '@/lib/axios';
import type { ApiPostBookmarkResponse, Bookmark } from '../types/api';

export const postBookmark = async (
  postId: string,
): Promise<ApiPostBookmarkResponse<Bookmark>> => {
  const { data } = await apiClient.post<ApiPostBookmarkResponse<Bookmark>>(
    '/api/bookmarks',
    {
      postId,
    },
  );
  return data;
};
