// src/features/saved/api/getBookmarks.ts
import apiClient from '@/lib/axios';
import type {
  ApiGetBookmarkResponse,
  Bookmark,
  GetBookmarksParams,
} from '../types/api';

export const getBookmarks = async (
  params: GetBookmarksParams = {},
): Promise<ApiGetBookmarkResponse<Bookmark[]>> => {
  const { data } = await apiClient.get<ApiGetBookmarkResponse<Bookmark[]>>(
    '/api/bookmarks',
    {
      params,
    },
  );
  return data;
};

export const getBookmarks2 = async (
  params: GetBookmarksParams = {},
): Promise<ApiGetBookmarkResponse<Bookmark[]>> => {
  const { data } = await apiClient.get<ApiGetBookmarkResponse<Bookmark[]>>(
    '/api/bookmarks',
    {
      params,
    },
  );
  return data;
};
