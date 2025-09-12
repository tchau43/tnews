import type { INews } from '../types';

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
  try {
    const params = new URLSearchParams();

    if (afterCursor) params.append('afterCursor', afterCursor);
    if (beforeCursor) params.append('beforeCursor', beforeCursor);
    if (limit) params.append('limit', limit.toString());
    if (q) params.append('q', q);
    if (sortBy) params.append('sortBy', sortBy);
    if (order) params.append('order', order);
    if (source) params.append('source', source);

    const url = `https://strong-finch-curious.ngrok-free.app/api/posts?${params.toString()}`;

    const res = await fetch(url);

    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }

    const data = await res.json();
    return data.data as INews[];
  } catch (error) {
    console.error('Failed to fetch recent news:', error);
    return [];
  }
};
