import apiManager from '@/managers/APIManager';
import type { Post } from '../types';
import type { APIGenericResponse, SearchParams } from '@/types/api';

const ENDPOINT = '/api/posts';

export const postApi = {
  getPosts: async (
    params?: SearchParams,
  ): Promise<APIGenericResponse<Post[]>> => {
    return apiManager.get<Post[]>(ENDPOINT, params);
  },
};
