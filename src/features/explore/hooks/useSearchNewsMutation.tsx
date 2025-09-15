import { useMutation } from '@tanstack/react-query';
import { searchNews, SearchNewsParams } from '../api/searchNews';
import { INews } from '@/features/news/types/type';

export function useSearchNewsMutation() {
  return useMutation<INews[], Error, SearchNewsParams>({
    mutationFn: searchNews,
  });
}
