import { useMutation } from '@tanstack/react-query';
import { searchNews } from '../api/searchNews';

export function useSearchNewsMutation() {
  return useMutation({
    mutationFn: searchNews,
  });
}
