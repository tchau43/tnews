import { useQuery } from '@tanstack/react-query';
import { getSuggestCreators } from '../api/getSuggestCreator';

const STALE_TIME = 1000 * 60 * 60;

export const useSuggestedCreators = () => {
  return useQuery({
    queryKey: ['suggest-creators'],
    queryFn: getSuggestCreators,
    staleTime: STALE_TIME,
  });
};
