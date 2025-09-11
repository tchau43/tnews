import type { RecentNewsItem } from '../types';

export const getTrendingNews = async (): Promise<RecentNewsItem[]> => {
  try {
    const res = await fetch(
      'https://strong-finch-curious.ngrok-free.app/api/posts/trending',
    );

    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }
    const data = await res.json();
    console.log('data: ', data.data);
    return data.data;
  } catch (error) {
    console.error('Failed to fetch trending news:', error);
    return [];
  }
};
