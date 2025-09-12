import { useMutation } from '@tanstack/react-query';
import { searchNews, SearchNewsParams } from '../api/searchNews';
import type { INews } from '../types';

export function useSearchNewsMutation() {
  return useMutation<INews[], Error, SearchNewsParams>({
    mutationFn: searchNews,
  });
}
