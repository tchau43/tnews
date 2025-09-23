import { useQuery } from '@tanstack/react-query';
import { postApi } from '../apis/getPost';

export function useFirstPost() {
  return useQuery({
    queryKey: ['posts', 'first'],
    queryFn: () => postApi.getPosts({ limit: 1 }),
    select: (res) => res.response?.data?.[0] ?? null,
    staleTime: 0,
    gcTime: 0,
    refetchOnMount: 'always',
  });
}
