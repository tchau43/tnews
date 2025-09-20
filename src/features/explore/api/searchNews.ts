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
  if (limit != null) params.append('limit', String(limit));
  if (q?.trim()) params.append('q', q.trim());
  if (sortBy) params.append('sortBy', sortBy);
  if (order) params.append('order', order);
  if (source) params.append('source', source);

  const { response, error } = await apiManager.get<INews[]>(
    '/api/posts',
    params,
  );

  if (error) {
    throw error;
  }

  return response?.data ?? [];
};
