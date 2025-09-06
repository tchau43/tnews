import { useQuery } from '@tanstack/react-query';
import { getTrendingTopics } from '../api/getTrendingTopics';

const STALE_TIME = 1000 * 60 * 60;

export const useTrendingTopics = () => {
  return useQuery({
    queryKey: ['trending-topics'],
    queryFn: getTrendingTopics,
    staleTime: STALE_TIME,
  });
};
