import { useQuery } from '@tanstack/react-query';
import type { Post } from '../types';
import { getPosts } from '../apis/getPost';

export function useFirstPost() {
  return useQuery({
    queryKey: ['posts', 'first'],
    queryFn: async (): Promise<Post | null> => {
      const response = await getPosts({ limit: 1 });
      return response[0];
    },
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  });
}
