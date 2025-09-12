import { searchNews } from '../api/searchNews';
import { useMutation } from '@tanstack/react-query';
import type { INews } from '../types';

export function useSearchNewsMutation() {
  return useMutation<INews[], Error, { searchText?: string }>({
    mutationFn: searchNews,
  });
}
