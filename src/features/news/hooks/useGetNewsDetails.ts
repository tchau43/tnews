import { useQuery } from '@tanstack/react-query';
import type { GetParamsPostDetails } from '../../saved/types/api';
import { getNewsDetails } from '../api/NewsDetails/getNewsDetails';
export const useGetNewsDetails = (params: GetParamsPostDetails) => {
  return useQuery({
    queryKey: ['newsDetails', params],
    queryFn: () => getNewsDetails(params),
    staleTime: 5 * 60 * 1000,
  });
};
