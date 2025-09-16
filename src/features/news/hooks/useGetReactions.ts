// src/features/news/hooks/useGetReactions.ts
import { GetReactionsParams } from '@/features/saved/types/api';
import { useQuery } from '@tanstack/react-query';
import { getReactions } from '../api/Reactions/getReactions';
export const useGetReactions = (params: GetReactionsParams) => {
  return useQuery({
    queryKey: ['reactions', params],
    queryFn: () => getReactions(params),
    staleTime: 5 * 60 * 1000,
  });
};
