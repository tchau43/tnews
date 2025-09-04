import { useQuery } from '@tanstack/react-query';
import { getTopics } from '../api/topics';

export const useGetTopics = () => {
  return useQuery({
    queryKey: ['topics'],
    queryFn: getTopics,
  });
};
