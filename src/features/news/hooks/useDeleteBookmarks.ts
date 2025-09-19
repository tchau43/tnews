import type {
  ApiResponse,
  Bookmark,
  PostDetail,
} from '@/features/saved/types/api';
import {
  useMutation,
  useQueryClient,
  type QueryKey,
} from '@tanstack/react-query';
import { deleteBookmark2 } from '../api/Bookmarks/deleteBookmarks';

export const useDeleteBookmarks = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (bookmarkId: string) => deleteBookmark2(bookmarkId),

    onMutate: async bookmarkId => {
      await Promise.all([
        qc.cancelQueries({ queryKey: ['newsDetails'] }),
        qc.cancelQueries({ queryKey: ['bookmarks'] }),
      ]);

      const prevDetails = qc.getQueriesData<ApiResponse<PostDetail>>({
        queryKey: ['newsDetails'],
      }); // Array<[QueryKey, ApiResponse<PostDetail> | undefined>]

      const prevBookmarks = qc.getQueriesData<ApiResponse<Bookmark[]>>({
        queryKey: ['bookmarks'],
      }); // Array<[QueryKey, ApiResponse<Bookmark[]> | undefined>]

      // Optimistically clear bookmark state in newsDetails where userBookmark.id matches
      prevDetails.forEach(([key]) => {
        qc.setQueryData<ApiResponse<PostDetail>>(key, old => {
          if (!old?.data) return old;
          const ub = old.data.userBookmark;
          if (!ub || String(ub.id) !== String(bookmarkId)) return old;

          return {
            ...old,
            data: {
              ...old.data,
              isBookmarked: false,
              userBookmark: null,
            },
          };
        });
      });

      // Optimistically remove from every bookmarks list in cache
      prevBookmarks.forEach(([key]) => {
        qc.setQueryData<ApiResponse<Bookmark[]>>(key, old => {
          if (!old?.data) return old;
          const data = old.data.filter(
            b => String(b.id) !== String(bookmarkId),
          );
          if (data.length === old.data.length) return old;
          return { ...old, data };
        });
      });

      return { prevDetails, prevBookmarks };
    },

    onError: (_err, _vars, ctx) => {
      ctx?.prevDetails?.forEach(([key, prev]) =>
        qc.setQueryData<ApiResponse<PostDetail>>(key as QueryKey, prev),
      );
      ctx?.prevBookmarks?.forEach(([key, prev]) =>
        qc.setQueryData<ApiResponse<Bookmark[]>>(key as QueryKey, prev),
      );
    },

    onSettled: () => {
      // Optionally re-validate if you want strict sync
      qc.invalidateQueries({ queryKey: ['bookmarks'] });
      qc.invalidateQueries({ queryKey: ['newsDetails'] });
    },
  });
};
