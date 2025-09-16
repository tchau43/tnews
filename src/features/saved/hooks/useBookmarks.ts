import { useQuery } from '@tanstack/react-query';
import { getBookmarks } from '../api/getBookmarks';
import type { GetBookmarksParams, QueryConfig } from '../types/api';

export const useBookmarks = (
  params: GetBookmarksParams = {},
  queryConfig?: QueryConfig<typeof getBookmarks>,
) => {
  return useQuery({
    queryKey: ['bookmarks', params],
    queryFn: () => getBookmarks(params),
    enabled: true,
    staleTime: 5 * 60 * 1000, // 5 minutes
    ...queryConfig,
  });
};
