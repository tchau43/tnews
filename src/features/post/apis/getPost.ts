import apiManager from '@/managers/APIManager';
import type { GetPostsParams, Post } from '../types';
import type { APIGenericResponseData } from '@/types/api';

const ENDPOINT = '/api/posts';

export async function getPosts(params?: GetPostsParams): Promise<Post[]> {
  const res = await apiManager.get<Post[]>(ENDPOINT, params);
  if (res.response?.data) return res.response.data;
  throw res.error?.data?.details || res.error?.message || 'Failed to get posts';
}
