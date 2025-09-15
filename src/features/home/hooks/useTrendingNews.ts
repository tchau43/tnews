import { useQuery } from '@tanstack/react-query';
import { getTrendingNews } from '../api/getTrendingNews';

export const useTrendingNews = () => {
  return useQuery({
    queryKey: ['trendingNews'],
    queryFn: () => getTrendingNews(),
    staleTime: 12 * 60 * 60 * 1000,
  });
};
