import { useQuery } from '@tanstack/react-query';
import { getPosts } from '../api/post';

export const useGetPosts = (authorId?: string) => {
  return useQuery({
    queryKey: ['posts', 'author', authorId ?? 'unknown'],
    queryFn: getPosts,
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    placeholderData: [],
    enabled: !!authorId,
  });
};
