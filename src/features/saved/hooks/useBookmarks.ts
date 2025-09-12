import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import { getBookmarks } from '../api/getBookmarks';
import type { GetBookmarksParams, QueryConfig } from '../types/api';

export const getBookmarksQueryOptions = (params: GetBookmarksParams = {}) => ({
  queryKey: ['bookmarks', params],
  queryFn: () => getBookmarks(params),
});

export const useBookmarks = (
  params: GetBookmarksParams = {},
  queryConfig?: QueryConfig<typeof getBookmarks>,
) => {
  return useQuery({
    ...getBookmarksQueryOptions(params),
    enabled: true,
    staleTime: 5 * 60 * 1000, // 5 minutes
    ...queryConfig,
  });
};

// Infinite query hook (for pagination)
export const useInfiniteBookmarks = (
  params: GetBookmarksParams = {},
  queryConfig?: QueryConfig<typeof getBookmarks>,
) => {
  return useInfiniteQuery({
    queryKey: ['bookmarks', 'infinite', params],
    queryFn: () => getBookmarks({ ...params }),
    initialPageParam: 0,
    getNextPageParam: (lastPage, allPages) => {
      // Logic để xác định có trang tiếp theo không
      if (lastPage.pagination?.afterCursor) {
        return allPages.length;
      }
      return undefined;
    },
    enabled: true,
    staleTime: 5 * 60 * 1000, // 5 minutes
    ...queryConfig,
  });
};
