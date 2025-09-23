import { useInfiniteQuery } from '@tanstack/react-query';
import { useCallback, useMemo } from 'react';
import type { APIGenericResponseData, SearchParams } from '@/types/api';
import type { Post } from '../types';
import { postApi } from '../apis/getPost';

export function usePosts(params: SearchParams) {
  const {
    source,
    q,
    sortBy = 'createdAt',
    order = 'DESC',
    limit = 10,
  } = params;

  const queryKey = useMemo(
    () => [
      'posts',
      {
        source,
        q,
        sortBy,
        order,
        limit,
      },
    ],
    [source, q, sortBy, order, limit],
  );

  const query = useInfiniteQuery({
    queryKey,
    queryFn: async ({ pageParam }): Promise<APIGenericResponseData<Post[]>> => {
      const result = await postApi.getPosts({
        ...params,
        afterCursor: pageParam ?? undefined,
        beforeCursor: undefined,
      });
      if (result.response?.statusCode !== 200) {
        throw new Error(result.error?.message || 'Failed to fetch posts');
      }
      return result.response;
    },
    initialPageParam: undefined as string | undefined,
    getNextPageParam: lastPage => lastPage.pagination?.afterCursor,
    getPreviousPageParam: firstPage => firstPage.pagination?.beforeCursor,
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
  });

  const derivedData = useMemo(() => {
    const seen = new Set<string | number>();
    const posts =
      query.data?.pages
        .flatMap(p => p.data || [])
        .filter(item => {
          const key = (item as any).id;
          if (seen.has(key)) return false;
          seen.add(key);
          return true;
        }) || [];

    const pages = query.data?.pages ?? [];
    const lastPage = pages[pages.length - 1];

    return {
      posts,
      totalRecords: lastPage?.pagination?.totalRecords || 0,
      currentPageSize: posts.length,
    };
  }, [query.data]);

  const loadMore = useCallback(() => {
    if (query.hasNextPage && !query.isFetchingNextPage) {
      query.fetchNextPage();
    }
  }, [query.hasNextPage, query.isFetchingNextPage, query.fetchNextPage]);

  return {
    ...derivedData,
    pages: query.data?.pages || [],
    fetchNextPage: query.fetchNextPage,
    fetchPreviousPage: query.fetchPreviousPage,
    refetch: query.refetch,
    loadMore,
    hasNextPage: !!query.hasNextPage,
    hasPreviousPage: !!query.hasPreviousPage,
    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isFetchingNextPage: query.isFetchingNextPage,
    isFetchingPreviousPage: query.isFetchingPreviousPage,
    isRefetching: query.isRefetching,
    error: query.error as Error | null,
  };
}

export const useInfiniteScrollPosts = usePosts;
