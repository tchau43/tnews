import { useQuery } from '@tanstack/react-query';
import { getTrendingNews } from '../api/getTrendingNews';

export const useTrendingNews = () => {
  return useQuery({
    queryKey: ['recentNews'],
    queryFn: () => getTrendingNews(),
    staleTime: 12,
  });
};
