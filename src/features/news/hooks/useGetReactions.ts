// src/features/news/hooks/useGetReactions.ts
import type { Reactions } from '@/features/saved/types/api';
import { useQuery } from '@tanstack/react-query';
import { getReactions } from '../api/Reactions/getReactions';
export type Params = { reactionsId: Reactions; type?: string };

export const useGetReactions = (params: Params) => {
  return useQuery({
    queryKey: ['reactions', params],
    queryFn: () => getReactions(params),
    enabled: !!params?.reactionsId,
    staleTime: 5 * 60 * 1000,
  });
};
