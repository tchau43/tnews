import { useQuery } from '@tanstack/react-query';
import { getPublisherDetail } from '../api/publisher';

export const useGetPublisherDetail = () => {
  return useQuery({
    queryKey: ['publisher-detail'],
    queryFn: getPublisherDetail,
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });
};
