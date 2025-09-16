import type { INews } from '@/features/news/types/type';
import apiManager from '@/managers/APIManager';

export const getTrendingNews = async (): Promise<INews[]> => {
  const { response, error } = await apiManager.get<INews[]>(
    '/api/posts/trending',
  );

  if (error) {
    throw error;
  }

  return response?.data ?? [];
};
