import { useQuery } from '@tanstack/react-query';
import { getPublisherDetail } from '../api/publisher';

export const useGetPublisherDetail = (id?: string) => {
  return useQuery({
    queryKey: ['publisher-detail', id ?? 'unknown'],
    queryFn: () => getPublisherDetail(id ?? ''),
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    enabled: !!id,
  });
};
