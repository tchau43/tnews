import type { INews } from '@/features/news/types/type';
import apiManager from '@/managers/APIManager';

export interface SearchNewsParams {
  afterCursor?: string;
  beforeCursor?: string;
  limit?: number;
  q?: string;
  sortBy?: string;
  order?: string;
  source?: string;
}

export const searchNews = async ({
  afterCursor,
  beforeCursor,
  limit,
  q,
  sortBy,
  order,
  source,
}: SearchNewsParams): Promise<INews[]> => {
  const params = new URLSearchParams();

  if (afterCursor) params.append('afterCursor', afterCursor);
  if (beforeCursor) params.append('beforeCursor', beforeCursor);
  if (limit) params.append('limit', limit.toString());
  if (q) params.append('q', q);
  if (sortBy) params.append('sortBy', sortBy);
  if (order) params.append('order', order);
  if (source) params.append('source', source);

  const url = `https://strong-finch-curious.ngrok-free.app/api/posts?${params.toString()}`;

  const { response, error } = await apiManager.get<INews[]>(url);

  if (error) {
    throw error;
  }

  return response?.data || [];
};
