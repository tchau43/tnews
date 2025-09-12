// src/features/saved/api/getBookmarks.ts
import apiClient from '@/lib/axios';
import type { ApiResponse, Bookmark, GetBookmarksParams } from '../types/api';

export const getBookmarks = async (
  params: GetBookmarksParams = {},
): Promise<ApiResponse<Bookmark[]>> => {
  const { data } = await apiClient.get<ApiResponse<Bookmark[]>>(
    '/api/bookmarks',
    {
      params,
    },
  );
  return data;
};

export const getBookmarks2 = async (
  params: GetBookmarksParams = {},
): Promise<ApiResponse<Bookmark[]>> => {
  const { data } = await apiClient.get<ApiResponse<Bookmark[]>>(
    '/api/bookmarks',
    {
      params,
    },
  );
  return data;
};
