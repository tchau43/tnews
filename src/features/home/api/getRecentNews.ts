import type { INews } from '@/features/news/types/type';

export const getRecentNews = async (): Promise<INews[]> => {
  try {
    const res = await fetch(
      'https://strong-finch-curious.ngrok-free.app/api/posts/recent',
    );

    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }
    const data = await res.json();
    return data.data;
  } catch (error) {
    console.error('Failed to fetch recent news:', error);
    return [];
  }
};
