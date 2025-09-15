import { useQuery } from '@tanstack/react-query';
import { getRecentNews } from '../api/getRecentNews';

export const useRecentNews = () => {
  return useQuery({
    queryKey: ['recentNews'],
    queryFn: () => getRecentNews(),
    staleTime: 12 * 60 * 60 * 1000,
  });
};
