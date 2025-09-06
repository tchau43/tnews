import { useQuery } from '@tanstack/react-query';
import { getAuthorDetail } from '../api/author';

export const useGetAuthorDetail = () => {
  return useQuery({
    queryKey: ['author-detail'],
    queryFn: getAuthorDetail,
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });
};
