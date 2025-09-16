import type { ApiResponse, Bookmark } from '@/features/saved/types/api';
import { apiClient } from '@/lib/axios';

export const postBookmark = async (
  postId: string,
): Promise<ApiResponse<Bookmark>> => {
  const { data } = await apiClient.post<ApiResponse<Bookmark>>(
    '/api/bookmarks',
    {
      postId,
    },
  );
  console.log('🚀 ~ postBookmark ~ data:', data);

  return data;
};
