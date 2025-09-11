import { useQuery } from '@tanstack/react-query';
import { getPublishers } from '../api/publishers';

export const useGetPublishers = () => {
  return useQuery({
    queryKey: ['publishers'],
    queryFn: getPublishers,
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });
};
