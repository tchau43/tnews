import type {
  ApiResponse,
  Bookmark,
  PostDetail,
  UserBookmark,
} from '@/features/saved/types/api';
import {
  useMutation,
  useQueryClient,
  type QueryKey,
} from '@tanstack/react-query';
import { postBookmark } from '../api/Bookmarks/postBookmarks';

function toUserBookmark(b: Bookmark): UserBookmark {
  return {
    id: b.id,
    createdAt: b.createdAt,
    updatedAt: b.updatedAt,
    post: {
      id: b.post.id,
      createdAt: b.post.createdAt,
      updatedAt: b.post.updatedAt,
      content: b.post.content,
      imageUrl: b.post.imageUrl ?? '', // ensure required string
      source: b.post.source,
      sourceUrl: b.post.sourceUrl,
      sourceId: b.post.sourceId,
      author: b.post.author,
      authorUrl: b.post.authorUrl ?? null,
    },
    user: {
      id: b.user.id,
      createdAt: b.user.createdAt,
      updatedAt: b.user.updatedAt,
      discordId: b.user.discordId ?? '',
      email: b.user.email,
      name: b.user.name,
      phone: b.user.phone,
    },
  };
}

export const usePostBookmark = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (postId: string) => postBookmark(postId),

    onMutate: async postId => {
      await Promise.all([
        qc.cancelQueries({ queryKey: ['newsDetails'] }),
        qc.cancelQueries({ queryKey: ['bookmarks'] }),
      ]);

      const prevDetails = qc.getQueriesData<ApiResponse<PostDetail>>({
        queryKey: ['newsDetails'],
      });

      const prevBookmarks = qc.getQueriesData<ApiResponse<Bookmark[]>>({
        queryKey: ['bookmarks'],
      });

      // Optimistically set isBookmarked + temp userBookmark
      prevDetails.forEach(([key]) => {
        const params = Array.isArray(key) ? (key[1] as any) : undefined;
        if (!params || String(params.postId) !== String(postId)) return;

        qc.setQueryData<ApiResponse<PostDetail>>(key, old => {
          if (!old?.data) return old;
          const current = old.data;

          const tempUserBookmark: UserBookmark = {
            id: 'temp',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            post: {
              id: String(current.id),
              createdAt: current.createdAt,
              updatedAt: current.updatedAt,
              content: current.content,
              imageUrl: current.imageUrl, // required string
              source: current.source,
              sourceUrl: current.sourceUrl,
              sourceId: current.sourceId,
              author: current.author,
              authorUrl: current.authorUrl ?? null,
            },
            user: {
              id: '',
              createdAt: '',
              updatedAt: '',
              discordId: '',
              email: '',
              name: '',
              phone: '',
            },
          };

          return {
            ...old,
            data: {
              ...current,
              isBookmarked: true,
              userBookmark: current.userBookmark ?? tempUserBookmark,
            },
          };
        });
      });

      // Optimistically prepend a temp bookmark into bookmarks list
      prevBookmarks.forEach(([key]) => {
        qc.setQueryData<ApiResponse<Bookmark[]>>(key, old => {
          if (!old?.data) return old;
          if (old.data.some(b => String(b.post.id) === String(postId)))
            return old;

          const temp: Bookmark = {
            id: 'temp',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            post: {
              id: String(postId),
              createdAt: '',
              updatedAt: '',
              content: '',
              imageUrl: '', // optional here; safe
              source: '',
              sourceUrl: '',
              sourceId: '',
              author: '',
              authorUrl: '',
              userId: '',
              sourceLink: '',
            },
            user: old.data[0]?.user ?? {
              id: '',
              createdAt: '',
              updatedAt: '',
              discordId: '',
              email: '',
              name: '',
              phone: '',
            },
          };

          return { ...old, data: [temp, ...old.data] };
        });
      });

      return { prevDetails, prevBookmarks, postId };
    },

    onError: (_err, _vars, ctx) => {
      ctx?.prevDetails?.forEach(([key, prev]) =>
        qc.setQueryData<ApiResponse<PostDetail>>(key as QueryKey, prev),
      );
      ctx?.prevBookmarks?.forEach(([key, prev]) =>
        qc.setQueryData<ApiResponse<Bookmark[]>>(key as QueryKey, prev),
      );
    },

    onSuccess: (resp, postId, ctx) => {
      const serverBookmark = resp?.data;
      if (!serverBookmark) return;

      // Update userBookmark with real server data (converted)
      ctx?.prevDetails?.forEach(([key]) => {
        const params = Array.isArray(key) ? (key[1] as any) : undefined;
        if (!params || String(params.postId) !== String(postId)) return;

        qc.setQueryData<ApiResponse<PostDetail>>(key, old => {
          if (!old?.data) return old;
          return {
            ...old,
            data: {
              ...old.data,
              isBookmarked: true,
              userBookmark: toUserBookmark(serverBookmark),
            },
          };
        });
      });

      // Replace temp in bookmarks list with server item
      const keys =
        ctx?.prevBookmarks?.map(([k]) => k) ??
        qc
          .getQueryCache()
          .findAll({ queryKey: ['bookmarks'] })
          .map(q => q.queryKey);

      keys.forEach(key => {
        qc.setQueryData<ApiResponse<Bookmark[]>>(key, old => {
          if (!old?.data?.length) return old;
          const idx = old.data.findIndex(
            b => b.id === 'temp' || String(b.post.id) === String(postId),
          );
          if (idx === -1) return old;
          const data = [...old.data];
          data[idx] = serverBookmark;
          return { ...old, data };
        });
      });
    },

    onSettled: () => {
      // Optional strict sync:
      qc.invalidateQueries({ queryKey: ['bookmarks'] });
      qc.invalidateQueries({ queryKey: ['newsDetails'] });
    },
  });
};
