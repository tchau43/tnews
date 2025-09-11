import { useQuery } from '@tanstack/react-query';
import { getPosts } from '../api/post';
import type { Post } from '../types/post';

export const useGetPosts = (authorId?: string) => {
  return useQuery<readonly Post[]>({
    queryKey: ['posts', 'author', authorId ?? 'unknown'],
    queryFn: () => getPosts(authorId!),
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    placeholderData: [] as const,
    enabled: !!authorId,
  });
};
