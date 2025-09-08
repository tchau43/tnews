import { useQuery } from '@tanstack/react-query';
import { getPosts } from '../api/post';

export const useGetPosts = () => {
  return useQuery({
    queryKey: ['posts', 'author'],
    queryFn: getPosts,
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    placeholderData: [],
  });
};
